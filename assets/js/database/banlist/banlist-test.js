import KC_BANLIST_VALIDATOR from "./banlist-validator.js";
import KC_MASTER_BANLIST from "./master.js";
import KC_KOREAN_CARD_DATABASE from "../card-korean-database.js";
import KC_CARD_DATABASE from "../card-database.js";
import KC_DUEL_LINKS_BANLIST from "./duel-links.js";

/* ========================================
   MASTER DUEL TEST CASES
======================================== */

const testCases = [
    {
        name: "준제한 카드 2장",
        deck: {
            main: [
                {
                    id: "94145021",
                    englishName: "Droll & Lock Bird",
                    quantity: 2,
                },
            ],
            extra: [],
        },
    },
];

/* ========================================
   DUEL LINKS TEMPORARY TEST BANLIST
======================================== */

const testDuelLinksBanlist = {
    format: "duel-links",

    metadata: {
        name: "Duel Links Test Banlist",
        complete: true,
    },

    forbidden: ["Imitation"],
    limited: [],
    semiLimited: [],

    limitedGroups: [
        {
            limit: 2,
            cards: ["Cyber-Stein", "Droll & Lock Bird"],
        },
    ],
};

/* ========================================
   SHARED HELPERS
======================================== */

async function createTestCard(name, quantity = 1) {
    const id = await KC_CARD_DATABASE.getCardIdByEnglishName(name);

    if (!id) {
        throw new Error(`[KC TEST] Card ID not found: ${name}`);
    }

    return {
        id: String(id),
        englishName: name,
        quantity,
    };
}

async function createDuelLinksTestDeck(cards) {
    const main = [];

    for (const card of cards) {
        main.push(await createTestCard(card.name, card.quantity ?? 1));
    }

    return {
        main,
        extra: [],
    };
}

function printTestSummary(title, results) {
    console.log(title);
    console.table(results);

    const passedCount = results.filter((item) => item.result === "SUCCESS").length;

    const failedCount = results.length - passedCount;

    console.log(`[KC TEST] PASSED: ${passedCount}/${results.length}`);

    console.log(`[KC TEST] FAILED: ${failedCount}/${results.length}`);
}

/* ========================================
   MASTER DUEL TEST
======================================== */

async function runBanlistTests() {
    console.log("[KC MASTER DUEL] TEST START");

    await KC_KOREAN_CARD_DATABASE.load?.();

    const testBanlist = {
        ...KC_MASTER_BANLIST,
        metadata: {
            ...KC_MASTER_BANLIST.metadata,
            complete: true,
        },
    };

    const results = [];

    for (const test of testCases) {
        const result = await KC_BANLIST_VALIDATOR.validateDeck(test.deck, "master", testBanlist);

        console.log(`[KC MASTER DUEL] ${test.name}`, result);

        results.push({
            test: test.name,
            expected: "VALID",
            actual: result.valid ? "VALID" : "INVALID",
            result: result.valid ? "SUCCESS" : "FAILED",
        });
    }

    printTestSummary("[KC MASTER DUEL] TEST SUMMARY", results);
}

/* ========================================
   DUEL LINKS ID RESOLUTION
======================================== */

async function resolveDuelLinksBanlist() {
    console.log("[KC DUEL LINKS] ID RESOLUTION START");

    await KC_KOREAN_CARD_DATABASE.load?.();

    const resolution = await KC_BANLIST_VALIDATOR.resolveBanlistIds(KC_DUEL_LINKS_BANLIST);

    console.log("[KC DUEL LINKS] ID RESOLUTION", resolution);

    console.log("[KC DUEL LINKS] UNRESOLVED CARDS");

    console.log("[KC DUEL LINKS] UNRESOLVED COUNT:", resolution.unresolved?.length ?? 0);

    console.log("[KC DUEL LINKS] UNRESOLVED NAME LIST:", resolution.unresolved ?? []);

    console.log("[KC DUEL LINKS] DUPLICATE IDS");

    console.table(resolution.duplicates ?? []);

    return resolution;
}

