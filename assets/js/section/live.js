```javascript
/* ========================================
   KC LIVE - PARODY ARCHIVE SYSTEM
======================================== */

import { t, getCurrentLanguage } from "../language/language.js";

const STORAGE_KEY = "kc-live-parodies";

/* ========================================
   CATEGORY SYSTEM
======================================== */

const PARODY_CATEGORIES = {
    ALL: "all",
    DUELIST: "duelist",
    CHARACTER: "character",
    SERIES: "series",
    CARD: "card",
    OTHER: "other",
};

const CATEGORY_LABELS = {
    all: "allParodies",
    duelist: "duelist",
    character: "character",
    series: "series",
    card: "cardParody",
    other: "other",
};

const DEFAULT_TITLE_KEYS = {
    1: "liveTitleRegistration",
    2: "liveTitleChocolateBar",
    3: "liveTitleCardsSpace",
    4: "liveTitleAlcatraz",
    5: "liveTitlePlasma",
};

const DEFAULT_PARODY_KEYS = {
    1: {
        description: "liveDescriptionRegistration",
        characters: "liveCharactersRegistration",
    },
    2: {
        description: "liveDescriptionChocolateBar",
        characters: "liveCharactersChocolateBar",
    },
    3: {
        description: "liveDescriptionCardsSpace",
        characters: "liveCharactersCardsSpace",
    },
    4: {
        description: "liveDescriptionAlcatraz",
        characters: "liveCharactersAlcatraz",
    },
    5: {
        description: "liveDescriptionPlasma",
        characters: "liveCharactersPlasma",
    },
};

/* ========================================
   DEFAULT PARODIES
======================================== */

const defaultParodies = [
    {
        id: 1,
        title: "Duelist Registration System",
        titleKey: "liveTitleRegistration",
        category: "character",
        characters: "SETO KAIBA · VIEWERS",
        description:
            "What if Kaiba Corporation revolutionized public administration through Duelist Decks?",
        script: `
시청자들: 덱이 없음 주민등록도 못한단 게 말이 돼?

카이바: 뭐가 말이 안 된단거지? 난 덱을 등록하라고만 했지, 듀얼리스트만 주민등록 할 수 있다고 한 적은 없어.

시청자들: 어쨌든 일개 게임 회사가 행정업무에 개입한단 소리잖아?

카이바: 그래 확실히 말이 안될 순 있지. 하지만 이 만화가 탄생한 일본은 현재는 자신의 신분을 증명할려면 마이넘버 카드라는 게 있지만 내가 나오던 2016년 <유희왕 - 더 사크사이드 오브 디멘션즈> 때는 그 제도가 막 도입되어서 효과가 미미하던 시절이었어, 그래서 당시에는 여권이나, 운전면허 같은 공식 자료가 필요한데 여행도 못 가고 운전도 안 해봤다면 자신의 이름과 주소가 기록된 공과금 납부서를 떼야 하는데 도장도 3개 이상 승인받고 자동화가 아닌 수기로 이뤄지기에 엄청나게 오래걸리지. 근데 아무 카드 40장으로 이뤄진 덱 하나만 등록하면 너무나도 쉽게 자신의 신분을 증명하고 향후 우리 회사의 상품을 구매해주는 고객에게 우선적으로 행정 업무는 물론 추가 복지 혜택도 주는데 그게 어디가 이상하단거지?

시청자들: 이런 ㅆㅂ 존나게 혁신적인 시스템이잖아?
`,
    },
    {
        id: 2,
        title: "Jack Atlas & The Chocolate Bar",
        titleKey: "liveTitleChocolateBar",
        category: "series",
        characters: "JACK ATLAS · SETO KAIBA",
        description: "Jack Atlas discovers the cruel reality of internet nicknames.",
        script: `
잭 아틀라스: 유튜브에 내 덱으로 초코바와 소라고동이라 하는데 그게 무슨 소리야?

카이바: 그건 아틀라스라는 초코바가 실제로 있어서 그래. 초코바의 고동을 지금 여기서 그 대열을 이루어 천지가 개벽할 힘을 보아라! 싱크로 소환! => 이렇단 거지 그래도 전직 킹 직 아틀라스보단 낫지 않아?

