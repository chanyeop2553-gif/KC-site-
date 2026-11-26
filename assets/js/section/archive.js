import { t } from "../language/language.js";

/* ========================================
   KC DUELIST ARCHIVE SYSTEM
======================================== */

export function initArchive() {
    /* =========================
       CONFIGURATION
    ========================= */

    const STORAGE_KEY = "kc-duelist-scenarios";

    /* =========================
       DOM
    ========================= */

    const createButton = document.getElementById("create-scenario-button");
    const editor = document.getElementById("scenario-editor");
    const cancelButton = document.getElementById("cancel-scenario-button");

    const form = document.getElementById("scenario-form");
    const titleInput = document.getElementById("scenario-title");
    const characterInput = document.getElementById("scenario-character");
    const contentInput = document.getElementById("scenario-content");

    const scenarioList = document.getElementById("scenario-list");

    /* SCENARIO VIEWER */

    const scenarioViewer = document.getElementById("scenario-viewer");
    const scenarioViewerBack = document.getElementById("scenario-viewer-back");

    const scenarioViewerTitle = document.getElementById("scenario-viewer-title");
    const scenarioViewerCharacter = document.getElementById("scenario-viewer-character");
    const scenarioViewerText = document.getElementById("scenario-viewer-text");

    const scenarioViewerCards = document.getElementById("scenario-viewer-cards");
    const scenarioViewerCardList = document.getElementById("scenario-viewer-card-list");

    /* CUSTOM CARD */

    const cardTypeInput = document.getElementById("custom-card-type");

    const monsterFields = document.getElementById("custom-monster-fields");
    const spellFields = document.getElementById("custom-spell-fields");
    const trapFields = document.getElementById("custom-trap-fields");

    const cardNameInput = document.getElementById("custom-card-name");
    const cardAttributeInput = document.getElementById("custom-card-attribute");
    const cardRaceInput = document.getElementById("custom-card-race");

    const cardLevelInput = document.getElementById("custom-card-level");
    const cardLevelLabel = document.getElementById("custom-card-level-label");

    const monsterCategoryContainer = document.getElementById("custom-monster-category");

    const cardAtkInput = document.getElementById("custom-card-atk");
    const cardDefInput = document.getElementById("custom-card-def");

    const cardDefGroup = cardDefInput?.closest(".form-group");

    const spellTypeInput = document.getElementById("custom-spell-type");
    const trapTypeInput = document.getElementById("custom-trap-type");

    const cardEffectInput = document.getElementById("custom-card-effect");

    const addCardButton = document.getElementById("add-custom-card-button");
    const customCardList = document.getElementById("custom-card-list");

    /* DELETE MODAL */

    const deleteModal = document.getElementById("scenario-delete-modal");
    const cancelDeleteButton = document.getElementById("cancel-delete-button");
    const confirmDeleteButton = document.getElementById("confirm-delete-button");

    /* =========================
   VALIDATION
========================= */

    const requiredElements = {
        createButton,
        editor,
        cancelButton,
        form,
        titleInput,
        characterInput,
        contentInput,
        scenarioList,
        scenarioViewer,
        scenarioViewerBack,
        scenarioViewerTitle,
        scenarioViewerCharacter,
        scenarioViewerText,
        scenarioViewerCards,
        scenarioViewerCardList,
    };

    const missingElements = Object.entries(requiredElements)
        .filter(([key, element]) => !element)
        .map(([key]) => key);

    if (missingElements.length > 0) {
        console.error("[KC ARCHIVE] Missing DOM elements:", missingElements);
        return;
    }

    console.log("[KC ARCHIVE] All required DOM elements found.");

    /* =========================
       STATE
    ========================= */

    let scenarios = [];
    let customCards = [];

    let pendingDeleteId = null;
    let currentScenarioId = null;

    let editingCardId = null;
    let editingScenarioId = null;

    const originalAddButtonHTML = addCardButton?.innerHTML || "";

    /* =========================
       HTML ESCAPE
    ========================= */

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

    /* =========================
       ID GENERATOR
    ========================= */

    function createId() {
        if (typeof crypto !== "undefined" && crypto.randomUUID) {
            return crypto.randomUUID();
        }

        return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    /* =========================
       TOAST
    ========================= */

    function showToast(message) {
        document.dispatchEvent(
            new CustomEvent("kc:toast", {
                detail: { message },
            }),
        );
    }

    /* =========================
       LANGUAGE
    ========================= */

    function getLanguage() {
        return localStorage.getItem("kc-language") || "en";
    }

    /* =========================
       CARD DATA CLONE
    ========================= */

    function cloneCards(cards) {
        if (!Array.isArray(cards)) return [];

        return cards.map((card) => ({
            ...card,
            monsterTypes: Array.isArray(card.monsterTypes) ? [...card.monsterTypes] : [],
        }));
    }

    /* =========================
       STORAGE
    ========================= */

    function saveScenarios() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios));

            return true;
        } catch (error) {
            console.error("[KC ARCHIVE] Storage save failed:", error);
            showToast(t("archiveSaveFailed"));
            return false;
        }
    }

    function loadScenarios() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

            scenarios = Array.isArray(saved) ? saved : [];
        } catch (error) {
            console.error("[KC ARCHIVE] Storage load failed:", error);
            scenarios = [];
        }
    }

    /* =========================
       MONSTER CATEGORY
    ========================= */

    function getSelectedMonsterTypes() {
        if (!monsterCategoryContainer) return [];

        return Array.from(
            monsterCategoryContainer.querySelectorAll('input[type="checkbox"]:checked'),
        ).map((input) => input.value);
    }

    function updateMonsterStatField() {
        if (!cardLevelInput || !cardLevelLabel) return;

        const types = getSelectedMonsterTypes();

        let statType = "level";
        let label = "LEVEL";
        let placeholder = "Enter level";
        let min = 1;
        let max = 13;

        const labelKey = types.includes("xyz") ? "rank" : types.includes("link") ? "link" : "level";

        const placeholderKey = types.includes("xyz")
            ? "rankPlaceholder"
            : types.includes("link")
              ? "linkPlaceholder"
              : "levelPlaceholder";

        cardLevelLabel.textContent = t(labelKey);
        cardLevelInput.placeholder = t(placeholderKey);
        // LINK monsters do not have DEF.
        if (cardDefGroup) {
            cardDefGroup.classList.toggle("hidden", statType === "link");
        }

        if (statType === "link" && cardDefInput) {
            cardDefInput.value = "";
        }
    }

    /* =========================
       CARD TYPE SWITCH
    ========================= */

    function updateCardFields() {
        if (!cardTypeInput) return;

        monsterFields?.classList.toggle("hidden", cardTypeInput.value !== "monster");

        spellFields?.classList.toggle("hidden", cardTypeInput.value !== "spell");

        trapFields?.classList.toggle("hidden", cardTypeInput.value !== "trap");

        updateMonsterStatField();
    }

    /* =========================
       EDITOR RESET
    ========================= */

    function resetCardInputs() {
        if (cardTypeInput) cardTypeInput.value = "";

        if (cardNameInput) cardNameInput.value = "";
        if (cardEffectInput) cardEffectInput.value = "";

        if (cardAttributeInput) cardAttributeInput.value = "";
        if (cardRaceInput) cardRaceInput.value = "";

        if (cardLevelInput) cardLevelInput.value = "";
        if (cardAtkInput) cardAtkInput.value = "";
        if (cardDefInput) cardDefInput.value = "";

        if (monsterCategoryContainer) {
            monsterCategoryContainer.querySelectorAll('input[type="checkbox"]').forEach((input) => {
                input.checked = false;
            });
        }

        if (spellTypeInput) spellTypeInput.value = "";
        if (trapTypeInput) trapTypeInput.value = "";

        updateCardFields();
    }

    function resetCardEditMode() {
        editingCardId = null;

        if (addCardButton) {
            addCardButton.innerHTML = originalAddButtonHTML;
        }
    }

    function resetEditor() {
        form.reset();

        customCards = [];

        editingCardId = null;
        editingScenarioId = null;

        resetCardEditMode();
        resetCardInputs();

        renderCustomCards();
    }

    /* =========================
       EDITOR OPEN / CLOSE
    ========================= */

    function openEditor() {
        resetEditor();

        editor.classList.remove("hidden");

        scenarioViewer.classList.add("hidden");
        scenarioList.classList.add("hidden");

        editor.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        titleInput.focus();
    }

    function closeEditor() {
        editor.classList.add("hidden");

        resetEditor();

        scenarioViewer.classList.add("hidden");
        scenarioList.classList.remove("hidden");
    }

    /* =========================
       MONSTER CARD DETAILS
    ========================= */

    function getMonsterCardDetails(card) {
        const attribute = card.attribute ? t(card.attribute.toLowerCase()) : "";

        const monsterTypes = Array.isArray(card.monsterTypes) ? card.monsterTypes : [];

        const categoryText = monsterTypes.map((type) => String(type).toUpperCase()).join(" / ");

        const levelType = card.levelType || "level";

        const statLabel = levelType === "rank" ? "RANK" : levelType === "link" ? "LINK" : "LEVEL";

        return [
            attribute,
            card.race,
            categoryText,
            card.level !== "" && card.level != null ? `${statLabel} ${card.level}` : "",
            card.atk !== "" && card.atk != null ? `ATK ${card.atk}` : "",
            card.def !== "" && card.def != null ? `DEF ${card.def}` : "",
        ]
            .filter(Boolean)
            .join(" · ");
    }

    /* =========================
       CUSTOM CARD RENDER
    ========================= */

    function renderCustomCards() {
        if (!customCardList) return;

        if (!customCards.length) {
            customCardList.innerHTML = `
                <div class="custom-card-empty">
                    ${escapeHTML(t("noCustomCards"))}
                </div>
            `;
            return;
        }

        customCardList.innerHTML = customCards
            .map((card, index) => {
                const cardType = t(card.type);

                const spellType = card.spellType
                    ? t(card.spellType === "quick-play" ? "quickPlay" : card.spellType)
                    : "";

                const trapType = card.trapType ? t(card.trapType) : "";

                let cardDetails = "";

                if (card.type === "monster") {
                    cardDetails = getMonsterCardDetails(card);
                } else if (card.type === "spell") {
                    cardDetails = [t("spell"), spellType].filter(Boolean).join(" · ");
                } else if (card.type === "trap") {
                    cardDetails = [t("trap"), trapType].filter(Boolean).join(" · ");
                }

                return `
                    <article
                        class="custom-card-item"
                        data-card-type="${escapeHTML(card.type)}"
                    >
                        <div class="custom-card-item-info">

                            <span class="custom-card-item-type">
                                ${escapeHTML(cardType)}
                            </span>

                            <h4>${escapeHTML(card.name)}</h4>

                            <p>${escapeHTML(cardDetails)}</p>

                            <div class="custom-card-item-effect">
                                ${escapeHTML(card.effect || t("noEffectDescription"))}
                            </div>

                        </div>

                        <div class="custom-card-item-actions">

                            <button
                                type="button"
                                class="edit-custom-card-button"
                                data-edit-card="${escapeHTML(card.id)}"
                                aria-label="Edit custom card"
                                title="Edit"
                            >
                                <i class="fa-solid fa-pen"></i>
                            </button>

                            <button
                                type="button"
                                class="remove-custom-card-button"
                                data-remove-card="${index}"
                                aria-label="${escapeHTML(t("removeCustomCard"))}"
                                title="${escapeHTML(t("removeCustomCard"))}"
                            >
                                <i class="fa-solid fa-trash"></i>
                            </button>

                        </div>
                    </article>
                `;
            })
            .join("");
    }

    /* =========================
       CARD FORM DATA
    ========================= */

    function getCardFormData(id = null) {
        const type = cardTypeInput?.value || "";

        const monsterTypes = type === "monster" ? getSelectedMonsterTypes() : [];

        const levelType = monsterTypes.includes("xyz")
            ? "rank"
            : monsterTypes.includes("link")
              ? "link"
              : "level";

        return {
            id: id || createId(),

            name: cardNameInput?.value.trim() || "",
            type,
            effect: cardEffectInput?.value.trim() || "",

            attribute: cardAttributeInput?.value || "",
            race: cardRaceInput?.value.trim() || "",

            monsterTypes,
            levelType,
            level: cardLevelInput?.value || "",

            atk: cardAtkInput?.value || "",
            def: levelType === "link" ? "" : cardDefInput?.value || "",

            spellType: spellTypeInput?.value || "",
            trapType: trapTypeInput?.value || "",
        };
    }

    /* =========================
       CARD VALIDATION
    ========================= */

    function validateCard(card) {
        if (!card.type || !card.name) {
            showToast(t("enterCardNameAndType"));
            return false;
        }

        if (card.type !== "monster") {
            return true;
        }

        const types = card.monsterTypes || [];

        const hasNormal = types.includes("normal");
        const hasEffect = types.includes("effect");

        if (hasNormal === hasEffect) {
            showToast("Select NORMAL or EFFECT.");
            return false;
        }

        const summonTypes = ["ritual", "fusion", "synchro", "xyz", "link"];

        const selectedSummonTypes = summonTypes.filter((type) => types.includes(type));

        if (selectedSummonTypes.length > 1) {
            showToast("Select only one summon type.");
            return false;
        }

        if (!card.attribute || !card.race || card.level === "" || card.atk === "") {
            showToast(t("completeMonsterDetails"));
            return false;
        }

        if (card.levelType !== "link" && card.def === "") {
            showToast(t("completeMonsterDetails"));
            return false;
        }

        const value = Number(card.level);

        if (!Number.isInteger(value)) {
            showToast("Enter a valid monster value.");
            return false;
        }

        if (card.levelType === "rank" && (value < 1 || value > 13)) {
            showToast("RANK must be between 1 and 13.");
            return false;
        }

        if (card.levelType === "link" && (value < 1 || value > 6)) {
            showToast("LINK must be between 1 and 6.");
            return false;
        }

        if (card.levelType === "level" && (value < 1 || value > 13)) {
            showToast("LEVEL must be between 1 and 13.");
            return false;
        }

        return true;
    }

    /* =========================
       ADD / UPDATE CUSTOM CARD
    ========================= */

    function addCustomCard(event) {
        event?.preventDefault();

        const wasEditing = Boolean(editingCardId);

        const card = getCardFormData(editingCardId);

        if (!validateCard(card)) return;

        if (wasEditing) {
            const index = customCards.findIndex((item) => item.id === editingCardId);

            if (index === -1) {
                console.error("[KC ARCHIVE] Editing card not found.");
                return;
            }

            customCards[index] = card;

            console.log("[KC ARCHIVE] Card updated:", card.name);
        } else {
            customCards.push(card);

            console.log("[KC ARCHIVE] Card added:", card.name);
        }

        resetCardEditMode();
        resetCardInputs();

        renderCustomCards();

        showToast(
            wasEditing
                ? getLanguage() === "ko"
                    ? "카드가 수정되었습니다."
                    : "Card updated."
                : t("customCardAdded"),
        );
    }

    /* =========================
       EDIT CUSTOM CARD
    ========================= */

    function editCustomCard(id) {
        const card = customCards.find((item) => item.id === id);

        if (!card) {
            console.error("[KC ARCHIVE] Card not found:", id);
            return;
        }

        editingCardId = id;

        cardTypeInput.value = card.type || "";

        if (monsterCategoryContainer) {
            const savedTypes = Array.isArray(card.monsterTypes) ? card.monsterTypes : [];

            monsterCategoryContainer.querySelectorAll('input[type="checkbox"]').forEach((input) => {
                input.checked = savedTypes.includes(input.value);
            });
        }

        updateCardFields();

        if (cardNameInput) {
            cardNameInput.value = card.name || "";
        }

        if (cardEffectInput) {
            cardEffectInput.value = card.effect || "";
        }

        if (cardAttributeInput) {
            cardAttributeInput.value = card.attribute || "";
        }

        if (cardRaceInput) {
            cardRaceInput.value = card.race || "";
        }

        if (cardLevelInput) {
            cardLevelInput.value = card.level ?? "";
        }

        if (cardAtkInput) {
            cardAtkInput.value = card.atk ?? "";
        }

        if (cardDefInput) {
            cardDefInput.value = card.def ?? "";
        }

        if (spellTypeInput) {
            spellTypeInput.value = card.spellType || "";
        }

        if (trapTypeInput) {
            trapTypeInput.value = card.trapType || "";
        }

        // Restore the correct stat type for older cards too.
        if (card.levelType === "rank" || card.levelType === "link") {
            cardLevelInput.dataset.statType = card.levelType;
        }

        updateMonsterStatField();

        if (cardLevelInput) {
            cardLevelInput.value = card.level ?? "";
        }

        const language = getLanguage();

        if (addCardButton) {
            addCardButton.textContent = language === "ko" ? "수정 저장" : "SAVE CHANGES";
        }

        cardNameInput?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });

        cardNameInput?.focus();

        console.log("[KC ARCHIVE] Editing card:", card.name);
    }

    /* =========================
       CANCEL CARD EDIT
    ========================= */

    function cancelCardEdit() {
        resetCardEditMode();
        resetCardInputs();
    }

    /* =========================
       REMOVE CUSTOM CARD
    ========================= */

    function removeCustomCard(index) {
        if (!Number.isInteger(index) || index < 0 || index >= customCards.length) {
            return;
        }

        const removedCard = customCards[index];

        if (removedCard.id === editingCardId) {
            cancelCardEdit();
        }

        customCards.splice(index, 1);

        renderCustomCards();

        showToast(t("customCardRemoved"));
    }

    /* =========================
       SCENARIO VIEWER
    ========================= */

    function showScenarioList() {
        currentScenarioId = null;

        scenarioViewer.classList.add("hidden");
        editor.classList.add("hidden");

        scenarioList.classList.remove("hidden");
    }

    function renderScenarioViewer(scenario) {
        if (!scenario) return;

        scenarioViewerTitle.textContent = scenario.title || "";
        scenarioViewerCharacter.textContent = scenario.character || "—";
        scenarioViewerText.textContent = scenario.content || "";

        const cards = Array.isArray(scenario.cards) ? scenario.cards : [];

        if (!cards.length) {
            scenarioViewerCards.classList.add("hidden");
            scenarioViewerCardList.innerHTML = "";
            return;
        }

        scenarioViewerCards.classList.remove("hidden");

        scenarioViewerCardList.innerHTML = cards
            .map((card) => {
                const cardType = t(card.type);

                let cardDetails = "";

                if (card.type === "monster") {
                    cardDetails = getMonsterCardDetails(card);
                } else if (card.type === "spell") {
                    const spellType = card.spellType
                        ? t(card.spellType === "quick-play" ? "quickPlay" : card.spellType)
                        : "";

                    cardDetails = [t("spell"), spellType].filter(Boolean).join(" · ");
                } else if (card.type === "trap") {
                    const trapType = card.trapType ? t(card.trapType) : "";

                    cardDetails = [t("trap"), trapType].filter(Boolean).join(" · ");
                }

                return `
                    <article
                        class="scenario-viewer-card"
                        data-card-type="${escapeHTML(card.type)}"
                    >
                        <span class="scenario-viewer-card-type">
                            ${escapeHTML(cardType)}
                        </span>

                        <h4>${escapeHTML(card.name)}</h4>

                        <p class="scenario-viewer-card-details">
                            ${escapeHTML(cardDetails)}
                        </p>

                        <div class="scenario-viewer-card-effect">
                            ${escapeHTML(card.effect || t("noEffectDescription"))}
                        </div>
                    </article>
                `;
            })
            .join("");
    }

    function openScenarioViewer(id) {
        const scenario = scenarios.find((item) => item.id === id);

        if (!scenario) return;

        currentScenarioId = id;

        renderScenarioViewer(scenario);

        scenarioList.classList.add("hidden");
        editor.classList.add("hidden");

        scenarioViewer.classList.remove("hidden");

        scenarioViewer.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    /* =========================
       SCENARIO LIST RENDER
    ========================= */

    function renderScenarios() {
        if (!scenarios.length) {
            scenarioList.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-book-open"></i>
                    <p>${escapeHTML(t("noScenarios"))}</p>
                </div>
            `;
            return;
        }

        scenarioList.innerHTML = scenarios
            .map(
                (scenario) => `
                    <article
                        class="scenario-card"
                        data-scenario-id="${escapeHTML(scenario.id)}"
                    >

                        <button
                            type="button"
                            class="scenario-title-button"
                            data-open-scenario="${escapeHTML(scenario.id)}"
                        >
                            <i class="fa-solid fa-book-open"></i>

                            <span class="scenario-title">
                                ${escapeHTML(scenario.title)}
                            </span>

                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </button>

                        <button
                            type="button"
                            class="edit-scenario-button"
                            data-edit-scenario="${escapeHTML(scenario.id)}"
                            title="Edit scenario"
                            aria-label="Edit scenario"
                        >
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button
                            type="button"
                            class="delete-scenario-button"
                            data-delete-scenario="${escapeHTML(scenario.id)}"
                            title="${escapeHTML(t("deleteScenarioTitle"))}"
                            aria-label="${escapeHTML(t("deleteScenarioTitle"))}"
                        >
                            <i class="fa-solid fa-trash"></i>
                            ${escapeHTML(t("delete"))}
                        </button>

                    </article>
                `,
            )
            .join("");
    }

    /* =========================
       CREATE SCENARIO
    ========================= */

    function createScenario(event) {
        event.preventDefault();

        const title = titleInput.value.trim();
        const character = characterInput.value.trim();
        const content = contentInput.value.trim();

        if (!title || !content) {
            showToast(t("completeRequiredFields"));
            return;
        }

        const scenario = {
            id: createId(),

            title,
            character,
            content,

            cards: cloneCards(customCards),

            createdAt: new Date().toISOString(),
        };

        scenarios.unshift(scenario);

        if (!saveScenarios()) {
            scenarios.shift();
            return;
        }

        renderScenarios();

        closeEditor();

        showToast(t("scenarioPublished"));

        console.log("[KC ARCHIVE] Scenario published:", scenario.title);
    }

    /* =========================
       EDIT SCENARIO
    ========================= */

    function editScenario(id) {
        const scenario = scenarios.find((item) => item.id === id);

        if (!scenario) {
            console.error("[KC ARCHIVE] Scenario not found:", id);
            return;
        }

        editingScenarioId = id;
        currentScenarioId = null;

        titleInput.value = scenario.title || "";
        characterInput.value = scenario.character || "";
        contentInput.value = scenario.content || "";

        customCards = cloneCards(scenario.cards);

        resetCardEditMode();
        resetCardInputs();

        renderCustomCards();

        scenarioList.classList.add("hidden");
        scenarioViewer.classList.add("hidden");

        editor.classList.remove("hidden");

        editor.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        titleInput.focus();

        console.log("[KC ARCHIVE] Editing scenario:", scenario.title);
    }

    /* =========================
       UPDATE SCENARIO
    ========================= */

    function updateScenario(event) {
        event.preventDefault();

        const index = scenarios.findIndex((item) => item.id === editingScenarioId);

        if (index === -1) {
            console.error("[KC ARCHIVE] Scenario update target not found.");
            return;
        }

        const title = titleInput.value.trim();
        const character = characterInput.value.trim();
        const content = contentInput.value.trim();

        if (!title || !content) {
            showToast(t("completeRequiredFields"));
            return;
        }

        const previousScenario = scenarios[index];

        const updatedScenario = {
            ...previousScenario,

            title,
            character,
            content,

            cards: cloneCards(customCards),

            updatedAt: new Date().toISOString(),
        };

        scenarios[index] = updatedScenario;

        if (!saveScenarios()) {
            scenarios[index] = previousScenario;
            return;
        }

        console.log("[KC ARCHIVE] Scenario updated:", updatedScenario.title);

        renderScenarios();

        closeEditor();

        showToast(getLanguage() === "ko" ? "시나리오가 수정되었습니다." : "Scenario updated.");
    }

    /* =========================
       DELETE SCENARIO
    ========================= */

    function deleteScenario(id) {
        const index = scenarios.findIndex((item) => item.id === id);

        if (index === -1) return;

        const deletedScenario = scenarios[index];

        scenarios.splice(index, 1);

        if (!saveScenarios()) {
            scenarios.splice(index, 0, deletedScenario);
            return;
        }

        renderScenarios();

        if (currentScenarioId === id) {
            showScenarioList();
        }

        showToast(t("scenarioDeleted"));
    }

    /* =========================
       DELETE MODAL
    ========================= */

    function openDeleteModal(id) {
        pendingDeleteId = id;

        if (!deleteModal) {
            console.error("[KC ARCHIVE] Delete modal element not found.");
            return;
        }

        deleteModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";

        console.log("[KC ARCHIVE] Delete modal opened:", id);
    }

    function closeDeleteModal() {
        if (!deleteModal) return;

        deleteModal.classList.add("hidden");
        document.body.style.overflow = "";

        pendingDeleteId = null;

        console.log("[KC ARCHIVE] Delete modal closed.");
    }

    /* =========================
       EVENTS
    ========================= */

    createButton.addEventListener("click", openEditor);

    cancelButton.addEventListener("click", closeEditor);

    form.addEventListener("submit", (event) => {
        if (editingScenarioId) {
            updateScenario(event);
        } else {
            createScenario(event);
        }
    });

    /* CARD EVENTS */

    cardTypeInput?.addEventListener("change", updateCardFields);

    monsterCategoryContainer?.addEventListener("change", updateMonsterStatField);

    addCardButton?.addEventListener("click", addCustomCard);

    customCardList?.addEventListener("click", (event) => {
        const editButton = event.target.closest("[data-edit-card]");

        if (editButton) {
            editCustomCard(editButton.dataset.editCard);
            return;
        }

        const removeButton = event.target.closest("[data-remove-card]");

        if (removeButton) {
            removeCustomCard(Number(removeButton.dataset.removeCard));
        }
    });

    /* SCENARIO LIST EVENTS */

    scenarioList.addEventListener("click", (event) => {
        const deleteButton = event.target.closest("[data-delete-scenario]");

        if (deleteButton) {
            openDeleteModal(deleteButton.dataset.deleteScenario);
            return;
        }

        const editButton = event.target.closest("[data-edit-scenario]");

        if (editButton) {
            editScenario(editButton.dataset.editScenario);
            return;
        }

        const openButton = event.target.closest("[data-open-scenario]");

        if (openButton) {
            openScenarioViewer(openButton.dataset.openScenario);
        }
    });

    /* VIEWER BACK */

    scenarioViewerBack.addEventListener("click", showScenarioList);

    /* CANCEL DELETE */

    cancelDeleteButton?.addEventListener("click", closeDeleteModal);

    /* CONFIRM DELETE */

    confirmDeleteButton?.addEventListener("click", () => {
        if (!pendingDeleteId) return;

        deleteScenario(pendingDeleteId);
        closeDeleteModal();
    });

    /* BACKDROP CLICK */

    deleteModal
        ?.querySelector(".delete-modal-backdrop")
        ?.addEventListener("click", closeDeleteModal);

    /* =========================
       ESC KEY
    ========================= */

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;

        if (deleteModal && !deleteModal.classList.contains("hidden")) {
            closeDeleteModal();
            return;
        }

        if (!editor.classList.contains("hidden")) {
            closeEditor();
            return;
        }

        if (!scenarioViewer.classList.contains("hidden")) {
            showScenarioList();
        }
    });

    /* =========================
       INITIALIZATION
    ========================= */

    loadScenarios();

    renderScenarios();

    updateCardFields();
    renderCustomCards();

    /* =========================
       LANGUAGE CHANGE
    ========================= */

    window.addEventListener("kc:language-change", () => {
        renderScenarios();
        renderCustomCards();

        if (currentScenarioId) {
            const scenario = scenarios.find((item) => item.id === currentScenarioId);

            if (scenario) {
                renderScenarioViewer(scenario);
            } else {
                showScenarioList();
            }
        }

        if (editingCardId && addCardButton) {
            addCardButton.textContent = getLanguage() === "ko" ? "수정 저장" : "SAVE CHANGES";
        }
    });

    console.log("[KC ARCHIVE] SYSTEM INITIALIZED.");
}
