/* ========================================
   KC KOREAN CARD DATABASE
   MULTI-LANGUAGE CARD TEXT SYSTEM
======================================== */

const KC_KOREAN_CARD_DATABASE = (() => {
    const koreanCards = new Map();
    const cardNamesById = new Map();
    const cardTextsByEnglishName = new Map();
    const cardIdsByEnglishName = new Map();

    let loaded = false;
    let loadingPromise = null;

    /* ========================================
       NAME NORMALIZATION
    ======================================== */

    function normalizeName(name) {
        return String(name || "")
            .normalize("NFKC")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ");
    }

    /* ========================================
       REGISTER CARD
    ======================================== */

    function registerCard(card) {
        if (!card?.card_id || !card?.lang) return;

        const id = String(card.card_id);
        const lang = String(card.lang).toLowerCase();

        if (!cardNamesById.has(id)) {
            cardNamesById.set(id, {});
        }

        cardNamesById.get(id)[lang] = {
            name: card.name || "",
            effect: card.effect || "",
            pendulumEffect: card.pendulum_effect || "",
            attribute: card.attribute_text || "",
            monsterType: card.monster_type_text || "",
        };
    }

    /* ========================================
       BUILD KOREAN NAME MAP
    ======================================== */

    function buildDatabase() {
        koreanCards.clear();
        cardTextsByEnglishName.clear();
        cardIdsByEnglishName.clear();

        for (const [cardId, card] of cardNamesById.entries()) {
            const englishName = card.en?.name;
            const koreanName = card.ko?.name;

            if (!englishName) continue;

            const normalizedEnglish = normalizeName(englishName);

            cardIdsByEnglishName.set(normalizedEnglish, cardId);

            cardTextsByEnglishName.set(normalizedEnglish, card);

            const updatedFromIndex = englishName.indexOf(" (Updated from:");

            if (updatedFromIndex !== -1) {
                const originalEnglishName = normalizeName(englishName.slice(0, updatedFromIndex));

                cardIdsByEnglishName.set(originalEnglishName, cardId);
            }

            if (!koreanName) continue;

            koreanCards.set(normalizedEnglish, koreanName);
        }

        console.info(`[KC KOREAN DATABASE] ${koreanCards.size} cards loaded.`);

        console.info(
            `[KC CARD TEXT DATABASE] ${cardTextsByEnglishName.size} multilingual records indexed.`,
        );
    }

    /* ========================================
       SEARCH ENGLISH NAMES BY KOREAN
    ======================================== */

    function searchEnglishNamesByKorean(query) {
        const keyword = String(query || "")
            .normalize("NFKC")
            .toLowerCase()
            .replace(/\s+/g, "");

        if (!keyword) return [];

        const matches = [];

        for (const [englishName, koreanName] of koreanCards) {
            const normalizedKorean = normalizeName(koreanName).replace(/\s+/g, "");

            if (normalizedKorean.includes(keyword)) {
                matches.push(englishName);
            }
        }

        return matches;
    }

    /* ========================================
       LOAD JSON
    ======================================== */

    async function load() {
        if (loaded) return;
        if (loadingPromise) return loadingPromise;

        loadingPromise = (async () => {
            try {
                const response = await fetch(new URL("./card_texts.json", import.meta.url));

                if (!response.ok) {
                    throw new Error(`JSON LOAD FAILED: ${response.status}`);
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("INVALID JSON FORMAT");
                }

                cardNamesById.clear();

                data.forEach(registerCard);

                buildDatabase();

                loaded = true;

                console.info(`[KC CARD TEXT DATABASE] ${cardNamesById.size} card IDs registered.`);
            } catch (error) {
                console.error("[KC KOREAN DATABASE] LOAD ERROR:", error);

                loadingPromise = null;
                throw error;
            }
        })();

        return loadingPromise;
    }

    /* ========================================
       GET KOREAN NAME
    ======================================== */

    function getKoreanNameByEnglish(englishName) {
        return koreanCards.get(normalizeName(englishName)) || null;
    }

    function getKoreanNameById(cardId) {
        return cardNamesById.get(String(cardId))?.ko?.name || null;
    }

    /* ========================================
   GET CARD ID BY ENGLISH NAME
======================================== */

    function getCardIdByEnglishName(englishName) {
        if (!englishName) return null;

        return cardIdsByEnglishName.get(normalizeName(englishName)) || null;
    }

    /* ========================================
   GET CARD TEXT BY ENGLISH NAME
======================================== */

    function getCardTextByEnglishName(englishName, lang = "en") {
        if (!englishName) return null;

        const normalizedEnglish = normalizeName(englishName);

        const card = cardTextsByEnglishName.get(normalizedEnglish);

        if (!card) return null;

        const language = String(lang || "en").toLowerCase();
        const data = card[language];

        if (!data) return null;

        return {
            id: null,
            language,
            name: data.name,
            description: data.effect,
            pendulumEffect: data.pendulumEffect,
            attribute: data.attribute,
            monsterType: data.monsterType,
        };
    }

    /* ========================================
       GET CARD TEXT BY ID
    ======================================== */

    function getCardTextById(cardId, lang = "en") {
        const card = cardNamesById.get(String(cardId));

        if (!card) return null;

        const language = String(lang || "en").toLowerCase();
        const data = card[language];

        if (!data) return null;

        return {
            id: String(cardId),
            language,
            name: data.name,
            description: data.effect,
            pendulumEffect: data.pendulumEffect,
            attribute: data.attribute,
            monsterType: data.monsterType,
        };
    }

    /* ========================================
       GET KOREAN CARD TEXT
    ======================================== */

    function getKoreanCardTextById(cardId) {
        return getCardTextById(cardId, "ko");
    }

    /* ========================================
       GET ENGLISH CARD TEXT
    ======================================== */

    function getEnglishCardTextById(cardId) {
        return getCardTextById(cardId, "en");
    }

    /* ========================================
       CHECK CARD
    ======================================== */

    function hasCard(englishName) {
        return koreanCards.has(normalizeName(englishName));
    }

    /* ========================================
       PUBLIC API
    ======================================== */

    return {
        load,

        getKoreanNameByEnglish,
        getCardIdByEnglishName,
        getKoreanNameById,

        getCardTextByEnglishName,
        getCardTextById,
        getKoreanCardTextById,
        getEnglishCardTextById,

        searchEnglishNamesByKorean,
        hasCard,

        size: () => koreanCards.size,
        isLoaded: () => loaded,
    };
})();

export default KC_KOREAN_CARD_DATABASE;
