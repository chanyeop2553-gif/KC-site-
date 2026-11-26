/* ========================================
   KC DUELIST MULTI DECK SYSTEM
======================================== */

import KC_CARD_DATABASE from "../database/card-database.js";
import { t } from "../language/language.js";

import KC_BANLIST_VALIDATOR from "../database/banlist/banlist-validator.js";

import KC_OCG_BANLIST from "../database/banlist/ocg.js";
import KC_MASTER_BANLIST from "../database/banlist/master.js";
import KC_DUEL_LINKS_BANLIST from "../database/banlist/duel-links.js";
import KC_TCG_BANLIST from "../database/banlist/tcg.js";

/* ========================================
   DECK SYSTEM
======================================== */

const DeckSystem = (() => {
    /* ========================================
       CONFIGURATION
    ======================================== */

    const LEGACY_STORAGE_KEY = "kc-duelist-deck";
    const LEGACY_FORMAT_KEY = "kc-duelist-format";

    const ACCOUNT_STORAGE_KEY = "kc_duelist_account";
    const MIGRATION_KEY = "kc-duelist-multi-migrated";

    const STORAGE_PREFIX = "kc-duelist-decks:";

    const DEFAULT_FORMAT = "master";

    const SUPPORTED_FORMATS = ["master", "duel-links", "ocg", "tcg", "custom"];

    const DECK_RULES = {
        master: {
            MAIN_MIN: 40,
            MAIN_MAX: 60,
            EXTRA_MAX: 15,
            CARD_MAX: 3,
        },

        ocg: {
            MAIN_MIN: 40,
            MAIN_MAX: 60,
            EXTRA_MAX: 15,
            CARD_MAX: 3,
        },

        "duel-links": {
            MAIN_MIN: 20,
            MAIN_MAX: 30,
            EXTRA_MAX: 8,
            CARD_MAX: 3,
        },

        tcg: {
            MAIN_MIN: 40,
            MAIN_MAX: 60,
            EXTRA_MAX: 15,
            CARD_MAX: 3,
        },

        // CUSTOM은 공식 금제와 별도로 구성하는 자유 포맷.
        custom: {
            MAIN_MIN: 1,
            MAIN_MAX: 60,
            EXTRA_MAX: 15,
            CARD_MAX: 99,
        },
    };

    /* ========================================
       STATE
    ======================================== */

    let deck = {
        main: [],
        extra: [],
    };

    let deckCollection = [];

    let activeDeckId = null;
    let activeAccountScope = null;

    let activeTab = "main";
    let initialized = false;
    let searchRequestId = 0;
    let isSubmitting = false;

    let managerElement = null;
    let activeDeckView = "builder";

    /* ========================================
       DOM
    ======================================== */

    const form = document.getElementById("card-search-form");
    const searchInput = document.getElementById("card-search-input");
    const searchResults = document.getElementById("card-search-results");
    const resultCount = document.getElementById("search-result-count");

    const deckList = document.getElementById("my-deck-list");
    const mainCount = document.getElementById("main-deck-count");
    const extraCount = document.getElementById("extra-deck-count");

    const clearButton = document.getElementById("clear-deck-button");
    const submitButton = document.getElementById("submit-deck-button");

    const tabs = document.querySelectorAll("[data-deck-tab]");

    const formatSelect = document.getElementById("deck-format-select");
    /* DECK BUILDER / VAULT */

    const deckViewTabs = document.querySelectorAll("[data-deck-view]");

    const deckBuilderView = document.getElementById("deck-builder-view");
    const deckVaultView = document.getElementById("deck-vault-view");

    const deckVaultGrid = document.getElementById("deck-vault-grid");
    const vaultDeckCount = document.getElementById("vault-deck-count");

    const vaultCreateButton = document.getElementById("vault-create-deck");

    /* ========================================
       UTILITIES
    ======================================== */

    function createId() {
        if (crypto?.randomUUID) {
            return crypto.randomUUID();
        }

        return `kc-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    }

    function createEmptyDeck(name = "NEW DECK", format = DEFAULT_FORMAT) {
        return {
            id: createId(),
            name,
            format,
            main: [],
            extra: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(
            /[&<>"']/g,
            (char) =>
                ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;",
                })[char],
        );
    }

    function showToast(message) {
        document.dispatchEvent(
            new CustomEvent("kc:toast", {
                detail: { message },
            }),
        );
    }

    function getAccountScope() {
        try {
            const account = JSON.parse(localStorage.getItem(ACCOUNT_STORAGE_KEY) || "null");

            if (account?.loggedIn === true && account?.duelistId) {
                return String(account.duelistId).trim().toLowerCase();
            }
        } catch (error) {
            console.error("[KC DECK] Account read failed:", error);
        }

        return "guest";
    }

    function getStorageKey(scope = activeAccountScope) {
        return `${STORAGE_PREFIX}${encodeURIComponent(scope || "guest")}`;
    }

    function cloneDeckData(source) {
        return {
            main: structuredCloneSafe(source?.main || []),
            extra: structuredCloneSafe(source?.extra || []),
        };
    }

    function structuredCloneSafe(value) {
        return JSON.parse(JSON.stringify(value));
    }

    /* ========================================
       FORMAT
    ======================================== */

    function getCurrentFormat() {
        const selected = formatSelect?.value;

        if (SUPPORTED_FORMATS.includes(selected)) {
            return selected;
        }

        const active = getActiveDeck();

        return active?.format || DEFAULT_FORMAT;
    }

    function getCurrentDeckRules() {
        return DECK_RULES[getCurrentFormat()] || null;
    }

    function getBanlistForFormat(format) {
        switch (format) {
            case "duel-links":
                return KC_DUEL_LINKS_BANLIST;

            case "ocg":
                return KC_OCG_BANLIST;

            case "master":
                return KC_MASTER_BANLIST;

            case "tcg":
                return KC_TCG_BANLIST;

            case "custom":
            default:
                return null;
        }
    }

    function getCardBanlistStatus(card, format) {
        if (format === "custom") return null;

        const banlist = getBanlistForFormat(format);

        if (
            !banlist ||
            banlist.metadata?.complete !== true ||
            !Array.isArray(banlist.forbidden) ||
            !Array.isArray(banlist.limited) ||
            !Array.isArray(banlist.semiLimited)
        ) {
            return null;
        }

        const cardNames = [card.name, card.koreanName, card.englishName].filter(Boolean);

        return KC_BANLIST_VALIDATOR.getBanlistStatus(cardNames, banlist);
    }

    function applyFormat(format) {
        if (!SUPPORTED_FORMATS.includes(format)) {
            format = DEFAULT_FORMAT;
        }

        if (formatSelect) {
            formatSelect.value = format;
        }
    }

    /* ========================================
       COLLECTION STORAGE
    ======================================== */

    function sanitizeCardList(list) {
        if (!Array.isArray(list)) return [];

        return list
            .filter(
                (card) =>
                    card &&
                    card.id != null &&
                    Number.isInteger(Number(card.quantity)) &&
                    Number(card.quantity) > 0,
            )
            .map((card) => ({
                ...card,
                id: String(card.id),
                quantity: Number(card.quantity),
            }));
    }

    function sanitizeDeck(item) {
        if (!item || !item.id) return null;

        const format = SUPPORTED_FORMATS.includes(item.format) ? item.format : DEFAULT_FORMAT;

        return {
            id: String(item.id),
            name: String(item.name || "UNTITLED DECK"),
            format,
            main: sanitizeCardList(item.main),
            extra: sanitizeCardList(item.extra),
            createdAt: item.createdAt || new Date().toISOString(),
            updatedAt: item.updatedAt || new Date().toISOString(),
        };
    }

    function getActiveDeck() {
        return deckCollection.find((item) => item.id === activeDeckId) || null;
    }

    function writeCollection() {
        try {
            localStorage.setItem(
                getStorageKey(),
                JSON.stringify({
                    version: 1,
                    activeDeckId,
                    decks: deckCollection,
                }),
            );

            return true;
        } catch (error) {
            console.error("[KC DECK] Collection save failed:", error);

            showToast(t("deckSaveFailed"));

            return false;
        }
    }

    function migrateLegacyDeck() {
        // 로그인 계정에는 기존 게스트 덱을 가져오지 않는다.
        if (activeAccountScope !== "guest") {
            const fresh = createEmptyDeck("MY FIRST DECK", DEFAULT_FORMAT);

            deckCollection = [fresh];
            activeDeckId = fresh.id;

            writeCollection();

            console.log("[KC DECK] New account collection created.");

            return;
        }

        let oldDeck = null;
        let oldFormat = DEFAULT_FORMAT;

        try {
            oldDeck = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || "null");

            const savedFormat = localStorage.getItem(LEGACY_FORMAT_KEY);

            if (SUPPORTED_FORMATS.includes(savedFormat)) {
                oldFormat = savedFormat;
            }
        } catch (error) {
            console.error("[KC DECK] Legacy migration read failed:", error);
        }

        const migratedDeck = createEmptyDeck("MY FIRST DECK", oldFormat);

        if (oldDeck && Array.isArray(oldDeck.main) && Array.isArray(oldDeck.extra)) {
            migratedDeck.main = sanitizeCardList(oldDeck.main);
            migratedDeck.extra = sanitizeCardList(oldDeck.extra);
        }

        deckCollection = [migratedDeck];
        activeDeckId = migratedDeck.id;

        writeCollection();

        try {
            localStorage.setItem(MIGRATION_KEY, "true");
        } catch (error) {
            console.warn("[KC DECK] Migration marker failed:", error);
        }

        console.log("[KC DECK] Guest legacy deck migrated.");
    }

    function loadCollection() {
        const scope = getAccountScope();

        activeAccountScope = scope;

        try {
            const saved = JSON.parse(localStorage.getItem(getStorageKey(scope)) || "null");

            if (saved && Array.isArray(saved.decks)) {
                deckCollection = saved.decks.map(sanitizeDeck).filter(Boolean);

                if (deckCollection.length > 0) {
                    activeDeckId = saved.activeDeckId;

                    if (!deckCollection.some((item) => item.id === activeDeckId)) {
                        activeDeckId = deckCollection[0].id;
                    }

                    writeCollection();

                    return;
                }
            }

            // 저장된 덱이 없다면 초기화 또는 게스트 데이터 마이그레이션
            migrateLegacyDeck();
        } catch (error) {
            console.error("[KC DECK] Collection load failed:", error);

            const fresh = createEmptyDeck("MY FIRST DECK", DEFAULT_FORMAT);

            deckCollection = [fresh];
            activeDeckId = fresh.id;

            writeCollection();
        }
    }

    function saveDeck() {
        const active = getActiveDeck();

        if (!active) return false;

        active.main = sanitizeCardList(deck.main);
        active.extra = sanitizeCardList(deck.extra);
        active.format = getCurrentFormat();
        active.updatedAt = new Date().toISOString();

        const saved = writeCollection();

        if (!saved) {
            console.error("[KC DECK] Active deck save failed:", active.id);
            return false;
        }

        return true;
    }

    /* ========================================
   LOAD DECK
======================================== */

    function loadDeck() {
        const active = getActiveDeck();

        if (!active) {
            deck = {
                main: [],
                extra: [],
            };

            return;
        }

        deck = cloneDeckData(active);

        applyFormat(active.format);
    }

    function syncAccountScope() {
        const nextScope = getAccountScope();

        if (nextScope === activeAccountScope) {
            return false;
        }

        const previousScope = activeAccountScope;

        // 이전 계정의 덱 저장
        const saved = saveDeck();

        if (!saved) {
            console.error("[KC DECK] Account switch cancelled: save failed.");

            showToast(t("deckSaveFailed"));

            return false;
        }

        // 새 계정으로 전환
        activeAccountScope = nextScope;

        loadCollection();
        loadDeck();

        renderDeckManager();
        renderDeck();
        renderDeckVault();

        console.log("[KC DECK] Account scope changed:", {
            previous: previousScope,
            current: nextScope,
            deckCount: deckCollection.length,
        });

        return true;
    }

    /* ========================================
   DECK VIEW SWITCHING
======================================== */

    function switchDeckView(view) {
        if (!["builder", "vault"].includes(view)) return;

        activeDeckView = view;

        deckViewTabs.forEach((button) => {
            const isActive = button.dataset.deckView === view;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-selected", String(isActive));
        });

        deckBuilderView?.classList.toggle("active", view === "builder");
        deckVaultView?.classList.toggle("active", view === "vault");

        if (view === "vault") {
            renderDeckVault();
        }
    }

    /* ========================================
   DECK MANAGER UI
======================================== */

    function createDeckManagerUI() {
        if (managerElement) return managerElement;

        if (!formatSelect) {
            console.warn("[KC DECK] Format selector not found.");
            return null;
        }

        managerElement = document.createElement("section");
        managerElement.className = "kc-deck-manager";

        managerElement.innerHTML = `
        <div class="kc-deck-manager-heading">
            <div>
                <span class="kc-deck-manager-eyebrow">
                    KC DUELIST NETWORK
                </span>
                <h3 data-i18n="deckManagerTitle"></h3>
            </div>

            <span
                class="kc-deck-manager-count"
                id="kc-deck-manager-count"
            ></span>
        </div>

        <div class="kc-deck-dropdown" id="kc-deck-dropdown">

            <button
                type="button"
                class="kc-deck-dropdown-trigger"
                id="kc-deck-dropdown-trigger"
                aria-expanded="false"
                aria-haspopup="true"
                aria-label="${escapeHTML(t("selectDeck"))}"
            >
                <span
                    class="kc-deck-dropdown-current"
                    id="kc-deck-dropdown-current"
                ></span>

                <i class="fa-solid fa-chevron-down"></i>
            </button>

            <div
                class="kc-deck-dropdown-menu"
                id="kc-deck-dropdown-menu"
                hidden
            ></div>

        </div>

        <div class="kc-deck-manager-actions">
            <button type="button" data-deck-action="new">
                <i class="fa-solid fa-plus"></i>
                <span data-i18n="newDeckAction"></span>
            </button>

            <button type="button" data-deck-action="duplicate">
                <i class="fa-regular fa-copy"></i>
                <span data-i18n="duplicateDeckAction"></span>
            </button>

            <button type="button" data-deck-action="rename">
                <i class="fa-solid fa-pen"></i>
                <span data-i18n="renameDeckAction"></span>
            </button>

            <button type="button" data-deck-action="delete">
                <i class="fa-regular fa-trash-can"></i>
                <span data-i18n="deleteDeckAction"></span>
            </button>
        </div>`;

        /* INSERT DECK MANAGER */

        const formatContainer = formatSelect.closest(".deck-format") || formatSelect.parentElement;

        formatContainer?.parentElement?.insertBefore(managerElement, formatContainer);

        /* ========================================
   DECK MANAGER EVENTS
======================================== */

        managerElement.addEventListener("click", (event) => {
            // 덱 관리 버튼
            const actionButton = event.target.closest("[data-deck-action]");

            if (actionButton) {
                switch (actionButton.dataset.deckAction) {
                    case "new":
                        createDeck();
                        break;

                    case "duplicate":
                        duplicateDeck();
                        break;

                    case "rename":
                        renameDeck();
                        break;

                    case "delete":
                        deleteDeck();
                        break;
                }

                return;
            }

            // 드롭다운 열기 / 닫기
            const trigger = event.target.closest("#kc-deck-dropdown-trigger");

            if (trigger) {
                toggleDeckDropdown();
                return;
            }

            // 덱 선택
            const deckOption = event.target.closest("[data-dropdown-deck-id]");

            if (deckOption) {
                const deckId = deckOption.dataset.dropdownDeckId;

                closeDeckDropdown();

                switchDeck(deckId);
            }
        });

        // 외부 클릭 시 닫기
        document.addEventListener("click", (event) => {
            if (managerElement && !managerElement.contains(event.target)) {
                closeDeckDropdown();
            }
        });

        // ESC 키로 닫기
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeDeckDropdown();
            }
        });

        updateDeckManagerLanguage();

        return managerElement;
    }

    /* ========================================
       RENDER DECK MANAGER
    ======================================== */

    function renderDeckManager() {
        if (!managerElement) return;

        const current = managerElement.querySelector("#kc-deck-dropdown-current");

        const menu = managerElement.querySelector("#kc-deck-dropdown-menu");

        const count = managerElement.querySelector("#kc-deck-manager-count");

        if (!current || !menu) return;

        const activeDeck = deckCollection.find((item) => item.id === activeDeckId);

        current.textContent = activeDeck ? activeDeck.name : "";

        menu.innerHTML = deckCollection
            .map(
                (item) => `
                <button
                    type="button"
                    class="kc-deck-dropdown-option ${item.id === activeDeckId ? "active" : ""}"
                    data-dropdown-deck-id="${escapeHTML(item.id)}"
                    ${item.id === activeDeckId ? 'aria-current="true"' : ""}
                >
                    <span class="kc-deck-dropdown-option-name">
                        ${escapeHTML(item.name)}
                    </span>

                    ${item.id === activeDeckId ? '<i class="fa-solid fa-check"></i>' : ""}
                </button>
            `,
            )
            .join("");

        if (count) {
            count.textContent = `${deckCollection.length}${t("decks")}`;
        }
    }

    /* ========================================
       UPDATE DECK MANAGER LANGUAGE
    ======================================== */

    function updateDeckManagerLanguage() {
        if (!managerElement) return;

        managerElement.querySelectorAll("[data-i18n]").forEach((element) => {
            element.textContent = t(element.dataset.i18n);
        });

        const trigger = managerElement.querySelector("#kc-deck-dropdown-trigger");

        if (trigger) {
            trigger.setAttribute("aria-label", t("selectDeck"));
        }

        renderDeckManager();
    }

    /* ========================================
   DECK DROPDOWN CONTROL
======================================== */

    function toggleDeckDropdown() {
        const dropdown = managerElement?.querySelector("#kc-deck-dropdown");

        const trigger = managerElement?.querySelector("#kc-deck-dropdown-trigger");

        const menu = managerElement?.querySelector("#kc-deck-dropdown-menu");

        if (!dropdown || !trigger || !menu) return;

        const isOpen = !menu.hidden;

        menu.hidden = isOpen;

        dropdown.classList.toggle("active", !isOpen);

        trigger.setAttribute("aria-expanded", String(!isOpen));
    }

    function closeDeckDropdown() {
        const dropdown = managerElement?.querySelector("#kc-deck-dropdown");

        const trigger = managerElement?.querySelector("#kc-deck-dropdown-trigger");

        const menu = managerElement?.querySelector("#kc-deck-dropdown-menu");

        if (!dropdown || !trigger || !menu) return;

        menu.hidden = true;

        dropdown.classList.remove("active");

        trigger.setAttribute("aria-expanded", "false");
    }

    /* ========================================
   DECK VAULT RENDER
======================================== */

    function renderDeckVault() {
        console.log("[KC VAULT] Rendering language:", t("loadDeckAction"));

        if (!deckVaultGrid) return;

        const decks = deckCollection;

        if (vaultDeckCount) {
            vaultDeckCount.textContent = `${decks.length} ${t("decks")}`;
        }

        if (!decks.length) {
            deckVaultGrid.innerHTML = `
            <div class="vault-empty-state">
                <i class="fa-solid fa-box-open"></i>
                <h3>${escapeHTML(t("vaultEmptyTitle"))}</h3>
                <p>${escapeHTML(t("vaultEmptyDescription"))}</p>
            </div>
        `;

            return;
        }

        deckVaultGrid.innerHTML = decks
            .map((item) => {
                const mainCount = item.main.reduce(
                    (total, card) => total + Number(card.quantity || 0),
                    0,
                );

                const extraCount = item.extra.reduce(
                    (total, card) => total + Number(card.quantity || 0),
                    0,
                );

                const coverCard =
                    item.main.find((card) => card.image) || item.extra.find((card) => card.image);

                const coverHTML = coverCard
                    ? `
                <img
                    src="${escapeHTML(coverCard.image)}"
                    alt="${escapeHTML(item.name)}"
                    loading="lazy"
                >
            `
                    : `
                <div class="vault-cover-placeholder">
                    <i class="fa-solid fa-layer-group"></i>
                    <span>KC DUELIST</span>
                </div>
            `;

                return `
            <article
                class="vault-deck-card"
                data-deck-id="${escapeHTML(item.id)}"
            >
                <div class="vault-deck-cover">
                    ${coverHTML}

                    <span class="vault-deck-format">
                        ${escapeHTML(item.format.toUpperCase())}
                    </span>
                </div>

                <div class="vault-deck-info">
                    <h3>${escapeHTML(item.name)}</h3>

                    <div class="vault-deck-stats">
                        <span>
                            <i class="fa-solid fa-layer-group"></i>
                            ${escapeHTML(t("mainDeckLabel"))} ${mainCount}
                        </span>

                        <span>
                            <i class="fa-solid fa-star"></i>
                            ${escapeHTML(t("extraDeckLabel"))} ${extraCount}
                        </span>
                    </div>
                </div>

                <div class="vault-deck-actions">
                    <button
                        type="button"
                        class="vault-load-button"
                        data-vault-action="load"
                        data-deck-id="${escapeHTML(item.id)}"
                    >
                        ${escapeHTML(t("loadDeckAction"))}
                    </button>

                    <button
    type="button"
    data-vault-action="duplicate"
    data-deck-id="${escapeHTML(item.id)}"
    aria-label="${escapeHTML(t("duplicateDeckAction"))}"
>
    <i class="fa-regular fa-copy"></i>
    <span>${escapeHTML(t("duplicateDeckAction"))}</span>
</button>

                    <button
    type="button"
    data-vault-action="rename"
    data-deck-id="${escapeHTML(item.id)}"
    aria-label="${escapeHTML(t("renameDeckAction"))}"
>
    <i class="fa-solid fa-pen"></i>
    <span>${escapeHTML(t("renameDeckAction"))}</span>
</button>

                    <button
    type="button"
    class="vault-delete-button"
    data-vault-action="delete"
    data-deck-id="${escapeHTML(item.id)}"
    aria-label="${escapeHTML(t("deleteDeckAction"))}"
>
    <i class="fa-regular fa-trash-can"></i>
    <span>${escapeHTML(t("deleteDeckAction"))}</span>
</button>
                </div>
            </article>
        `;
            })
            .join("");
    }

    /* ========================================
       CREATE DECK
    ======================================== */

    function createDeck() {
        syncAccountScope();

        const number = deckCollection.length + 1;

        const fresh = createEmptyDeck(`NEW DECK ${number}`, DEFAULT_FORMAT);

        deckCollection.push(fresh);

        activeDeckId = fresh.id;

        loadDeck();
        saveDeck();

        renderDeckManager();
        renderDeck();

        showToast("새 덱이 생성되었습니다.");
    }

    /* ========================================
       DUPLICATE DECK
    ======================================== */

    function duplicateDeck() {
        syncAccountScope();

        const active = getActiveDeck();

        if (!active) return;

        const copied = createEmptyDeck(`${active.name} COPY`, active.format);

        copied.main = structuredCloneSafe(active.main);
        copied.extra = structuredCloneSafe(active.extra);

        deckCollection.push(copied);

        activeDeckId = copied.id;

        loadDeck();
        saveDeck();

        renderDeckManager();
        renderDeck();

        showToast("덱이 복제되었습니다.");
    }

    /* ========================================
       RENAME DECK
    ======================================== */

    function renameDeck() {
        syncAccountScope();

        const active = getActiveDeck();

        if (!active) return;

        const nextName = prompt("새로운 덱 이름을 입력하세요.", active.name);

        if (nextName === null) return;

        const name = nextName.trim();

        if (!name) {
            showToast("덱 이름을 입력해주세요.");
            return;
        }

        if (name.length > 40) {
            showToast("덱 이름은 40자 이내로 입력해주세요.");
            return;
        }

        active.name = name;
        active.updatedAt = new Date().toISOString();

        writeCollection();
        renderDeckManager();

        showToast("덱 이름이 변경되었습니다.");
    }

    /* ========================================
       DELETE DECK
    ======================================== */

    function deleteDeck() {
        syncAccountScope();

        const active = getActiveDeck();

        if (!active) return;

        const confirmed = confirm(
            `"${active.name}" 덱을 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`,
        );

        if (!confirmed) return;

        deckCollection = deckCollection.filter((item) => item.id !== activeDeckId);

        if (deckCollection.length > 0) {
            activeDeckId = deckCollection[0].id;
            loadDeck();
        } else {
            activeDeckId = null;

            deck = {
                main: [],
                extra: [],
            };

            applyFormat(DEFAULT_FORMAT);
        }

        writeCollection();

        renderDeckManager();
        renderDeck();
        renderDeckVault();

        showToast("DECK DELETED.");
    }

    /* ========================================
       SWITCH DECK
    ======================================== */

    function switchDeck(id) {
        syncAccountScope();

        const target = deckCollection.find((item) => item.id === id);

        if (!target) return;

        if (activeDeckId === target.id) return;

        saveDeck();

        activeDeckId = target.id;

        loadDeck();

        writeCollection();

        renderDeckManager();
        renderDeck();

        console.log("[KC DECK] Switched:", target.name);

        showToast(`"${target.name}" 덱을 불러왔습니다.`);
    }

    /* ========================================
       CARD DETAIL MODAL
    ======================================== */

    let cardDetailModal = null;

    function getCardDetailModal() {
        if (cardDetailModal) return cardDetailModal;

        cardDetailModal = document.createElement("div");
        cardDetailModal.className = "card-detail-modal";

        document.body.appendChild(cardDetailModal);

        cardDetailModal.addEventListener("click", (event) => {
            if (
                event.target === cardDetailModal ||
                event.target.closest("[data-close-card-detail]")
            ) {
                closeCardDetails();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && cardDetailModal?.classList.contains("active")) {
                closeCardDetails();
            }
        });

        return cardDetailModal;
    }

    function openCardDetails(card) {
        const normalized = normalizeCard(card);

        if (!normalized) return;

        const modal = getCardDetailModal();

        const labels = {
            close: t("close"),
            detail: t("cardDetails"),
            pendulumEffect: t("pendulumEffect"),
            monsterEffect: t("monsterEffect"),
            noEffect: t("noEffect"),
            attack: t("attack"),
            defense: t("defense"),
        };

        const imageHTML = normalized.image
            ? `
                <img
                    class="card-detail-image"
                    src="${escapeHTML(normalized.image)}"
                    alt="${escapeHTML(normalized.name)}"
                >
            `
            : "";

        const statsHTML = `
            <div class="card-detail-stats">
                ${
                    normalized.atk !== ""
                        ? `
                            <div>
                                <span>${labels.attack}</span>
                                <strong>${escapeHTML(normalized.atk)}</strong>
                            </div>
                        `
                        : ""
                }

                ${
                    normalized.def !== ""
                        ? `
                            <div>
                                <span>${labels.defense}</span>
                                <strong>${escapeHTML(normalized.def)}</strong>
                            </div>
                        `
                        : ""
                }
            </div>
        `;

        modal.innerHTML = `
            <section
                class="card-detail-panel"
                role="dialog"
                aria-modal="true"
                aria-label="${escapeHTML(labels.detail)}"
            >
                <button
                    class="card-detail-close"
                    type="button"
                    data-close-card-detail
                    aria-label="${escapeHTML(labels.close)}"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div class="card-detail-header">
                    <span>KC CARD DATABASE</span>
                    <h2>${escapeHTML(labels.detail)}</h2>
                </div>

                <div class="card-detail-body">
                    <div class="card-detail-visual">
                        ${imageHTML}
                    </div>

                    <div class="card-detail-content">
                        <h3>${escapeHTML(normalized.name)}</h3>

                        ${
                            normalized.pendulumEffect
                                ? `
                                    <div class="card-detail-effect card-detail-pendulum-effect">
                                        <h4>${escapeHTML(labels.pendulumEffect)}</h4>
                                        <p>${escapeHTML(normalized.pendulumEffect)}</p>
                                    </div>
                                `
                                : ""
                        }

                        <div class="card-detail-effect card-detail-monster-effect">
                            <h4>${escapeHTML(labels.monsterEffect)}</h4>
                            <p>${escapeHTML(normalized.description || labels.noEffect)}</p>
                        </div>

                        ${statsHTML}
                    </div>
                </div>
            </section>
        `;

        modal.classList.add("active");
        document.body.classList.add("card-detail-open");
    }

    function closeCardDetails() {
        if (!cardDetailModal) return;

        cardDetailModal.classList.remove("active");
        document.body.classList.remove("card-detail-open");
    }

    /* ========================================
       CARD TYPE
    ======================================== */

    function getDeckType(card) {
        const type = card.type || card.cardOther || "";

        if (/Fusion|Synchro|XYZ|Xyz|Link/i.test(type) || /융합|싱크로|엑시즈|링크/.test(type)) {
            return "extra";
        }

        return "main";
    }

    /* ========================================
       CARD NORMALIZATION
    ======================================== */

    function normalizeCard(card) {
        if (!card) return null;

        const id = card.id ?? card.englishName ?? card.name;

        if (id == null || !card.name) return null;

        return {
            id: String(id),
            name: card.koreanName || card.name,
            koreanName: card.koreanName || "",
            englishName: card.englishName || card.name,
            type: card.type || "",
            image: card.image || "",
            description: card.description || "",
            pendulumEffect: card.pendulumEffect || "",
            atk: card.atk === "?" || card.atk === -1 ? "?" : (card.atk ?? ""),
            def: card.def === "?" || card.def === -1 ? "?" : (card.def ?? ""),
            source: card.source || "",
        };
    }

    /* ========================================
       SEARCH
    ======================================== */

    async function searchCards(query) {
        const keyword = String(query ?? "").trim();
        const requestId = ++searchRequestId;

        if (!keyword) {
            renderSearchResults([]);

            if (resultCount) {
                resultCount.textContent = t("searchIdle");
            }

            return;
        }

        if (searchResults) {
            searchResults.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    <p>${escapeHTML(t("searchingDatabase"))}</p>
                </div>
            `;
        }

        if (resultCount) {
            resultCount.textContent = t("searching");
        }

        try {
            const results = await KC_CARD_DATABASE.searchCards(keyword);

            if (requestId !== searchRequestId) return;

            const cards = (Array.isArray(results) ? results : [])
                .map(normalizeCard)
                .filter(Boolean);

            const uniqueCards = [];
            const seen = new Set();

            for (const card of cards) {
                if (seen.has(card.id)) continue;

                seen.add(card.id);
                uniqueCards.push(card);
            }

            renderSearchResults(uniqueCards);
        } catch (error) {
            if (requestId !== searchRequestId) return;

            console.error("[KC DECK] Search error:", error);

            if (searchResults) {
                searchResults.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <p>${escapeHTML(t("databaseError"))}</p>
                        <small>${escapeHTML(t("databaseErrorHint"))}</small>
                    </div>
                `;
            }

            if (resultCount) {
                resultCount.textContent = t("error");
            }
        }
    }

    /* ========================================
       RENDER SEARCH RESULTS
    ======================================== */

    function renderSearchResults(cards) {
        if (!searchResults || !resultCount) return;

        resultCount.textContent = `${cards.length}${t("cardCountSuffix")}`;

        if (!cards.length) {
            searchResults.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <p>${escapeHTML(t("cardNotFound"))}</p>
                    <small>${escapeHTML(t("tryAnotherCard"))}</small>
                </div>
            `;

            return;
        }

        const cardDetailsText = t("cardDetails");
        const addCardText = t("addCard");
        const noEffectText = t("noEffect");

        searchResults.innerHTML = cards
            .map((card) => {
                const encodedCard = encodeURIComponent(JSON.stringify(card));

                return `
                    <article class="card-result">
                        ${
                            card.image
                                ? `
                                    <img
                                        src="${escapeHTML(card.image)}"
                                        alt="${escapeHTML(card.name)}"
                                        loading="lazy"
                                    >
                                `
                                : ""
                        }

                        <div class="card-name">
                            ${escapeHTML(card.name)}
                        </div>

                        <div class="card-type">
                            ${escapeHTML(card.type)}
                        </div>

                        <p class="card-effect-preview">
                            ${escapeHTML(card.description || noEffectText)}
                        </p>

                        <button
                            class="card-detail-button"
                            data-detail-card="${encodedCard}"
                            type="button"
                        >
                            <i class="fa-solid fa-circle-info"></i>
                            ${escapeHTML(cardDetailsText)}
                        </button>

                        <button
                            class="add-card-button"
                            data-add-card="${encodedCard}"
                            type="button"
                        >
                            <i class="fa-solid fa-plus"></i>
                            ${escapeHTML(addCardText)}
                        </button>
                    </article>
                `;
            })
            .join("");
    }

    /* ========================================
       ADD CARD
    ======================================== */

    function addCard(card) {
        syncAccountScope();

        const normalized = normalizeCard(card);

        if (!normalized) {
            showToast(t("invalidCardData"));
            return;
        }

        const rules = getCurrentDeckRules();

        if (!rules) {
            showToast("지원하지 않는 덱 포맷입니다.");
            return;
        }

        const target = getDeckType(normalized);
        const list = deck[target];

        const existing = list.find((item) => String(item.id) === normalized.id);

        if (existing) {
            if (existing.quantity >= rules.CARD_MAX) {
                showToast(t("cardCopyLimit"));
                return;
            }

            existing.quantity++;
        } else {
            list.push({
                ...normalized,
                quantity: 1,
            });
        }

        if (target === "main" && getTotal("main") > rules.MAIN_MAX) {
            removeCard(normalized.id, "main", false);

            showToast(t("mainDeckLimit"));
            return;
        }

        if (target === "extra" && getTotal("extra") > rules.EXTRA_MAX) {
            removeCard(normalized.id, "extra", false);

            showToast(t("extraDeckLimit"));
            return;
        }

        saveDeck();
        renderDeck();

        showToast(t("cardAdded"));
    }

    /* ========================================
       REMOVE CARD
    ======================================== */

    function removeCard(id, type, update = true) {
        if (!deck[type]) return;

        const list = deck[type];

        const index = list.findIndex((item) => String(item.id) === String(id));

        if (index === -1) return;

        list[index].quantity--;

        if (list[index].quantity <= 0) {
            list.splice(index, 1);
        }

        if (update) {
            saveDeck();
            renderDeck();
        }
    }

    /* ========================================
       COUNTER
    ======================================== */

    function getTotal(type) {
        if (!Array.isArray(deck[type])) return 0;

        return deck[type].reduce((total, card) => total + Number(card.quantity || 0), 0);
    }

    /* ========================================
       DECK RENDER
    ======================================== */

    function renderDeck() {
        if (!deckList || !mainCount || !extraCount) return;

        const list = deck[activeTab];

        mainCount.textContent = getTotal("main");
        extraCount.textContent = getTotal("extra");

        if (!list.length) {
            deckList.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-layer-group"></i>
                    <p>${escapeHTML(t("deckEmpty"))}</p>
                </div>
            `;

            return;
        }

        deckList.innerHTML = list
            .map(
                (card) => `
                <div class="deck-card-item">
                    ${
                        card.image
                            ? `
                                <img
                                    class="deck-card-thumbnail"
                                    src="${escapeHTML(card.image)}"
                                    alt="${escapeHTML(card.name)}"
                                    loading="lazy"
                                >
                            `
                            : ""
                    }

                    <button
    type="button"
    class="deck-card-detail-trigger"
    data-deck-card-detail="${encodeURIComponent(JSON.stringify(card))}"
    aria-label="${escapeHTML(t("cardDetails"))}: ${escapeHTML(card.name)}"
>
    <span class="deck-card-name">
        ${escapeHTML(card.name)}
    </span>
</button>

                    <span class="deck-card-quantity">
                        × ${card.quantity}
                    </span>

                    <button
                        class="remove-card-button"
                        data-remove-card="${escapeHTML(card.id)}"
                        data-card-type="${activeTab}"
                        aria-label="${escapeHTML(t("removeCard"))}: ${escapeHTML(card.name)}"
                        type="button"
                    >
                        <i class="fa-solid fa-xmark"></i>
                        <span class="remove-label">
                            ${escapeHTML(t("removeCard"))}
                        </span>
                    </button>
                </div>
            `,
            )
            .join("");
    }

    /* ========================================
       TAB
    ======================================== */

    function switchTab(tab) {
        if (!["main", "extra"].includes(tab)) return;

        activeTab = tab;

        tabs.forEach((button) => {
            button.classList.toggle("active", button.dataset.deckTab === tab);
        });

        renderDeck();
    }

    /* ========================================
       CLEAR
    ======================================== */

    function clearDeck() {
        syncAccountScope();

        if (!confirm(t("confirmClearDeck"))) return;

        deck = {
            main: [],
            extra: [],
        };

        saveDeck();
        renderDeck();

        showToast(t("deckCleared"));
    }

    /* ========================================
       DECK SIZE VALIDATION
    ======================================== */

    function validateDeckSize(rules) {
        const mainTotal = getTotal("main");
        const extraTotal = getTotal("extra");

        if (mainTotal < rules.MAIN_MIN || mainTotal > rules.MAIN_MAX) {
            return {
                valid: false,
                reason: "main",
                current: mainTotal,
                min: rules.MAIN_MIN,
                max: rules.MAIN_MAX,
            };
        }

        if (extraTotal > rules.EXTRA_MAX) {
            return {
                valid: false,
                reason: "extra",
                current: extraTotal,
                max: rules.EXTRA_MAX,
            };
        }

        for (const type of ["main", "extra"]) {
            for (const card of deck[type]) {
                if (
                    !Number.isInteger(Number(card.quantity)) ||
                    Number(card.quantity) < 1 ||
                    Number(card.quantity) > rules.CARD_MAX
                ) {
                    return {
                        valid: false,
                        reason: "quantity",
                        card,
                    };
                }
            }
        }

        return {
            valid: true,
        };
    }

    /* ========================================
       SUBMIT
    ======================================== */

    async function submitDeck() {
        syncAccountScope();

        if (isSubmitting) return;

        isSubmitting = true;

        if (submitButton) {
            submitButton.disabled = true;
        }

        try {
            const format = getCurrentFormat();
            const rules = getCurrentDeckRules();

            if (!rules) {
                showToast("지원하지 않는 덱 포맷입니다.");
                return;
            }

            /* DECK SIZE */

            const sizeValidation = validateDeckSize(rules);

            if (!sizeValidation.valid) {
                console.warn("[KC DECK] Deck size validation failed:", sizeValidation);

                if (sizeValidation.reason === "main") {
                    showToast(t("mainDeckLimitError"));
                } else if (sizeValidation.reason === "extra") {
                    showToast(t("extraDeckLimitError"));
                } else {
                    showToast(t("cardCopyLimit"));
                }

                return;
            }

            /* CUSTOM FORMAT */

            if (format === "custom") {
                document.dispatchEvent(
                    new CustomEvent("kc:deck-submit", {
                        detail: {
                            main: structuredCloneSafe(deck.main),
                            extra: structuredCloneSafe(deck.extra),
                            format,
                            validation: {
                                valid: true,
                                skipped: true,
                                reason: "custom-format",
                            },
                            submittedAt: new Date().toISOString(),
                        },
                    }),
                );

                showToast(t("deckSubmitted"));

                console.log("[KC DECK] Custom deck submitted successfully.");

                return;
            }

            /* BANLIST */

            const banlist = getBanlistForFormat(format);

            console.log("[KC DEBUG] Selected Format:", format);
            console.log("[KC DEBUG] Loaded Banlist:", banlist);

            if (!banlist || banlist.metadata?.complete !== true) {
                console.error("[KC DECK] Banlist unavailable or incomplete:", format);

                showToast(t("banlistDataUnavailable"));
                return;
            }

            if (
                !Array.isArray(banlist.forbidden) ||
                !Array.isArray(banlist.limited) ||
                !Array.isArray(banlist.semiLimited)
            ) {
                showToast(t("banlistDataUnavailable"));
                return;
            }

            /* BANLIST VALIDATION */

            let validation;

            try {
                validation = await KC_BANLIST_VALIDATOR.validateDeck(deck, format, banlist);
            } catch (error) {
                console.error("[KC DECK] Validation exception:", error);

                showToast(t("banlistDataUnavailable"));
                return;
            }

            console.log("[KC DEBUG] Validation Detail:", JSON.stringify(validation, null, 2));

            console.table(
                [...deck.main, ...deck.extra].map((card) => ({
                    id: card.id,
                    name: card.englishName || card.koreanName || card.name,
                    quantity: card.quantity,
                })),
            );

            /* VALIDATION RESULT */

            if (!validation || validation.valid !== true) {
                if (validation?.errors?.length > 0) {
                    console.error("[KC BANLIST] Validation errors:", validation.errors);

                    showToast(t("banlistDataUnavailable"));
                    return;
                }

                if (validation?.violations?.length > 0) {
                    console.warn("[KC BANLIST] Deck violations:", validation.violations);

                    showToast(t("banlistViolation"));
                    return;
                }

                console.error("[KC BANLIST] Invalid validation result:", validation);

                showToast(t("banlistDataUnavailable"));
                return;
            }

            /* SUBMIT EVENT */

            document.dispatchEvent(
                new CustomEvent("kc:deck-submit", {
                    detail: {
                        main: structuredCloneSafe(deck.main),
                        extra: structuredCloneSafe(deck.extra),
                        format,
                        validation,
                        submittedAt: new Date().toISOString(),
                    },
                }),
            );

            showToast(t("deckSubmitted"));

            console.log("[KC DECK] Submitted successfully:", format);
        } finally {
            isSubmitting = false;

            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    }

    /* ========================================
       ACCOUNT CHANGE
    ======================================== */

    function handleAccountChange() {
        const changed = syncAccountScope();

        if (changed) {
            renderDeckManager();
            renderDeck();
        }
    }

    /* ========================================
       EVENTS
    ======================================== */

    function bindEvents() {
        if (form) {
            form.addEventListener("submit", (event) => {
                event.preventDefault();

                syncAccountScope();

                searchCards(searchInput?.value || "");
            });
        }

        searchResults?.addEventListener("click", (event) => {
            /* CARD DETAIL */

            const detailButton = event.target.closest("[data-detail-card]");

            if (detailButton) {
                try {
                    const card = JSON.parse(decodeURIComponent(detailButton.dataset.detailCard));

                    openCardDetails(card);
                } catch (error) {
                    console.error("[KC DECK] Card detail parsing failed:", error);
                }

                return;
            }

            /* ADD CARD */

            const addButton = event.target.closest("[data-add-card]");

            if (!addButton) return;

            try {
                const card = JSON.parse(decodeURIComponent(addButton.dataset.addCard));

                addCard(card);
            } catch (error) {
                console.error("[KC DECK] Card parsing failed:", error);

                showToast("CARD DATA ERROR");
            }
        });

        /* DECK CARD DETAIL */

        deckList?.addEventListener("click", (event) => {
            const detailButton = event.target.closest("[data-deck-card-detail]");

            if (!detailButton) return;

            try {
                const card = JSON.parse(decodeURIComponent(detailButton.dataset.deckCardDetail));

                openCardDetails(card);
            } catch (error) {
                console.error("[KC DECK] Deck card detail parsing failed:", error);
            }
        });

        /* REMOVE CARD */

        deckList?.addEventListener("click", (event) => {
            const button = event.target.closest("[data-remove-card]");

            if (!button) return;

            syncAccountScope();

            removeCard(button.dataset.removeCard, button.dataset.cardType);
        });

        /* DECK BUILDER / VAULT TABS */

        deckViewTabs.forEach((button) => {
            button.addEventListener("click", () => {
                switchDeckView(button.dataset.deckView);
            });
        });

        /* DECK VAULT ACTIONS */

        deckVaultGrid?.addEventListener("click", (event) => {
            const button = event.target.closest("[data-vault-action]");

            if (!button) return;

            syncAccountScope();

            const action = button.dataset.vaultAction;
            const deckId = button.dataset.deckId;

            const target = deckCollection.find((item) => item.id === deckId);

            if (!target) {
                showToast("DECK NOT FOUND.");
                return;
            }

            // LOAD
            if (action === "load") {
                switchDeck(deckId);
                switchDeckView("builder");
                return;
            }

            // DUPLICATE
            if (action === "duplicate") {
                saveDeck();

                const copied = createEmptyDeck(`${target.name} COPY`, target.format);

                copied.main = structuredCloneSafe(target.main);
                copied.extra = structuredCloneSafe(target.extra);

                deckCollection.push(copied);
                activeDeckId = copied.id;

                loadDeck();
                writeCollection();

                renderDeckManager();
                renderDeck();
                renderDeckVault();

                showToast("DECK DUPLICATED.");
                return;
            }

            // RENAME
            if (action === "rename") {
                const nextName = prompt("새로운 덱 이름을 입력하세요.", target.name);

                if (nextName === null) return;

                const name = nextName.trim();

                if (!name) {
                    showToast("덱 이름을 입력해주세요.");
                    return;
                }

                if (name.length > 40) {
                    showToast("덱 이름은 40자 이내로 입력해주세요.");
                    return;
                }

                target.name = name;
                target.updatedAt = new Date().toISOString();

                writeCollection();

                renderDeckManager();
                renderDeckVault();

                showToast("DECK NAME UPDATED.");
                return;
            }

            // DELETE
            if (action === "delete") {
                const confirmed = confirm(
                    `"${target.name}" 덱을 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`,
                );

                if (!confirmed) return;

                const wasActive = target.id === activeDeckId;

                deckCollection = deckCollection.filter((item) => item.id !== deckId);

                if (wasActive) {
                    if (deckCollection.length > 0) {
                        activeDeckId = deckCollection[0].id;
                        loadDeck();
                    } else {
                        activeDeckId = null;

                        deck = {
                            main: [],
                            extra: [],
                        };

                        applyFormat(DEFAULT_FORMAT);
                    }
                }

                writeCollection();

                renderDeckManager();
                renderDeck();
                renderDeckVault();

                showToast("DECK DELETED.");
                return;
            }
        });

        /* DECK TABS */

        /* DECK TABS */

        tabs.forEach((button) => {
            button.addEventListener("click", () => {
                switchTab(button.dataset.deckTab);
            });
        });

        /* CLEAR */

        clearButton?.addEventListener("click", clearDeck);

        /* SUBMIT */

        submitButton?.addEventListener("click", (event) => {
            event.preventDefault();

            submitDeck();
        });

        /* FORMAT CHANGE */

        formatSelect?.addEventListener("change", () => {
            syncAccountScope();

            const format = getCurrentFormat();

            const active = getActiveDeck();

            if (!active) return;

            active.format = format;

            saveDeck();
            renderDeck();

            console.log("[KC DECK] Format changed:", format);
        });

        /* DECK MANAGER LANGUAGE */

        window.addEventListener("kc:language-change", (event) => {
            console.log("[KC DECK] Language event:", event.detail.language);

            updateDeckManagerLanguage();
            renderDeckVault();
        });

        /* ACCOUNT CHANGE EVENTS */

        document.addEventListener("kc:auth-changed", handleAccountChange);

        window.addEventListener("focus", handleAccountChange);

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) {
                handleAccountChange();
            }
        });

        window.addEventListener("storage", (event) => {
            if (event.key === ACCOUNT_STORAGE_KEY) {
                handleAccountChange();
            }
        });
    }

    /* ========================================
       INITIALIZATION
    ======================================== */

    function init() {
        if (initialized) return;

        initialized = true;

        loadCollection();
        loadDeck();

        createDeckManagerUI();
        renderDeckManager();

        bindEvents();

        renderDeck();

        console.log("[KC DECK] MULTI DECK SYSTEM INITIALIZED.", {
            account: activeAccountScope,
            deckCount: deckCollection.length,
            activeDeck: getActiveDeck()?.name,
            format: getCurrentFormat(),
        });
    }

    /* ========================================
       PUBLIC API
    ======================================== */

    return {
        init,

        searchCards,
        addCard,
        renderDeck,
        clearDeck,
        submitDeck,

        getDeck: () => deck,
        getDeckCollection: () => deckCollection,
        getActiveDeck,

        createDeck,
        duplicateDeck,
        renameDeck,
        deleteDeck,
        switchDeck,

        switchTab,
        removeCard,
        getTotal,
        getDeckType,
        normalizeCard,
        escapeHTML,

        saveDeck,
        loadDeck,
        bindEvents,

        getCurrentFormat,
        getCurrentDeckRules,
        getBanlistForFormat,
        getCardBanlistStatus,
        validateDeckSize,

        handleAccountChange,
    };
})();

/* ========================================
   EXPORT
======================================== */

export default DeckSystem;
