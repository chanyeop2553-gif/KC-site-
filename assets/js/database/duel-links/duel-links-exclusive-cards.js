/* ========================================
   DUEL LINKS EXCLUSIVE CARD DATABASE
======================================== */

const KC_DUEL_LINKS_EXCLUSIVE_CARDS = [
    /* ========================================
       IMITATION
    ======================================== */

    {
        internalId: "DL-EXCLUSIVE-IMITATION",

        englishName: "Imitation",
        koreanName: "모방-이미테이션",

        name: "Imitation",

        type: "Spell Card",

        description:
            'Target 1 Token in your Monster Zone; destroy it, and if you do, Special Summon 1 "Mask Token" (Spellcaster/DARK/Level 1/ATK ?/DEF ?) with the same ATK/DEF to your opponent\'s field, then inflict damage to your opponent equal to half the ATK of that Token.',

        attribute: "",
        level: null,

        atk: null,
        def: null,

        image: null,
        imageSmall: null,
        imageCropped: null,
    },

    /* ========================================
       UNSINKABLE TITANICA
    ======================================== */

    {
        internalId: "DL-EXCLUSIVE-UNSINKABLE-TITANICA",

        englishName: "Unsinkable Titanica",
        koreanName: null,

        name: "Unsinkable Titanica",

        type: "Effect Monster",

        description:
            "You can Special Summon this card (from your hand) by Tributing 2 Tokens. Once per turn, you can target 1 monster with 0 DEF on the field; destroy it, and if you do, inflict damage to your opponent equal to quarter the destroyed monster's ATK on the field.",

        attribute: "WATER",
        level: 10,

        atk: 2800,
        def: 3000,

        image: null,
        imageSmall: null,
        imageCropped: null,
    },

    /* ========================================
       SYNCH REALM - DUEL LINKS
    ======================================== */

    {
        internalId: "DL-EXCLUSIVE-SYNCH-REALM",

        englishName: "Synch Realm (Duel Links)",
        koreanName: null,

        name: "Synch Realm (Duel Links)",

        type: "Spell Card",

        description:
            "Each time you Synchro Summon a Synchro Monster, inflict 250 damage to your opponent.",

        attribute: "",
        level: null,

        atk: null,
        def: null,

        image: null,
        imageSmall: null,
        imageCropped: null,
    },
];

export default KC_DUEL_LINKS_EXCLUSIVE_CARDS;