잭 아틀라스: 어느쪽이든 맘에 안 드는데? 그리고 누가 전직 킹이냐?!!!
`,
    },
    {
        id: 3,
        title: "Cards Into Space",
        titleKey: "liveTitleCardsSpace",
        category: "character",
        characters: "SETO KAIBA · VIEWERS",
        description: "Kaiba explains why launching cards into space was not so absurd.",
        script: `
시청자들: 우주로 카드는 왜 쏘아 올린거야? 네가 아무리 부자라지만 우주 파동 어쩌고로 네오 스페이시언과 네오스 만들어진 건 인정하겠는데 만화라고 해도 과장이 너무 과한 거 아냐?

카이바: 그래 당시 애니로는 정말 과분했지. 하지만 2024년에 <승리의 여신:니케>의 개발사인 시프트업 사 역시 2주년 기념으로 유저들의 응원 메세지와 함께 우주로 발사체를 쏘아 올려 자회사의 신(新) 니케인 신데렐라를 대대적으로 홍보한 사례가 있었는데 그게 어디가 과분하단 거지?

시청자들: 이런 ㅆㅂ 왜 진짜 있었던 일인데?
`,
    },
    {
        id: 4,
        title: "Alcatraz: Explosion Is Art",
        titleKey: "liveTitleAlcatraz",
        category: "character",
        characters: "SETO KAIBA · VIEWERS",
        description: "Kaiba defends the destruction of Duel Tower as a corporate declaration.",
        script: `
시청자들: 듀얼 타워는 왜 폭파한거야?

카이바: 드디어 그쪽들도 배틀 시티 얘기를 꺼내는군?

시청자들: 그전까지도 잘만 얘기해 줬으면서 진짜 생돈 썩어나지 않냐? 로켓에 듀얼 타워까지 네가 초특급 다이아 수저 아니었음 벌써 망했을 걸?

카이바: 뼈 때리는 발언이지만 그것도 맞는 말이라 반박할 수 없군

시청자들: 아무튼 슬슬 얘기해주지 않겠어? 왜 아르마딜로(?)에 듀얼 타워를 설치했다가 폭파한 건데?

카이바: 아르마딜로가 아니라 알카트라즈겠지. 사실 알카트라즈는 카이바 코퍼레이션이 원래 군수 산업을 위해 설치한 섬이었지. 하지만 폐막식으로 굳이 알카트라즈를 듀얼 타워와 함께 폭파한 후에 카이바 코퍼레이션의 사장인 내가 푸른 눈의 백룡의 모습을 한 제트기를 타고 돌아가는 엔딩은 카이바 코퍼레이션이 완벽히 군수 산업을 접고, 게임 어뮤즈먼트 산업으로 완전히 전향했음을 배틀시티라는 이벤트를 이용해 전세계적으로 포부로는 전우주에까지 선언하는 연출이었지. 또한 2024년 파리 올림픽 폐막식에 톰 크루즈가 와이어를 타고 내려온 폐막식처럼 전두엽을 자극하는 임팩트 있는 폐막을 하면 "저 회사는 돈만 있음 저런 폐막식도 하는군?"을 뇌리에 각인시켜줘야 향후 투자자들이 우리 회사에 투자하는 걸 더 긍정적으로 검토할 수 있지 않겠나?

시청자들: 이런 ㅆㅂ 역시 폭발은 예술이었잖아? Oh, it's an art~!
`,
    },
    {
        id: 5,
        title: "Plasma: Kamen Rider Decade",
        titleKey: "liveTitlePlasma",
        category: "card",
        characters: "PLASMA · NEOS · EVIL HERO",
        description: "Plasma claims to be Kamen Rider Decade. The Evil Heroes disagree.",
        script: `
플리즈마: 난 가면라이더 디케이드다!

네오스: ...?

다른 E.히어로들: ...?

다른 E.히어로들: 약했니?

다른 E.히어로들: 유벨이 이상하게 만들어놨냐?

플리즈마: 난 모든 카드로 변신할 수 있어! 그래서 난 디케이드다!

이블 히어로: 마법이랑 함정은 흉내도 못 내면서 말도 안 되는 소릴하고 있어.

나레이션: (사악한 히어로답게 주먹으로 해결. => 퍼퍼퍽!!!)