/* ========================================
   DUEL LINKS BASIC GROUP TESTS
======================================== */

async function runDuelLinksGroupTests() {
    console.log("[KC DUEL LINKS] LIMITED GROUP TEST START");

    const testBanlist = {
        ...testDuelLinksBanlist,
    };

    const testCases = [
        {
            name: "Limited 2 - 카드 2장",
            cards: [
                {
                    name: "Cyber-Stein",
                    quantity: 1,
                },
                {
                    name: "Droll & Lock Bird",
                    quantity: 1,
                },
            ],
            expected: true,
        },
        {
            name: "Limited 2 - 카드 3장",
            cards: [
                {
                    name: "Cyber-Stein",
                    quantity: 2,
                },
                {
                    name: "Droll & Lock Bird",
                    quantity: 1,
                },
            ],
            expected: false,
        },
    ];

    const results = [];

    for (const test of testCases) {
        const deck = await createDuelLinksTestDeck(test.cards);

        const result = await KC_BANLIST_VALIDATOR.validateDeck(deck, "duel-links", testBanlist);

        console.log(`[KC DUEL LINKS] ${test.name}`, result);

        results.push({
            test: test.name,
            expected: test.expected ? "VALID" : "INVALID",
            actual: result.valid ? "VALID" : "INVALID",
            result: result.valid === test.expected ? "SUCCESS" : "FAILED",
        });
    }

    printTestSummary("[KC DUEL LINKS] BASIC GROUP TEST SUMMARY", results);
}

/* ========================================
   DUEL LINKS REAL LIMITED 1 / 2 / 3 TESTS
======================================== */

async function runDuelLinksRealGroupTests() {
    console.log("[KC DUEL LINKS] REAL LIMITED GROUP TEST START");

    const testBanlist = {
        ...KC_DUEL_LINKS_BANLIST,

        metadata: {
            ...KC_DUEL_LINKS_BANLIST.metadata,
            complete: true,
        },
    };

    const testCases = [
        {
            name: "Limited 1 - 카드 1장",
            cards: [
                {
                    name: "Abyss Dweller",
                    quantity: 1,
                },
            ],
            expected: true,
        },
        {
            name: "Limited 1 - 카드 2장",
            cards: [
                {
                    name: "Abyss Dweller",
                    quantity: 1,
                },
                {
                    name: "Ancient Fairy Dragon",
                    quantity: 1,
                },
            ],
            expected: false,
        },
        {
            name: "Limited 2 - 카드 2장",
            cards: [
                {
                    name: "Concentrating Current",
                    quantity: 1,
                },
                {
                    name: "Hey, Trunade!",
                    quantity: 1,
                },
            ],
            expected: true,
        },
        {
            name: "Limited 2 - 카드 3장",
            cards: [
                {
                    name: "Concentrating Current",
                    quantity: 1,
                },
                {
                    name: "Hey, Trunade!",
                    quantity: 1,
                },
                {
                    name: "Megaroid City",
                    quantity: 1,
                },
            ],
            expected: false,
        },
        {
            name: "Limited 3 - 카드 3장",
            cards: [
                {
                    name: "Advance Draw",
                    quantity: 1,
                },
                {
                    name: "Cards from the Sky",
                    quantity: 1,
                },
                {
                    name: "Cards of Consonance",
                    quantity: 1,
                },
            ],
            expected: true,
        },
        {
            name: "Limited 3 - 카드 4장",
            cards: [
                {
                    name: "Advance Draw",
                    quantity: 1,
                },
                {
                    name: "Cards from the Sky",
                    quantity: 1,
                },
                {
                    name: "Cards of Consonance",
                    quantity: 1,
                },
                {
                    name: "Enemy Controller",
                    quantity: 1,
                },
            ],
            expected: false,
        },
    ];

    const results = [];

    for (const test of testCases) {
        const deck = await createDuelLinksTestDeck(test.cards);

        const result = await KC_BANLIST_VALIDATOR.validateDeck(deck, "duel-links", testBanlist);

        console.log(`[KC DUEL LINKS] ${test.name}`, result);

        results.push({
            test: test.name,
            expected: test.expected ? "VALID" : "INVALID",
            actual: result.valid ? "VALID" : "INVALID",
            result: result.valid === test.expected ? "SUCCESS" : "FAILED",
        });
    }

    printTestSummary("[KC DUEL LINKS] REAL LIMITED GROUP TEST SUMMARY", results);
}

