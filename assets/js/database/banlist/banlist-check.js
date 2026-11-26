import KC_KOREAN_CARD_DATABASE from "../card-korean-database.js";

import KC_MASTER_BANLIST from "./master.js";

async function testBanlistCardIds() {
    await KC_KOREAN_CARD_DATABASE.load();

    const categories = {
        forbidden: KC_MASTER_BANLIST.forbidden,
        limited: KC_MASTER_BANLIST.limited,
        semiLimited: KC_MASTER_BANLIST.semiLimited,
    };

    const idEntries = new Map();

    for (const [category, cards] of Object.entries(categories)) {
        for (const name of cards) {
            const id = KC_KOREAN_CARD_DATABASE.getCardIdByEnglishName(name);

            if (!id) continue;

            const key = String(id);

            if (!idEntries.has(key)) {
                idEntries.set(key, []);
            }

            idEntries.get(key).push({
                category,
                name,
            });
        }
    }

    const duplicates = [...idEntries.entries()]
        .filter(([, entries]) => entries.length > 1)
        .map(([id, entries]) => ({
            id,
            cards: entries,
        }));

    console.log("===== KC BANLIST DUPLICATE ID CHECK =====");
    console.log("Unique IDs:", idEntries.size);
    console.log("Duplicate IDs:", duplicates.length);
    console.table(
        duplicates.map(({ id, cards }) => ({
            id,
            names: cards.map((card) => card.name).join(" / "),
            categories: cards.map((card) => card.category).join(" / "),
        })),
    );
}

async function testBanlistDuplicates() {
    const categories = {
        forbidden: KC_MASTER_BANLIST.forbidden,
        limited: KC_MASTER_BANLIST.limited,
        semiLimited: KC_MASTER_BANLIST.semiLimited,
    };

    for (const [category, cards] of Object.entries(categories)) {
        const duplicates = cards.filter((name, index) => cards.indexOf(name) !== index);

        console.log(`[${category.toUpperCase()}] Duplicates:`, duplicates.length);

        console.table(duplicates);
    }
}

testBanlistDuplicates();

function testBanlistDataIntegrity() {
    const categories = {
        forbidden: KC_MASTER_BANLIST.forbidden,
        limited: KC_MASTER_BANLIST.limited,
        semiLimited: KC_MASTER_BANLIST.semiLimited,
    };

    const invalidEntries = [];

    for (const [category, cards] of Object.entries(categories)) {
        cards.forEach((name, index) => {
            if (typeof name !== "string" || !name.trim()) {
                invalidEntries.push({
                    category,
                    index,
                    value: name,
                });
            }
        });
    }

    console.log("===== BANLIST DATA INTEGRITY =====");
    console.log("Invalid Entries:", invalidEntries.length);
    console.table(invalidEntries);
}

testBanlistDataIntegrity();
