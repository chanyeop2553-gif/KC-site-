/* ========================================
   KC BANLIST VALIDATOR
   DECK LEGALITY CHECK SYSTEM
   DUEL LINKS + TCG
======================================== */

import KC_CARD_DATABASE from "../card-database.js";

/* ========================================
   FORMAT CONFIGURATION
======================================== */

const SUPPORTED_FORMATS = ["master", "duel-links", "ocg", "tcg"];

/* ========================================
   NAME NORMALIZATION
======================================== */

function normalizeCardName(name) {
    return String(name || "")
        .normalize("NFKC")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

/* ========================================
   RESOLVE BANLIST CARD IDS
======================================== */

async function resolveBanlistIds(banlist) {
    const unresolved = [];

    const format = banlist.format;

    // Card name aliases
    const CARD_NAME_ALIASES = {
        "MAXX C": 'Maxx "C"',
    };

    async function resolveCardId(name) {
        // Try original name first
        let id = await KC_CARD_DATABASE.getCardIdByEnglishName(name);

        // Try alias if original name fails
        if (!id && CARD_NAME_ALIASES[name]) {
            id = await KC_CARD_DATABASE.getCardIdByEnglishName(CARD_NAME_ALIASES[name]);
        }

        return id;
    }

    async function resolveList(names = []) {
        const results = await Promise.all(
            names.map(async (name) => {
                const id = await resolveCardId(name);

                if (!id) {
                    unresolved.push(name);
                    return null;
                }

                const resolvedId = String(id);

                // Duel Links exclusive IDs
                // are not valid in other formats.
                if (resolvedId.startsWith("DL-EXCLUSIVE-") && format !== "duel-links") {
                    unresolved.push(name);
                    return null;
                }

                return resolvedId;
            }),
        );

        return results.filter(Boolean);
    }

    const forbidden = await resolveList(banlist.forbidden || []);
    const limited = await resolveList(banlist.limited || []);
    const semiLimited = await resolveList(banlist.semiLimited || []);

    // DUEL LINKS LIMIT GROUPS
    const limitedGroups =
        format === "duel-links"
            ? await Promise.all(
                  (banlist.limitedGroups || []).map(async (group) => ({
                      limit: group.limit,
                      cards: await resolveList(group.cards || []),
                  })),
              )
            : [];

    const groupIds = limitedGroups.flatMap((group) => group.cards);

    const regularIds = [...forbidden, ...limited, ...semiLimited];

    const allIds = [...regularIds, ...groupIds];

    const duplicates = allIds.filter((id, index) => allIds.indexOf(id) !== index);

    return {
        forbidden,
        limited,
        semiLimited,
        limitedGroups,
        unresolved: [...new Set(unresolved)],
        duplicates: [...new Set(duplicates)],
    };
}

/* ========================================
   DUEL LINKS BANLIST ID AUDIT
======================================== */

async function auditDuelLinksBanlist(banlist) {
    if (banlist?.format !== "duel-links") {
        throw new Error("DUEL LINKS BANLIST REQUIRED");
    }

    const lists = [
        {
            status: "FORBIDDEN",
            cards: banlist.forbidden || [],
        },
        {
            status: "LIMITED 1",
            cards: banlist.limitedGroups?.find((group) => group.limit === 1)?.cards || [],
        },
        {
            status: "LIMITED 2",
            cards: banlist.limitedGroups?.find((group) => group.limit === 2)?.cards || [],
        },
        {
            status: "LIMITED 3",
            cards: banlist.limitedGroups?.find((group) => group.limit === 3)?.cards || [],
        },
    ];

    const report = [];

    for (const list of lists) {
        const results = await Promise.all(
            list.cards.map(async (name) => {
                const card = await KC_CARD_DATABASE.getCardByEnglishName(name);

                const id =
                    card?.id ??
                    card?.internalId ??
                    (await KC_CARD_DATABASE.getCardIdByEnglishName(name));

                const resolvedId = id != null ? String(id) : null;

                const matchedName = card?.englishName || card?.name || null;

                const isExclusive = resolvedId?.startsWith("DL-EXCLUSIVE-") || false;

                const normalizeAuditName = (value) =>
                    normalizeCardName(value).replace(/\s*\(duel links\)\s*$/i, "");

                const exactMatch =
                    matchedName !== null &&
                    normalizeAuditName(name) === normalizeAuditName(matchedName);
                return {
                    name,
                    status: list.status,
                    id: resolvedId,
                    matchedName,
                    source: isExclusive
                        ? "DUEL LINKS EXCLUSIVE"
                        : card
                          ? "GENERAL DATABASE"
                          : "UNRESOLVED",
                    exactMatch,
                    verified: Boolean(resolvedId && exactMatch),
                };
            }),
        );

        report.push(...results);
    }

    // Detect multiple banlist names resolving
    // to the same card ID.
    const idCounts = new Map();

    for (const item of report) {
        if (!item.id) {
            continue;
        }

        idCounts.set(item.id, (idCounts.get(item.id) || 0) + 1);
    }

    const duplicateIds = [...idCounts.entries()].filter(([, count]) => count > 1).map(([id]) => id);

    console.group("[KC DUEL LINKS] BANLIST ID AUDIT");

    console.table(report);

    console.log("[KC DUEL LINKS] TOTAL:", report.length);

    console.log("[KC DUEL LINKS] VERIFIED:", report.filter((item) => item.verified).length);

    console.log("[KC DUEL LINKS] UNRESOLVED:", report.filter((item) => !item.id).length);

    console.log(
        "[KC DUEL LINKS] NAME MISMATCH:",
        report.filter((item) => item.id && !item.exactMatch),
    );

    console.log("[KC DUEL LINKS] DUPLICATE IDS:", duplicateIds);

    console.groupEnd();

    return {
        total: report.length,
        verified: report.filter((item) => item.verified).length,
        unresolved: report.filter((item) => !item.id),
        mismatched: report.filter((item) => item.id && !item.exactMatch),
        duplicateIds,
        report,
    };
}

/* ========================================
   BANLIST STATUS BY CARD NAME
======================================== */

function getBanlistStatus(cardNames, banlist) {
    const names = (Array.isArray(cardNames) ? cardNames : [cardNames])
        .map(normalizeCardName)
        .filter(Boolean);

    const matches = (list = []) => list.some((item) => names.includes(normalizeCardName(item)));

    if (matches(banlist.forbidden)) {
        return {
            status: "forbidden",
            allowed: 0,
        };
    }

    if (matches(banlist.limited)) {
        return {
            status: "limited",
            allowed: 1,
        };
    }

    if (matches(banlist.semiLimited)) {
        return {
            status: "semi-limited",
            allowed: 2,
        };
    }

    return {
        status: "unlimited",
        allowed: 3,
    };
}

/* ========================================
   BANLIST STATUS BY CARD ID
======================================== */

function getBanlistStatusById(cardId, banlistIds) {
    const id = String(cardId);

    if (banlistIds.forbidden.includes(id)) {
        return {
            status: "forbidden",
            allowed: 0,
        };
    }

    if (banlistIds.limited.includes(id)) {
        return {
            status: "limited",
            allowed: 1,
        };
    }

    if (banlistIds.semiLimited.includes(id)) {
        return {
            status: "semi-limited",
            allowed: 2,
        };
    }

    return {
        status: "unlimited",
        allowed: 3,
    };
}

/* ========================================
   COLLECT DECK CARDS
======================================== */

function collectDeckCards(deck) {
    const cards = new Map();
    const errors = [];

    const zones = [
        ["main", deck?.main],
        ["extra", deck?.extra],
    ];

    for (const [zone, list] of zones) {
        if (!Array.isArray(list)) {
            errors.push({
                type: "invalid-deck",
                message: `INVALID ${zone.toUpperCase()} DECK DATA`,
            });

            continue;
        }

        for (const card of list) {
            const cardName = card?.englishName || card?.koreanName || card?.name;

            const aliases = [card?.englishName, card?.koreanName, card?.name].filter(Boolean);

            const cardId =
                card?.id != null && String(card.id).trim() !== "" ? String(card.id) : null;

            const quantity = Number(card?.quantity);

            if (!cardId && !cardName) {
                errors.push({
                    type: "unknown-card",
                    message: "CARD IDENTITY COULD NOT BE VERIFIED",
                });

                continue;
            }

            if (!Number.isInteger(quantity) || quantity < 1) {
                errors.push({
                    type: "invalid-quantity",
                    cardName,
                    message: `INVALID CARD QUANTITY: ${cardName}`,
                });

                continue;
            }

            // STRICT CARD IDENTITY MATCHING
            const entry = [...cards.values()].find((existing) => {
                // Both cards have IDs:
                // Only identical IDs can be merged.
                if (cardId && existing.id) {
                    return cardId === existing.id;
                }

                // If either card has an ID,
                // never merge using names alone.
                if (cardId || existing.id) {
                    return false;
                }

                // Name matching is allowed only
                // when both cards have no ID.
                return aliases.some((name) =>
                    [...existing.aliases].some(
                        (alias) => normalizeCardName(alias) === normalizeCardName(name),
                    ),
                );
            });

            let target = entry;

            if (!target) {
                target = {
                    id: cardId,
                    name: cardName,
                    aliases: new Set(),
                    quantity: 0,
                    zones: [],
                };

                // Unique internal key.
                cards.set(`card-${cards.size}`, target);
            }

            aliases.forEach((name) => {
                target.aliases.add(name);
            });

            target.quantity += quantity;

            if (!target.zones.includes(zone)) {
                target.zones.push(zone);
            }
        }
    }

    return {
        cards,
        errors,
    };
}

/* ========================================
   VALIDATE DECK
======================================== */

async function validateDeck(deck, format, banlist) {
    if (format === "custom") {
        return {
            valid: true,
            skipped: true,
            violations: [],
            errors: [],
        };
    }

    if (!SUPPORTED_FORMATS.includes(format)) {
        return {
            valid: false,
            skipped: false,
            violations: [],
            errors: [
                {
                    type: "unsupported-format",
                    message: "UNSUPPORTED DUEL FORMAT",
                },
            ],
        };
    }

    if (
        !banlist ||
        banlist.format !== format ||
        !banlist.metadata?.complete ||
        !Array.isArray(banlist.forbidden) ||
        !Array.isArray(banlist.limited) ||
        !Array.isArray(banlist.semiLimited) ||
        (format === "duel-links" && !Array.isArray(banlist.limitedGroups))
    ) {
        return {
            valid: false,
            skipped: false,
            violations: [],
            errors: [
                {
                    type: "missing-banlist",
                    message: "BANLIST DATA IS NOT AVAILABLE",
                },
            ],
        };
    }

    const { cards, errors } = collectDeckCards(deck);

    const violations = [];

    // DUEL LINKS LIMIT GROUP STRUCTURE

    if (format === "duel-links") {
        const invalidGroups = banlist.limitedGroups.filter(
            (group) =>
                !group ||
                !Number.isInteger(group.limit) ||
                group.limit < 1 ||
                group.limit > 3 ||
                !Array.isArray(group.cards) ||
                group.cards.length === 0,
        );

        const limitCounts = banlist.limitedGroups.map((group) => group.limit);

        const duplicateLimits = limitCounts.filter(
            (limit, index) => limitCounts.indexOf(limit) !== index,
        );

        if (invalidGroups.length > 0 || duplicateLimits.length > 0) {
            return {
                valid: false,
                skipped: false,
                violations: [],
                errors: [
                    {
                        type: "invalid-limit-groups",
                        groups: [...new Set(duplicateLimits)],
                        message: "INVALID DUEL LINKS LIMIT GROUP DATA",
                    },
                ],
            };
        }

        const allGroupCards = banlist.limitedGroups.flatMap((group) => group.cards);

        const duplicateGroupCards = allGroupCards.filter(
            (card, index) => allGroupCards.indexOf(card) !== index,
        );

        if (duplicateGroupCards.length > 0) {
            return {
                valid: false,
                skipped: false,
                violations: [],
                errors: [
                    {
                        type: "duplicate-limit-group-cards",
                        cards: [...new Set(duplicateGroupCards)],
                        message: "DUPLICATE CARDS FOUND IN LIMIT GROUPS",
                    },
                ],
            };
        }
    }

    // RESOLVE BANLIST IDS

    const banlistIds = await resolveBanlistIds(banlist);

    if (banlistIds.unresolved.length > 0) {
        errors.push({
            type: "unresolved-banlist-cards",
            cards: banlistIds.unresolved,
            message: "BANLIST CARD IDs COULD NOT BE RESOLVED",
        });

        return {
            valid: false,
            skipped: false,
            violations: [],
            errors,
        };
    }

    if (banlistIds.duplicates.length > 0) {
        errors.push({
            type: "duplicate-banlist-cards",
            cards: banlistIds.duplicates,
            message: "DUPLICATE CARDS FOUND IN BANLIST",
        });

        return {
            valid: false,
            skipped: false,
            violations: [],
            errors,
        };
    }

    const groupedCardIds = new Set(banlistIds.limitedGroups.flatMap((group) => group.cards));

    // REGULAR BANLIST VALIDATION

    for (const card of cards.values()) {
        if (!card.id) {
            errors.push({
                type: "unknown-card-id",
                cardName: card.name,
                message: `CARD ID COULD NOT BE VERIFIED: ${card.name}`,
            });

            continue;
        }

        // Limited group cards are checked separately.
        if (groupedCardIds.has(card.id)) {
            continue;
        }

        const rule = getBanlistStatusById(card.id, banlistIds);

        if (card.quantity > rule.allowed) {
            violations.push({
                cardName: card.name,
                status: rule.status,
                allowed: rule.allowed,
                actual: card.quantity,
                zones: card.zones,
            });
        }
    }

    // DUEL LINKS LIMIT GROUP VALIDATION
    // Main + Extra Deck quantities are combined.

    for (const group of banlistIds.limitedGroups) {
        const groupCards = [...cards.values()].filter(
            (card) => card.id && group.cards.includes(card.id),
        );

        const actual = groupCards.reduce((total, card) => total + card.quantity, 0);

        if (actual > group.limit) {
            violations.push({
                type: "limit-group",
                status: `limited-${group.limit}`,
                allowed: group.limit,
                actual,
                cards: groupCards.map((card) => ({
                    cardName: card.name,
                    quantity: card.quantity,
                    zones: card.zones,
                })),
            });
        }
    }

    return {
        valid: errors.length === 0 && violations.length === 0,
        skipped: false,
        violations,
        errors,
    };
}

/* ========================================
   PUBLIC API
======================================== */

const KC_BANLIST_VALIDATOR = {
    validateDeck,
    collectDeckCards,
    getBanlistStatus,
    getBanlistStatusById,
    resolveBanlistIds,
    auditDuelLinksBanlist,
    normalizeCardName,
};

export default KC_BANLIST_VALIDATOR;

export {
    validateDeck,
    collectDeckCards,
    getBanlistStatus,
    getBanlistStatusById,
    resolveBanlistIds,
    auditDuelLinksBanlist,
    normalizeCardName,
};