/* ========================================
   DUEL LINKS MAIN + EXTRA DECK TESTS
======================================== */

async function runDuelLinksMainExtraTests() {
    console.log("[KC DUEL LINKS] MAIN + EXTRA TEST START");

    const testBanlist = {
        ...KC_DUEL_LINKS_BANLIST,

        metadata: {
            ...KC_DUEL_LINKS_BANLIST.metadata,
            complete: true,
        },
    };

    const testCases = [
        {
            name: "Limited 2 - Main 1장 + Extra 1장",
            main: ["Concentrating Current"],
            extra: ["Hey, Trunade!"],
            expected: true,
        },
        {
            name: "Limited 2 - Main 2장 + Extra 1장",
            main: ["Concentrating Current", "Hey, Trunade!"],
            extra: ["Megaroid City"],
            expected: false,
        },
        {
            name: "Limited 1 - Main 1장 + Extra 1장",
            main: ["Ancient Fairy Dragon"],
            extra: ["Abyss Dweller"],
            expected: false,
        },
    ];

    const results = [];

    for (const test of testCases) {
        const main = [];
        const extra = [];

        for (const name of test.main) {
            main.push(await createTestCard(name));
        }

        for (const name of test.extra) {
            extra.push(await createTestCard(name));
        }

        const deck = {
            main,
            extra,
        };

        const result = await KC_BANLIST_VALIDATOR.validateDeck(deck, "duel-links", testBanlist);

        console.log(`[KC DUEL LINKS] ${test.name}`, result);

        results.push({
            test: test.name,
            expected: test.expected ? "VALID" : "INVALID",
            actual: result.valid ? "VALID" : "INVALID",
            result: result.valid === test.expected ? "SUCCESS" : "FAILED",
        });
    }

    printTestSummary("[KC DUEL LINKS] MAIN + EXTRA TEST SUMMARY", results);
}

/* ========================================
   DUEL LINKS FORBIDDEN CARD TEST
======================================== */

async function runDuelLinksForbiddenTest() {
    console.log("[KC DUEL LINKS] FORBIDDEN TEST START");

    const testBanlist = {
        ...KC_DUEL_LINKS_BANLIST,

        metadata: {
            ...KC_DUEL_LINKS_BANLIST.metadata,
            complete: true,
        },
    };

    const deck = {
        main: [
            {
                id: "DL-EXCLUSIVE-IMITATION",
                englishName: "Imitation",
                quantity: 1,
            },
        ],
        extra: [],
    };

    const result = await KC_BANLIST_VALIDATOR.validateDeck(deck, "duel-links", testBanlist);

    console.log("[KC DUEL LINKS] IMITATION FORBIDDEN RESULT", result);

    console.log("[KC DUEL LINKS] IMITATION EXPECTED: INVALID");

    console.log("[KC DUEL LINKS] IMITATION ACTUAL:", result.valid ? "VALID" : "INVALID");
}

/* ========================================
   RUN ALL TESTS
======================================== */

await runBanlistTests();

await runDuelLinksGroupTests();

await resolveDuelLinksBanlist();

await runDuelLinksRealGroupTests();

await runDuelLinksMainExtraTests();

await runDuelLinksForbiddenTest();