플리즈마: ....하흫... => 감격(?)
`,
    },
];

/* ========================================
   LANGUAGE HELPERS
======================================== */

function getLanguage() {
    return getCurrentLanguage() === "ko" ? "ko" : "en";
}

function isKoreanLanguage() {
    return getLanguage() === "ko";
}

function getEditButtonLabel() {
    return isKoreanLanguage() ? "수정" : "EDIT";
}

function getSaveChangesLabel() {
    return isKoreanLanguage() ? "수정 사항 저장" : "SAVE CHANGES";
}

/* ========================================
   DEFAULT CONTENT
======================================== */

function getDefaultLocalizedContent(parody, language = getLanguage()) {
    const titleKey = DEFAULT_TITLE_KEYS[parody.id];
    const contentKeys = DEFAULT_PARODY_KEYS[parody.id];

    if (!titleKey || !contentKeys) {
        return {
            title: parody.title || "",
            description: parody.description || "",
            characters: parody.characters || "",
        };
    }

    return {
        title: t(titleKey),
        description: t(contentKeys.description),
        characters: t(contentKeys.characters),
    };
}

function getLocalizedContent(parody, language = getLanguage()) {
    const fallback = getDefaultLocalizedContent(parody, language);

    if (!isDefaultParody(parody)) {
        return {
            title: parody.title || "",
            description: parody.description || "",
            characters: parody.characters || "",
        };
    }

    if (!parody.customized) {
        return fallback;
    }

    const localized = parody.localizedContent?.[language];

    return {
        title: localized?.title ?? fallback.title,
        description: localized?.description ?? fallback.description,
        characters: localized?.characters ?? fallback.characters,
    };
}

/* ========================================
   CATEGORY HELPERS
======================================== */

function getCategoryLabel(category) {
    const translationKey = CATEGORY_LABELS[category];

    return translationKey ? t(translationKey) : t("parody");
}

function getParodyTitle(parody) {
    return getLocalizedContent(parody).title;
}

function getParodyDescription(parody) {
    return getLocalizedContent(parody).description || t("noDescriptionAvailable");
}

function getParodyCharacters(parody) {
    return getLocalizedContent(parody).characters || t("unknownCharacters");
}

/* ========================================
   STORAGE
======================================== */

function isDefaultParody(parody) {
    return Boolean(DEFAULT_TITLE_KEYS[parody.id]);
}

function migrateDefaultParody(parody) {
    if (!parody.customized || !isDefaultParody(parody)) {
        return { ...parody };
    }

    if (parody.localizedContent?.en && parody.localizedContent?.ko) {
        return { ...parody };
    }

    const currentLanguage = getLanguage();
    const defaultEn = getDefaultLocalizedContent(parody, "en");
    const defaultKo = getDefaultLocalizedContent(parody, "ko");

    const existingLocalized = parody.localizedContent || {};

    const migrated = {
        en: {
            ...defaultEn,
            ...(existingLocalized.en || {}),
        },
        ko: {
            ...defaultKo,
            ...(existingLocalized.ko || {}),
        },
    };

    // 기존 수정 데이터는 현재 언어에 보존
    migrated[currentLanguage] = {
        title: parody.title ?? migrated[currentLanguage].title,
        description: parody.description ?? migrated[currentLanguage].description,
        characters: parody.characters ?? migrated[currentLanguage].characters,
    };

    return {
        ...parody,
        localizedContent: migrated,
    };
}

function loadParodies() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                const savedDefaults = new Map(
                    parsed
                        .filter((item) => item.customized === true)
                        .map((item) => [
                            String(item.id),
                            migrateDefaultParody(item),
                        ]),
                );

                const userParodies = parsed
                    .filter((item) => !DEFAULT_TITLE_KEYS[item.id])
                    .map((item) => ({
                        ...item,
                        category:
                            item.category === "kaiba"
                                ? "character"
                                : item.category === "5ds"
                                  ? "series"
                                  : item.category,
                    }));

                const mergedDefaults = defaultParodies.map((defaultParody) => {
                    const customized = savedDefaults.get(String(defaultParody.id));

                    return customized
                        ? { ...defaultParody, ...customized, customized: true }
                        : { ...defaultParody };
                });

                return [...mergedDefaults, ...userParodies];
            }
        }
    } catch (error) {
        console.error("[KC LIVE] Failed to load parodies:", error);
    }

    return defaultParodies.map((parody) => ({ ...parody }));
}

function saveParodies() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parodies));
        return true;
    } catch (error) {
        console.error("[KC LIVE] Failed to save parodies:", error);
        showToast(t("parodySaveFailed"));
        return false;
    }
}

/* ========================================
   STATE
======================================== */

let parodies = loadParodies();
let activeFilter = PARODY_CATEGORIES.ALL;
let currentParodyId = null;
let editingParodyId = null;

/* ========================================
   TOAST
======================================== */

function showToast(message) {
    if (typeof window.showToast === "function") {
        window.showToast(message);
        return;
    }

    console.log(`[KC LIVE] ${message}`);
}

/* ========================================
   SCRIPT PARSER
======================================== */

function parseScript(script) {
    if (!script || typeof script !== "string") {
        return [];
    }

    const dialogueLines = [];

    const lines = script
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

    lines.forEach((line) => {
        const segments = line.split(/\/(?=\s*[^/:]{1,40}\s*:)/);

        segments.forEach((segment) => {
            const trimmed = segment.trim();

            if (!trimmed) return;

            const separatorIndex = trimmed.indexOf(":");

            if (separatorIndex !== -1) {
                const character = trimmed.slice(0, separatorIndex).trim();
                const dialogue = trimmed.slice(separatorIndex + 1).trim();

                if (character && dialogue) {
                    dialogueLines.push({
                        character,
                        dialogue,
                        isNarration: character === "나레이션",
                    });

                    return;
                }
            }

            dialogueLines.push({
                character: "나레이션",
                dialogue: trimmed,
                isNarration: true,
            });
        });
    });

    return dialogueLines;
}

/* ========================================
   VIEW MANAGEMENT
======================================== */

function getLiveElements(page) {
    return {
        list: page.querySelector("#live-parody-list"),
        viewer: page.querySelector("#live-parody-viewer"),
        editor: page.querySelector("#live-parody-editor"),
    };
}

function showFeed(page) {
    const { list, viewer, editor } = getLiveElements(page);

    if (list) list.classList.remove("hidden");
    if (viewer) viewer.classList.add("hidden");
    if (editor) editor.classList.add("hidden");

    currentParodyId = null;
    editingParodyId = null;
}

function showViewer(page) {
    const { list, viewer, editor } = getLiveElements(page);

    if (list) list.classList.add("hidden");
    if (viewer) viewer.classList.remove("hidden");
    if (editor) editor.classList.add("hidden");
}

function showEditor(page) {
    const { list, viewer, editor } = getLiveElements(page);

    if (list) list.classList.add("hidden");
    if (viewer) viewer.classList.add("hidden");
    if (editor) editor.classList.remove("hidden");
}

/* ========================================
   VIEWER EDIT BUTTON
======================================== */

function createViewerEditButton(page) {
    const viewerHeader = page.querySelector(".live-viewer-header");

    if (!viewerHeader) {
        console.error("[KC LIVE] Viewer header not found.");
        return null;
    }

    let editButton = page.querySelector("#live-viewer-edit");

    if (editButton) {
        return editButton;
    }

    editButton = document.createElement("button");
    editButton.type = "button";
    editButton.id = "live-viewer-edit";
    editButton.className = "secondary-button live-parody-edit";

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-pen-to-square";

    const label = document.createElement("span");
    label.textContent = getEditButtonLabel();

    editButton.append(icon, label);
    viewerHeader.appendChild(editButton);

    return editButton;
}

function updateViewerEditButton(page) {
    const button = page.querySelector("#live-viewer-edit");

    if (!button) return;

    const label = button.querySelector("span");

    if (label) {
        label.textContent = getEditButtonLabel();
    }
}

/* ========================================
   EDITOR MODE UI
======================================== */

function updateEditorMode(page) {
    const isEditing = editingParodyId !== null;

    const heading = page.querySelector(".live-editor-header h2");
    const headingFirst = heading?.querySelector('[data-i18n="create"]');

    const submitButton = page.querySelector('#live-parody-form button[type="submit"] span');
    const submitIcon = page.querySelector('#live-parody-form button[type="submit"] i');

    if (headingFirst) {
        headingFirst.textContent = isEditing ? "EDIT" : t("create");
    }

    if (submitButton) {
        submitButton.textContent = isEditing ? getSaveChangesLabel() : t("publishParody");
    }

    if (submitIcon) {
        submitIcon.className = isEditing
            ? "fa-solid fa-floppy-disk"
            : "fa-solid fa-paper-plane";
    }
}

/* ========================================
   PARODY CARD
======================================== */

function createParodyCard(parody, index) {
    const article = document.createElement("article");
    article.className = "live-parody-card";
    article.dataset.liveCategory = parody.category;

    const header = document.createElement("div");
    header.className = "live-parody-card-header";

    const category = document.createElement("span");
    category.className = "live-parody-category";
    category.textContent = getCategoryLabel(parody.category);

    const number = document.createElement("span");
    number.className = "live-parody-number";
    number.textContent = `EP. ${String(index + 1).padStart(3, "0")}`;

    header.append(category, number);

    const title = document.createElement("h3");
    title.textContent = getParodyTitle(parody);

    const description = document.createElement("p");
    description.className = "live-parody-description";
    description.textContent = getParodyDescription(parody);

    const meta = document.createElement("div");
    meta.className = "live-parody-meta";

    const characters = document.createElement("span");

    const usersIcon = document.createElement("i");
    usersIcon.className = "fa-solid fa-users";

    characters.append(
        usersIcon,
        document.createTextNode(` ${getParodyCharacters(parody)}`),
    );

    const scriptMeta = document.createElement("span");

    const scriptIcon = document.createElement("i");
    scriptIcon.className = "fa-solid fa-scroll";

    scriptMeta.append(scriptIcon, document.createTextNode(` ${t("parodyScript")}`));

    meta.append(characters, scriptMeta);

    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.className = "live-parody-open";
    openButton.dataset.liveParody = parody.id;

    const buttonText = document.createElement("span");
    buttonText.textContent = t("readParody");

    const arrow = document.createElement("i");
    arrow.className = "fa-solid fa-arrow-right";

    openButton.append(buttonText, arrow);

    if (!isDefaultParody(parody)) {
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "live-parody-delete";
        deleteButton.dataset.deleteParody = parody.id;
        deleteButton.setAttribute("aria-label", t("deleteParody"));

        const deleteIcon = document.createElement("i");
        deleteIcon.className = "fa-solid fa-trash";

        const deleteText = document.createElement("span");
        deleteText.textContent = t("deleteParody");

        deleteButton.append(deleteIcon, deleteText);
        article.append(deleteButton);
    }

    article.append(header, title, description, meta, openButton);

    return article;
}

/* ========================================
   DELETE PARODY
======================================== */

function deleteParody(page, parodyId) {
    const parodyIndex = parodies.findIndex(
        (item) => String(item.id) === String(parodyId),
    );

    if (parodyIndex === -1) {
        showToast(t("parodyNotFound"));
        return;
    }

    const parody = parodies[parodyIndex];

    if (isDefaultParody(parody)) return;

    if (!window.confirm(t("confirmDeleteParody"))) return;

    const deletedParody = parodies.splice(parodyIndex, 1)[0];

    if (!saveParodies()) {
        parodies.splice(parodyIndex, 0, deletedParody);
        return;
    }

    if (String(currentParodyId) === String(parodyId)) {
        showFeed(page);
    }

    renderParodies(page);
    showToast(t("parodyDeleted"));
}

/* ========================================
   RENDER PARODIES
======================================== */

function renderParodies(page) {
    const list = page.querySelector("#live-parody-list");

    if (!list) return;

    list.innerHTML = "";

    const filteredParodies = parodies.filter((parody) => {
        if (activeFilter === PARODY_CATEGORIES.ALL) return true;

        if (activeFilter === PARODY_CATEGORIES.DUELIST) {
            return parody.category !== PARODY_CATEGORIES.OTHER;
        }

        return parody.category === activeFilter;
    });

    if (filteredParodies.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "live-empty-state";
        emptyState.textContent = t("noParodiesFound");
        list.appendChild(emptyState);
        return;
    }

    filteredParodies.forEach((parody, index) => {
        list.appendChild(createParodyCard(parody, index));
    });
}

/* ========================================
   OPEN PARODY
======================================== */

function openParody(page, parodyId) {
    const parody = parodies.find(
        (item) => String(item.id) === String(parodyId),
    );

    if (!parody) {
        showToast(t("parodyNotFound"));
        return;
    }

    currentParodyId = parody.id;
    editingParodyId = null;

    const categoryElement = page.querySelector("#live-viewer-category");
    const titleElement = page.querySelector("#live-viewer-title");
    const dialogueElement = page.querySelector("#live-viewer-dialogue");

    if (!categoryElement || !titleElement || !dialogueElement) {
        console.error("[KC LIVE] Viewer elements not found.");
        return;
    }

    categoryElement.textContent = getCategoryLabel(parody.category);
    titleElement.textContent = getParodyTitle(parody);
    dialogueElement.innerHTML = "";

    parseScript(parody.script).forEach((line) => {
        const dialogueItem = document.createElement("div");
        dialogueItem.className = "live-dialogue-line";

        if (line.isNarration) {
            dialogueItem.classList.add("live-dialogue-narration");
        }

        const character = document.createElement("span");
        character.className = "live-dialogue-character";
        character.textContent = line.character;

        const dialogue = document.createElement("p");
        dialogue.className = "live-dialogue-text";

        line.dialogue.split(/(?<=[.!?])\s+/).forEach((sentence, index) => {
            if (index > 0) {
                dialogue.appendChild(document.createElement("br"));
            }

            dialogue.appendChild(document.createTextNode(sentence));
        });

        dialogueItem.append(character, dialogue);
        dialogueElement.appendChild(dialogueItem);
    });

    createViewerEditButton(page);
    updateViewerEditButton(page);

    showViewer(page);
}

/* ========================================
   EDITOR
======================================== */

function resetEditor(page) {
    const form = page.querySelector("#live-parody-form");

    if (form) form.reset();

    editingParodyId = null;
    updateEditorMode(page);
}

function openEditor(page) {
    resetEditor(page);
    currentParodyId = null;

    updateEditorMode(page);
    showEditor(page);
}

function openEditEditor(page, parodyId) {
    const parody = parodies.find(
        (item) => String(item.id) === String(parodyId),
    );

    if (!parody) {
        showToast(t("parodyNotFound"));
        return;
    }

    const titleInput = page.querySelector("#live-parody-title");
    const categoryInput = page.querySelector("#live-parody-category");
    const charactersInput = page.querySelector("#live-parody-characters");
    const descriptionInput = page.querySelector("#live-parody-description");
    const scriptInput = page.querySelector("#live-parody-script");

    if (!titleInput || !categoryInput || !charactersInput || !descriptionInput || !scriptInput) {
        console.error("[KC LIVE] Editor inputs not found.");
        return;
    }

    const localized = getLocalizedContent(parody);

    editingParodyId = parody.id;
    currentParodyId = parody.id;

    titleInput.value = localized.title;
    categoryInput.value = parody.category || "other";
    charactersInput.value = localized.characters;
    descriptionInput.value = localized.description;
    scriptInput.value = parody.script || "";

    updateEditorMode(page);
    showEditor(page);
}

function closeEditor(page) {
    const previousEditingId = editingParodyId;

    resetEditor(page);

    if (previousEditingId !== null) {
        openParody(page, previousEditingId);
        return;
    }

    showFeed(page);
}

/* ========================================
   CREATE / UPDATE PARODY
======================================== */

function handleParodySubmit(page, event) {
    event.preventDefault();

    const titleInput = page.querySelector("#live-parody-title");
    const categoryInput = page.querySelector("#live-parody-category");
    const charactersInput = page.querySelector("#live-parody-characters");
    const descriptionInput = page.querySelector("#live-parody-description");
    const scriptInput = page.querySelector("#live-parody-script");

    if (!titleInput || !categoryInput || !charactersInput || !descriptionInput || !scriptInput) {
        console.error("[KC LIVE] Editor inputs not found.");
        return;
    }

    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const characters = charactersInput.value.trim();
    const description = descriptionInput.value.trim();
    const script = scriptInput.value.trim();

    if (!title || !characters || !script) {
        showToast(t("completeLiveRequiredFields"));
        return;
    }

    /* UPDATE EXISTING PARODY */
    if (editingParodyId !== null) {
        const parodyIndex = parodies.findIndex(
            (item) => String(item.id) === String(editingParodyId),
        );

        if (parodyIndex === -1) {
            showToast(t("parodyNotFound"));
            return;
        }

        const previousParody = { ...parodies[parodyIndex] };

        if (isDefaultParody(previousParody)) {
            const migrated = migrateDefaultParody(previousParody);
            const language = getLanguage();

            parodies[parodyIndex] = {
                ...migrated,
                localizedContent: {
                    ...migrated.localizedContent,
                    [language]: {
                        title,
                        description,
                        characters,
                    },
                },
                category,
                script,
                customized: true,
            };
        } else {
            parodies[parodyIndex] = {
                ...previousParody,
                title,
                category,
                characters,
                description,
                script,
            };
        }

        if (!saveParodies()) {
            parodies[parodyIndex] = previousParody;
            return;
        }

        const updatedId = editingParodyId;

        resetEditor(page);
        renderParodies(page);

        showToast(
            isKoreanLanguage()
                ? "패러디가 수정되었습니다."
                : "Parody updated.",
        );

        openParody(page, updatedId);
        return;
    }

    /* CREATE NEW PARODY */
    const newParody = {
        id: Date.now(),
        title,
        category,
        characters,
        description,
        script,
    };

    parodies.unshift(newParody);

    if (!saveParodies()) {
        parodies.shift();
        return;
    }

    activeFilter = PARODY_CATEGORIES.ALL;

    updateFilterButtons(page);
    renderParodies(page);

    resetEditor(page);

    showToast(t("parodyPublished"));
    openParody(page, newParody.id);
}

/* ========================================
   FILTER BUTTONS
======================================== */

function updateFilterButtons(page) {
    page.querySelectorAll(".live-filter-button").forEach((button) => {
        const isActive = button.dataset.liveFilter === activeFilter;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
    });
}

/* ========================================
   EVENT BINDING
======================================== */

export function initLive() {
    const page = document.getElementById("page-live");

    if (!page) return;

    if (page.dataset.liveInitialized === "true") return;

    page.dataset.liveInitialized = "true";

    const createButton = page.querySelector("#live-create-button");
    const viewerBackButton = page.querySelector("#live-viewer-back");
    const editorCancelButton = page.querySelector("#live-editor-cancel");
    const parodyForm = page.querySelector("#live-parody-form");

    /* FILTER */
    page.querySelectorAll(".live-filter-button").forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.liveFilter;

            updateFilterButtons(page);
            renderParodies(page);
        });
    });

    /* CREATE */
    if (createButton) {
        createButton.addEventListener("click", () => {
            openEditor(page);
        });
    }

    /* VIEWER BACK */
    if (viewerBackButton) {
        viewerBackButton.addEventListener("click", () => {
            showFeed(page);
        });
    }

    /* EDITOR CANCEL */
    if (editorCancelButton) {
        editorCancelButton.addEventListener("click", () => {
            closeEditor(page);
        });
    }

    /* FORM SUBMIT */
    if (parodyForm) {
        parodyForm.addEventListener("submit", (event) => {
            handleParodySubmit(page, event);
        });
    }

    /* CARD / VIEWER ACTIONS */
    page.addEventListener("click", (event) => {
        const target = event.target;

        if (!(target instanceof Element)) return;

        const deleteButton = target.closest("[data-delete-parody]");

        if (deleteButton && page.contains(deleteButton)) {
            deleteParody(page, deleteButton.dataset.deleteParody);
            return;
        }

        const editButton = target.closest("#live-viewer-edit");

        if (editButton && page.contains(editButton)) {
            if (currentParodyId !== null) {
                openEditEditor(page, currentParodyId);
            }

            return;
        }

        const openButton = target.closest("[data-live-parody]");

        if (!openButton || !page.contains(openButton)) return;

        openParody(page, openButton.dataset.liveParody);
    });

    /* LANGUAGE CHANGE */
    window.addEventListener("kc:language-change", () => {
        renderParodies(page);
        updateFilterButtons(page);
        updateViewerEditButton(page);

        if (editingParodyId !== null) {
            // 편집 중인 입력 내용은 언어 전환만으로 덮어쓰지 않는다.
            updateEditorMode(page);
            return;
        }

        if (currentParodyId !== null) {
            const editor = page.querySelector("#live-parody-editor");

            if (!editor || editor.classList.contains("hidden")) {
                openParody(page, currentParodyId);
            }
        }
    });

    /* INITIAL RENDER */
    updateFilterButtons(page);
    renderParodies(page);
    showFeed(page);

    console.log("[KC LIVE] Parody archive initialized.");
}
```
