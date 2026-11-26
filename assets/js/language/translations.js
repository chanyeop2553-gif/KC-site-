/* ========================================
   KC LANGUAGE TRANSLATIONS
   ENGLISH / KOREAN
======================================== */

export const translations = {
    /* ========================================
       ENGLISH
    ======================================== */

    en: {
        // LOBBY
        welcome: "WELCOME TO KAIBA CORPORATION",
        heroTitle: "THE NEXT GENERATION OF DUELISTS.",
        heroDescription: "Your deck. Your identity. Your legacy. Welcome to the Duelist Network.",
        established: "EST. KAIBA CORPORATION",
        networkNumber: "DUELIST NETWORK / 01",

        menuDeck: "DUELIST DECK",
        menuArchive: "DUELIST ARCHIVE",
        menuLive: "KC LIVE",
        menuIdentity: "DUELIST ID",

        menuDeckDesc: "Register your deck",
        menuArchiveDesc: "Create your own scenario",
        menuLiveDesc: "Enter the live network",
        menuIdentityDesc: "Manage your identity",

        lobbySystem: "KC DUELIST SYSTEM",
        networkStatusLabel: "NETWORK STATUS",
        connected: "CONNECTED",
        disconnected: "DISCONNECTED",

        heroTitleLine1: "THE NEXT",
        heroTitleLine2: "GENERATION",
        heroTitleLine3: "OF DUELISTS.",

        heroDescriptionLine1: "Your deck. Your identity. Your legacy.",
        heroDescriptionLine2: "Welcome to the Duelist Network.",

        centralSystem: "KC CENTRAL SYSTEM",
        identityVerified: "IDENTITY VERIFIED",

        deckPlateDesc: "Search cards, build your deck, and submit it for KC verification.",
        archivePlateDesc: "Create, save, and explore custom duel scenarios.",
        livePlateDesc: "Explore the Duelist Network's parody feed.",
        identityPlateDesc: "View and manage your Duelist profile.",

        // HEADER
        login: "LOGIN",
        duelist: "DUELIST",
        duelistIdentity: "DUELIST IDENTITY",
        myDecks: "MY DECKS",
        logout: "LOGOUT",

        // NETWORK
        networkOnline: "KC NETWORK ONLINE",
        networkOffline: "KC NETWORK OFFLINE",

        // FOOTER
        copyright: "© KAIBA CORPORATION",
        regulations: "ALL DUELISTS ARE SUBJECT TO KC REGULATIONS.",
        version: "VERSION 1.0.0",

        footerCorporation: "KAIBA CORPORATION",
        footerSlogan: "THE FUTURE OF DUELING STARTS HERE.",

        // DUELIST DECK
        deckSearch: "CARD DATABASE",
        deckSearchPlaceholder: "Search cards by name...",
        deckSearchHint: "SEARCH RESULTS",
        deckBuilder: "DECK BUILDER",
        deckFormat: "DUEL FORMAT",

        mainDeck: "MAIN DECK",
        extraDeck: "EXTRA DECK",
        mainDeckCount: "MAIN DECK CARDS",
        extraDeckCount: "EXTRA DECK CARDS",

        deckEmpty: "No cards added yet.",
        addCard: "ADD TO DECK",
        removeCard: "REMOVE",
        clearDeck: "CLEAR DECK",
        submitDeck: "SUBMIT DECK",

        cardDetails: "CARD DETAILS",
        cardType: "CARD TYPE",
        cardEffect: "CARD EFFECT",
        pendulumEffect: "PENDULUM EFFECT",
        monsterEffect: "MONSTER EFFECT",

        attack: "ATK",
        defense: "DEF",

        noEffect: "No effect text available.",
        close: "CLOSE",

        searchIdle: "0 CARDS",
        searchingDatabase: "SEARCHING CARD DATABASE...",
        searching: "SEARCHING...",
        databaseError: "DATABASE CONNECTION FAILED.",
        databaseErrorHint: "Please check your connection and try again.",
        error: "ERROR",

        // DECK SEARCH
        cardCountSuffix: " CARDS",
        cardNotFound: "NO CARDS FOUND.",
        tryAnotherCard: "Try another card name.",

        // DECK NOTIFICATIONS
        deckSaveFailed: "DECK SAVE FAILED.",
        invalidCardData: "INVALID CARD DATA.",
        cardCopyLimit: "MAXIMUM 3 COPIES PER CARD.",
        mainDeckLimit: "MAIN DECK MAXIMUM IS 60.",
        extraDeckLimit: "EXTRA DECK MAXIMUM IS 15.",
        cardAdded: "CARD ADDED TO DECK.",
        confirmClearDeck: "Clear the entire deck?",
        deckCleared: "DECK CLEARED.",
        mainDeckSizeError: "MAIN DECK MUST CONTAIN 40–60 CARDS.",
        deckSubmitted: "DECK SUBMITTED FOR REVIEW.",
        cardDataError: "CARD DATA ERROR.",

        // DECK MANAGER
        deckManagerTitle: "MY DECKS",
        decks: "DECKS",
        selectDeck: "SELECT DECK",

        createDeckTitle: "CREATE NEW DECK",
        createDeckDescription: "Enter a name for your new deck.",
        duplicateDeckTitle: "DUPLICATE DECK",
        duplicateDeckDescription: "Enter a name for the duplicated deck.",
        renameDeckTitle: "RENAME DECK",
        renameDeckDescription: "Enter a new name for this deck.",
        deleteDeckTitle: "DELETE DECK",
        deleteDeckQuestion: "Are you sure you want to delete this deck?",
        deleteDeckWarning: "This action cannot be undone.",

        deckNameLabel: "DECK NAME",
        deckNamePlaceholder: "Enter deck name...",
        deckNameRequired: "Please enter a deck name.",
        deckNameTooLong: "Deck name must be 40 characters or fewer.",

        createDeckAction: "CREATE",
        duplicateDeckAction: "DUPLICATE",
        renameDeckAction: "RENAME",
        deleteDeckAction: "DELETE",
        loadDeckAction: "LOAD",
        confirmAction: "CONFIRM",

        deckCreated: "NEW DECK CREATED.",
        deckDuplicated: "DECK DUPLICATED.",
        deckRenamed: "DECK NAME UPDATED.",
        deckDeleted: "DECK DELETED.",
        newDeckAction: "NEW",

        mainDeckLabel: "MAIN",
        extraDeckLabel: "EXTRA",

        vaultEmptyTitle: "YOUR VAULT IS EMPTY",
        vaultEmptyDescription: "Create your first deck to get started.",

        // DECK PAGE
        returnLobby: "RETURN TO LOBBY",
        deckSectionLabel: "DUELIST SYSTEM / 01",
        deckTitle: "DECK",
        deckTitleAccent: "REGISTRATION",
        deckDescription: "Submit your deck for Kaiba Corporation verification.",
        searchCards: "Search cards",
        searchToBegin: "Search cards to begin.",
        masterDuel: "MASTER DUEL",
        duelLinks: "DUEL LINKS",
        ocgTcg: "OCG / TCG",
        customFormat: "CUSTOM",
        mainDeckRange: "40 - 60 CARDS",
        extraDeckRange: "0 - 15 CARDS",
        submitForReview: "SUBMIT FOR REVIEW",
        deckIdNotice: "Complete your deck submission and receive your",

        // DUELIST ARCHIVE PAGE
        archiveSectionLabel: "DUELIST SYSTEM / 02",
        archiveTitle: "DUELIST",
        archiveTitleAccent: "ARCHIVE",
        archiveDescription: "Every Duelist has a story worth telling.",
        communityStories: "COMMUNITY STORIES",
        exploreScenarios: "Explore scenarios created by Duelists.",
        createScenario: "CREATE SCENARIO",

        // SCENARIO EDITOR
        newScenario: "NEW SCENARIO",
        authoringSystem: "AUTHORING SYSTEM",
        titleLabel: "TITLE",
        scenarioTitlePlaceholder: "Enter scenario title",
        characterLabel: "CHARACTER",
        characterPlaceholder: "Character name",
        scenarioLabel: "SCENARIO",
        scenarioPlaceholder: "Write your story...",

        // CUSTOM CARD EDITOR
        customCardRegistration: "CUSTOM CARD REGISTRATION",
        duelistCardSystem: "DUELIST CARD SYSTEM",
        cardNameLabel: "CARD NAME",
        customCardNamePlaceholder: "Enter custom card name",
        selectCardType: "SELECT CARD TYPE",
        monster: "MONSTER",
        spell: "SPELL",
        trap: "TRAP",
        attribute: "ATTRIBUTE",
        selectAttribute: "SELECT ATTRIBUTE",
        dark: "DARK",
        light: "LIGHT",
        earth: "EARTH",
        water: "WATER",
        fire: "FIRE",
        wind: "WIND",
        divine: "DIVINE",
        typeRace: "TYPE / RACE",
        cardRacePlaceholder: "Dragon / Warrior / Spellcaster...",
        levelRankLink: "LEVEL / RANK / LINK",
        levelPlaceholder: "Enter level",
        spellType: "SPELL TYPE",
        normal: "NORMAL",
        continuous: "CONTINUOUS",
        equip: "EQUIP",
        quickPlay: "QUICK-PLAY",
        field: "FIELD",
        ritual: "RITUAL",
        counter: "COUNTER",
        trapType: "TRAP TYPE",
        cardEffectDescription: "CARD EFFECT / DESCRIPTION",
        cardEffectPlaceholder: "Write card effect or description...",
        addCardToScenario: "ADD CARD TO SCENARIO",
        noCustomCards: "NO CUSTOM CARDS ADDED",
        noEffectDescription: "NO EFFECT DESCRIPTION",
        removeCustomCard: "Remove custom card",

        // SCENARIO ACTIONS
        cancel: "CANCEL",
        publishScenario: "PUBLISH SCENARIO",
        noScenarios: "No scenarios registered yet.",

        // SCENARIO LIST
        duelistStory: "DUELIST STORY",
        delete: "DELETE",
        deleteScenarioTitle: "Delete Scenario",
        scenarioCharacter: "CHARACTER",
        customCardsLabel: "CUSTOM CARDS",
        createdByDuelist: "CREATED BY DUELIST",

        // DELETE MODAL
        deleteScenarioQuestion: "DELETE SCENARIO?",
        deleteScenarioWarning: "This scenario will be permanently removed.",
        deleteScenarioIrreversible: "This action cannot be undone.",

        // ARCHIVE NOTIFICATIONS
        archiveSaveFailed: "ARCHIVE SAVE FAILED.",
        enterCardNameAndType: "PLEASE ENTER CARD NAME AND TYPE.",
        completeMonsterDetails: "PLEASE COMPLETE MONSTER DETAILS.",
        customCardAdded: "CUSTOM CARD ADDED.",
        customCardRemoved: "CUSTOM CARD REMOVED.",
        completeRequiredFields: "PLEASE COMPLETE REQUIRED FIELDS.",
        scenarioPublished: "SCENARIO PUBLISHED.",
        scenarioDeleted: "SCENARIO DELETED.",

        // ========================================
        // KC LIVE PAGE
        // ========================================

        liveSectionLabel: "DUELIST SYSTEM / 03",
        liveTitle: "KC",
        liveTitleAccent: "LIVE",
        liveDescription: "The Duelist Network's Parody Archive.",

        duelistParodyArchive: "DUELIST PARODY ARCHIVE",
        parodyFeed: "PARODY",
        parodyFeedAccent: "FEED",
        parodyFeedDescription: "Hilarious scenarios and conversations from the Yu-Gi-Oh! universe.",
        createParody: "CREATE PARODY",

        // CATEGORY FILTER
        allParodies: "ALL PARODIES",
        duelist: "DUELIST",
        kaiba: "KAIBA",
        fiveDs: "5D'S",
        card: "CARD",
        other: "OTHER",

        // PARODY VIEWER
        backToFeed: "BACK TO FEED",
        parodyScriptReadingMode: "PARODY SCRIPT / READING MODE",

        // PARODY EDITOR
        authoringSystem: "AUTHORING SYSTEM",
        create: "CREATE",
        parody: "PARODY",
        parodyEditorDescription: "Write your own Yu-Gi-Oh! parody scenario.",

        parodyTitle: "PARODY TITLE",
        parodyTitlePlaceholder: "Enter parody title...",

        category: "CATEGORY",

        characters: "CHARACTERS",
        charactersPlaceholder: "e.g. SETO KAIBA, JACK ATLAS",

        description: "DESCRIPTION",
        parodyDescriptionPlaceholder: "Briefly describe your parody...",

        parodyScript: "PARODY SCRIPT",
        parodyScriptPlaceholder: "Character: Dialogue...",

        parodyScriptHint:
            "Use Character: Dialogue format. Unmarked lines will be spoken by SETO KAIBA.",

        cancel: "CANCEL",
        publishParody: "PUBLISH PARODY",

        kaibaCorporation: "KAIBA CORPORATION",
        yuGiOh5ds: "YU-GI-OH! 5D'S",
        cardParody: "CARD PARODY",

        noDescriptionAvailable: "No description available.",
        unknownCharacters: "UNKNOWN CHARACTERS",
        readParody: "READ PARODY",

        noParodiesFound: "NO PARODIES FOUND IN THIS CATEGORY.",

        parodyNotFound: "PARODY NOT FOUND",

        parodySaveFailed: "PARODY SAVE FAILED",

        completeLiveRequiredFields: "PLEASE COMPLETE REQUIRED FIELDS",

        parodyPublished: "PARODY PUBLISHED",

        liveTitleRegistration: "Duelist Registration System",
        liveTitleChocolateBar: "Jack Atlas & The Chocolate Bar",
        liveTitleCardsSpace: "Cards Into Space",
        liveTitleAlcatraz: "Alcatraz: Explosion Is Art",
        liveTitlePlasma: "Plasma: Kamen Rider Decade",

        // LIVE DEFAULT PARODIES
        liveTitleRegistration: "Duelist Registration System",
        liveDescriptionRegistration:
            "What if Kaiba Corporation revolutionized public administration through Duelist Decks?",
        liveCharactersRegistration: "SETO KAIBA · VIEWERS",

        liveTitleChocolateBar: "Jack Atlas & The Chocolate Bar",
        liveDescriptionChocolateBar:
            "Jack Atlas discovers the cruel reality of internet nicknames.",
        liveCharactersChocolateBar: "JACK ATLAS · SETO KAIBA",

        liveTitleCardsSpace: "Cards Into Space",
        liveDescriptionCardsSpace:
            "Kaiba explains why launching cards into space was not so absurd.",
        liveCharactersCardsSpace: "SETO KAIBA · VIEWERS",

        liveTitleAlcatraz: "Alcatraz: Explosion Is Art",
        liveDescriptionAlcatraz:
            "Kaiba defends the destruction of Duel Tower as a corporate declaration.",
        liveCharactersAlcatraz: "SETO KAIBA · VIEWERS",

        liveTitlePlasma: "Plasma: Kamen Rider Decade",
        liveDescriptionPlasma: "Plasma claims to be Kamen Rider Decade. The Evil Heroes disagree.",
        liveCharactersPlasma: "PLASMA · NEOS · EVIL HERO",

        deleteParody: "DELETE",
        confirmDeleteParody: "Are you sure you want to delete this parody?",
        parodyDeleted: "PARODY DELETED",

        // DUELIST ID
        identitySectionLabel: "DUELIST SYSTEM / 04",
        identityDescription: "Your identity within Kaiba Corporation.",
        authorizedDuelist: "AUTHORIZED DUELIST",
        guestDuelist: "GUEST DUELIST",
        duelistNetwork: "DUELIST NETWORK",
        verified: "VERIFIED",
        identitySettings: "IDENTITY SETTINGS",
        profileEditor: "PROFILE EDITOR",
        duelistName: "DUELIST NAME",
        duelistNamePlaceholder: "Enter your name",
        duelistTitle: "DUELIST TITLE",
        duelistTitlePlaceholder: "Enter your title",
        profileDescription: "PROFILE DESCRIPTION",
        duelistBioPlaceholder: "Tell us about yourself.",
        saveIdentity: "SAVE IDENTITY",
        downloadDuelistId: "DOWNLOAD DUELIST ID",

        duelistNameRequired: "DUELIST NAME IS REQUIRED.",
        identitySaveFailed: "IDENTITY SAVE FAILED.",
        identityVerified: "IDENTITY VERIFIED.",

        imageGenerationFailed: "IMAGE GENERATION FAILED.",
        pngExportFailed: "PNG EXPORT FAILED.",
        duelistIdDownloaded: "DUELIST ID DOWNLOADED.",

        returnToLobby: "RETURN TO LOBBY",

        mainDeckLimitError: "MAIN DECK MUST CONTAIN 40–60 CARDS",
        extraDeckLimitError: "EXTRA DECK MAXIMUM IS 15",
        deckSubmitted: "DECK SUBMITTED FOR REVIEW",

        ocg: "OCG",
        tcg: "TCG",

        banlistDataUnavailable: "BANLIST DATA IS NOT AVAILABLE FOR THIS FORMAT",
        banlistViolation: "YOUR DECK VIOLATES THE SELECTED FORMAT'S BANLIST",

        banlistForbidden: "FORBIDDEN",
        banlistLimited: "LIMITED",
        banlistSemiLimited: "SEMI-LIMITED",

        deckBuilder: "DECK BUILDER",
        deckVault: "DECK VAULT",
        vaultSectionLabel: "KC DUELIST SYSTEM / COLLECTION",
        vaultDescription: "Manage and organize your saved dueling decks.",

        monsterCategory: "MONSTER CATEGORY",
        cardClass: "CARD CLASS",
        effect: "EFFECT",
        summonType: "SUMMON TYPE",
        fusion: "FUSION",
        synchro: "SYNCHRO",
        xyz: "XYZ",
        link: "LINK",
        pendulum: "PENDULUM",
        specialType: "SPECIAL TYPE",
        tuner: "TUNER",
        flip: "FLIP",
        spirit: "SPIRIT",
        toon: "TOON",
        union: "UNION",
        gemini: "GEMINI",
        level: "LEVEL",
        rank: "RANK",
        linkPlaceholder: "Enter link rating",
        rankPlaceholder: "Enter rank",
        levelPlaceholder: "Enter level",

        backToArchive: "BACK TO ARCHIVE",

        liveTitleBlueEyesIllusion: "KC MAGIC SHOW: THE BLUE-EYES ILLUSION",

        character: "CHARACTER",
        series: "SERIES",
    },

    /* ========================================
       KOREAN
    ======================================== */

    ko: {
        // LOBBY
        welcome: "카이바 코퍼레이션에 오신 것을 환영합니다",
        heroTitle: "듀얼리스트의 새로운 세대.",
        heroDescription:
            "당신의 덱. 당신의 정체성. 당신의 전설. 듀얼리스트 네트워크에 오신 것을 환영합니다.",
        established: "카이바 코퍼레이션 설립",
        networkNumber: "듀얼리스트 네트워크 / 01",

        menuDeck: "듀얼리스트 덱",
        menuArchive: "듀얼리스트 아카이브",
        menuLive: "KC 라이브",
        menuIdentity: "듀얼리스트 ID",

        menuDeckDesc: "나만의 덱을 등록하세요",
        menuArchiveDesc: "나만의 시나리오를 제작하세요",
        menuLiveDesc: "라이브 네트워크에 접속하세요",
        menuIdentityDesc: "나의 신원 정보를 관리하세요",

        lobbySystem: "KC 듀얼리스트 시스템",
        networkStatusLabel: "네트워크 상태",
        connected: "연결됨",
        disconnected: "연결 끊김",

        heroTitleLine1: "새로운 시대의",
        heroTitleLine2: "시작",
        heroTitleLine3: "듀얼리스트.",

        heroDescriptionLine1: "당신의 덱. 당신의 정체성. 당신의 전설.",
        heroDescriptionLine2: "듀얼리스트 네트워크에 오신 것을 환영합니다.",

        centralSystem: "KC 중앙 시스템",
        identityVerified: "신원 인증 완료",

        deckPlateDesc: "카드를 검색하고 덱을 구성하여 KC 인증을 신청하세요.",
        archivePlateDesc: "나만의 듀얼 시나리오를 제작하고 저장하며 탐색하세요.",
        livePlateDesc: "듀얼리스트 네트워크의 패러디 피드를 확인하세요.",
        identityPlateDesc: "나의 듀얼리스트 프로필을 확인하고 관리하세요.",

        // HEADER
        login: "로그인",
        duelist: "듀얼리스트",
        duelistIdentity: "듀얼리스트 신원",
        myDecks: "내 덱",
        logout: "로그아웃",

        // NETWORK
        networkOnline: "KC 네트워크 온라인",
        networkOffline: "KC 네트워크 오프라인",

        // FOOTER
        copyright: "© 카이바 코퍼레이션",
        regulations: "모든 듀얼리스트는 KC 규정을 준수해야 합니다.",
        version: "버전 1.0.0",

        footerCorporation: "카이바 코퍼레이션",
        footerSlogan: "듀얼의 미래가 이곳에서 시작된다.",

        // DUELIST DECK
        deckSearch: "카드 데이터베이스",
        deckSearchPlaceholder: "카드 이름으로 검색...",
        deckSearchHint: "검색 결과",
        deckBuilder: "덱 구성",
        deckFormat: "듀얼 포맷",

        mainDeck: "메인 덱",
        extraDeck: "엑스트라 덱",
        mainDeckCount: "메인 덱 카드",
        extraDeckCount: "엑스트라 덱 카드",

        deckEmpty: "아직 등록된 카드가 없습니다.",
        addCard: "덱에 추가",
        removeCard: "삭제",
        clearDeck: "덱 초기화",
        submitDeck: "덱 제출",

        cardDetails: "카드 상세 정보",
        cardType: "카드 종류",
        cardEffect: "카드 효과",
        pendulumEffect: "펜듈럼 효과",
        monsterEffect: "몬스터 효과",

        attack: "공격력",
        defense: "수비력",

        noEffect: "등록된 효과 텍스트가 없습니다.",
        close: "닫기",

        searchIdle: "카드 0장",
        searchingDatabase: "카드 데이터베이스 검색 중...",
        searching: "검색 중...",
        databaseError: "데이터베이스 연결에 실패했습니다.",
        databaseErrorHint: "인터넷 연결을 확인한 후 다시 시도해 주세요.",
        error: "오류",

        // DECK SEARCH
        cardCountSuffix: "장",
        cardNotFound: "검색된 카드가 없습니다.",
        tryAnotherCard: "다른 카드 이름으로 검색해 보세요.",

        // DECK NOTIFICATIONS
        deckSaveFailed: "덱 저장에 실패했습니다.",
        invalidCardData: "올바르지 않은 카드 데이터입니다.",
        cardCopyLimit: "카드는 최대 3장까지 등록할 수 있습니다.",
        mainDeckLimit: "메인 덱은 최대 60장까지 등록할 수 있습니다.",
        extraDeckLimit: "엑스트라 덱은 최대 15장까지 등록할 수 있습니다.",
        cardAdded: "카드를 덱에 추가했습니다.",
        confirmClearDeck: "덱 전체를 초기화하시겠습니까?",
        deckCleared: "덱이 초기화되었습니다.",
        mainDeckSizeError: "메인 덱은 반드시 40~60장이어야 합니다.",
        deckSubmitted: "덱 검토를 신청했습니다.",
        cardDataError: "카드 데이터 처리 중 오류가 발생했습니다.",

        // DECK MANAGER
        deckManagerTitle: "내 덱",
        decks: "개의 덱",
        selectDeck: "덱 선택",

        createDeckTitle: "새 덱 만들기",
        createDeckDescription: "새로운 덱의 이름을 입력해 주세요.",
        duplicateDeckTitle: "덱 복제",
        duplicateDeckDescription: "복제할 덱의 이름을 입력해 주세요.",
        renameDeckTitle: "덱 이름 변경",
        renameDeckDescription: "변경할 새로운 덱 이름을 입력해 주세요.",
        deleteDeckTitle: "덱 삭제",
        deleteDeckQuestion: "이 덱을 정말 삭제하시겠습니까?",
        deleteDeckWarning: "삭제한 덱은 복구할 수 없습니다.",

        deckNameLabel: "덱 이름",
        deckNamePlaceholder: "덱 이름을 입력하세요...",
        deckNameRequired: "덱 이름을 입력해 주세요.",
        deckNameTooLong: "덱 이름은 40자 이내로 입력해 주세요.",

        createDeckAction: "생성",
        duplicateDeckAction: "복제",
        renameDeckAction: "이름 변경",
        deleteDeckAction: "삭제",
        loadDeckAction: "불러오기",
        confirmAction: "확인",

        deckCreated: "새 덱이 생성되었습니다.",
        deckDuplicated: "덱이 복제되었습니다.",
        deckRenamed: "덱 이름이 변경되었습니다.",
        deckDeleted: "덱이 삭제되었습니다.",
        newDeckAction: "새 덱",

        mainDeckLabel: "메인",
        extraDeckLabel: "엑스트라",

        vaultEmptyTitle: "보관함이 비어 있습니다",
        vaultEmptyDescription: "첫 번째 덱을 만들어 시작해 보세요.",

        // DECK PAGE
        returnLobby: "로비로 돌아가기",
        deckSectionLabel: "듀얼리스트 시스템 / 01",
        deckTitle: "덱",
        deckTitleAccent: "등록",
        deckDescription: "카이바 코퍼레이션의 인증을 위해 덱을 제출하세요.",
        searchCards: "카드 검색",
        searchToBegin: "카드를 검색하여 시작하세요.",
        masterDuel: "마스터 듀얼",
        duelLinks: "듀얼 링크스",
        ocgTcg: "OCG / TCG",
        customFormat: "사용자 지정",
        mainDeckRange: "40~60장",
        extraDeckRange: "0~15장",
        submitForReview: "검토 신청",
        deckIdNotice: "덱 제출을 완료하고 다음을 발급받으세요.",

        // DUELIST ARCHIVE PAGE
        archiveSectionLabel: "듀얼리스트 시스템 / 02",
        archiveTitle: "듀얼리스트",
        archiveTitleAccent: "아카이브",
        archiveDescription: "모든 듀얼리스트에게는 전할 가치가 있는 이야기가 있습니다.",
        communityStories: "커뮤니티 스토리",
        exploreScenarios: "듀얼리스트들이 만든 시나리오를 탐색하세요.",
        createScenario: "시나리오 생성",

        // SCENARIO EDITOR
        newScenario: "새 시나리오",
        authoringSystem: "시나리오 작성 시스템",
        titleLabel: "제목",
        scenarioTitlePlaceholder: "시나리오 제목을 입력하세요",
        characterLabel: "캐릭터",
        characterPlaceholder: "캐릭터 이름",
        scenarioLabel: "시나리오",
        scenarioPlaceholder: "이야기를 작성하세요...",

        // CUSTOM CARD EDITOR
        customCardRegistration: "커스텀 카드 등록",
        duelistCardSystem: "듀얼리스트 카드 시스템",
        cardNameLabel: "카드 이름",
        customCardNamePlaceholder: "커스텀 카드 이름을 입력하세요",
        selectCardType: "카드 종류 선택",
        monster: "몬스터",
        spell: "마법",
        trap: "함정",
        attribute: "속성",
        selectAttribute: "속성 선택",
        dark: "어둠",
        light: "빛",
        earth: "땅",
        water: "물",
        fire: "화염",
        wind: "바람",
        divine: "신",
        typeRace: "종족",
        cardRacePlaceholder: "드래곤족 / 전사족 / 마법사족...",
        levelRankLink: "레벨 / 랭크 / 링크",
        levelPlaceholder: "레벨 입력",
        spellType: "마법 종류",
        normal: "일반",
        continuous: "지속",
        equip: "장착",
        quickPlay: "속공",
        field: "필드",
        ritual: "의식",
        counter: "카운터",
        trapType: "함정 종류",
        cardEffectDescription: "카드 효과 / 설명",
        cardEffectPlaceholder: "카드 효과 또는 설명을 작성하세요...",
        addCardToScenario: "시나리오에 카드 추가",
        noCustomCards: "등록된 커스텀 카드가 없습니다",
        noEffectDescription: "효과 설명 없음",
        removeCustomCard: "커스텀 카드 삭제",

        // SCENARIO ACTIONS
        cancel: "취소",
        publishScenario: "시나리오 게시",
        noScenarios: "아직 등록된 시나리오가 없습니다.",

        // SCENARIO LIST
        duelistStory: "듀얼리스트 스토리",
        delete: "삭제",
        deleteScenarioTitle: "시나리오 삭제",
        scenarioCharacter: "캐릭터",
        customCardsLabel: "커스텀 카드",
        createdByDuelist: "듀얼리스트가 작성",

        // DELETE MODAL
        deleteScenarioQuestion: "시나리오를 삭제하시겠습니까?",
        deleteScenarioWarning: "이 시나리오는 영구적으로 삭제됩니다.",
        deleteScenarioIrreversible: "이 작업은 되돌릴 수 없습니다.",

        // ARCHIVE NOTIFICATIONS
        archiveSaveFailed: "아카이브 저장에 실패했습니다.",
        enterCardNameAndType: "카드 이름과 종류를 입력해 주세요.",
        completeMonsterDetails: "몬스터 정보를 모두 입력해 주세요.",
        customCardAdded: "커스텀 카드를 추가했습니다.",
        customCardRemoved: "커스텀 카드를 삭제했습니다.",
        completeRequiredFields: "필수 항목을 모두 입력해 주세요.",
        scenarioPublished: "시나리오가 게시되었습니다.",
        scenarioDeleted: "시나리오가 삭제되었습니다.",

        // ========================================
        // KC LIVE PAGE
        // ========================================

        liveSectionLabel: "듀얼리스트 시스템 / 03",
        liveTitle: "KC",
        liveTitleAccent: "라이브",
        liveDescription: "듀얼리스트 네트워크의 패러디 아카이브입니다.",

        duelistParodyArchive: "듀얼리스트 패러디 아카이브",
        parodyFeed: "패러디",
        parodyFeedAccent: "피드",
        parodyFeedDescription: "유희왕 세계관을 바탕으로 한 유쾌한 시나리오와 대화를 만나보세요.",
        createParody: "패러디 작성",

        // CATEGORY FILTER
        allParodies: "전체 패러디",
        duelist: "듀얼리스트",
        kaiba: "카이바",
        fiveDs: "5D'S",
        card: "카드",
        other: "기타",

        // PARODY VIEWER
        backToFeed: "피드로 돌아가기",
        parodyScriptReadingMode: "패러디 대본 / 읽기 모드",

        // PARODY EDITOR
        authoringSystem: "작성 시스템",
        create: "작성",
        parody: "패러디",
        parodyEditorDescription: "나만의 유희왕 패러디 시나리오를 작성하세요.",

        parodyTitle: "패러디 제목",
        parodyTitlePlaceholder: "패러디 제목을 입력하세요...",

        category: "카테고리",

        characters: "등장인물",
        charactersPlaceholder: "예: 세토 카이바, 잭 아틀라스",

        description: "설명",
        parodyDescriptionPlaceholder: "패러디 내용을 간략하게 설명하세요...",

        parodyScript: "패러디 대본",
        parodyScriptPlaceholder: "캐릭터: 대사...",

        parodyScriptHint:
            "캐릭터: 대사 형식으로 작성하세요. 캐릭터가 표시되지 않은 대사는 세토 카이바가 말합니다.",

        cancel: "취소",
        publishParody: "패러디 게시",
        kaibaCorporation: "카이바 코퍼레이션",
        yuGiOh5ds: "유희왕 5D'S",
        cardParody: "카드 패러디",

        noDescriptionAvailable: "설명이 없습니다.",
        unknownCharacters: "등장인물 미상",
        readParody: "패러디 읽기",

        noParodiesFound: "이 카테고리에 등록된 패러디가 없습니다.",

        parodyNotFound: "패러디를 찾을 수 없습니다.",

        parodySaveFailed: "패러디 저장에 실패했습니다.",

        completeLiveRequiredFields: "필수 항목을 모두 입력해 주세요.",

        parodyPublished: "패러디가 게시되었습니다.",

        liveTitleRegistration: "듀얼리스트 등록 시스템",
        liveTitleChocolateBar: "잭 아틀라스와 초코바",
        liveTitleCardsSpace: "우주로 간 카드",
        liveTitleAlcatraz: "알카트라즈: 폭발은 예술이다",
        liveTitlePlasma: "플라즈마: 가면라이더 디케이드",

        // LIVE DEFAULT PARODIES
        liveTitleRegistration: "듀얼리스트 등록 시스템",
        liveDescriptionRegistration:
            "카이바 코퍼레이션이 듀얼리스트 덱으로 공공 행정을 혁신한다면?",
        liveCharactersRegistration: "카이바 세토 · 시청자들",

        liveTitleChocolateBar: "잭 아틀라스와 초코바",
        liveDescriptionChocolateBar: "잭 아틀라스가 인터넷 별명의 냉혹한 현실을 발견한다.",
        liveCharactersChocolateBar: "잭 아틀라스 · 카이바 세토",

        liveTitleCardsSpace: "우주로 간 카드",
        liveDescriptionCardsSpace:
            "카이바가 카드를 우주로 발사한 일이 왜 터무니없는 일이 아니었는지 설명한다.",
        liveCharactersCardsSpace: "카이바 세토 · 시청자들",

        liveTitleAlcatraz: "알카트라즈: 폭발은 예술이다",
        liveDescriptionAlcatraz: "카이바가 듀얼 타워의 파괴를 기업의 선언으로 변호한다.",
        liveCharactersAlcatraz: "카이바 세토 · 시청자들",

        liveTitlePlasma: "플리즈마: 가면라이더 디케이드",
        liveDescriptionPlasma:
            "플리즈마는 자신이 가면라이더 디케이드라고 주장한다. 이블 히어로들은 동의하지 않는다.",
        liveCharactersPlasma: "플리즈마 · 네오스 · 이블 히어로",

        deleteParody: "삭제",
        confirmDeleteParody: "이 패러디를 정말 삭제하시겠습니까?",
        parodyDeleted: "패러디가 삭제되었습니다.",

        // DUELIST ID
        identitySectionLabel: "듀얼리스트 시스템 / 04",
        identityDescription: "카이바 코퍼레이션에서 당신을 나타내는 신원 정보입니다.",
        authorizedDuelist: "공인 듀얼리스트",
        guestDuelist: "게스트 듀얼리스트",
        duelistNetwork: "듀얼리스트 네트워크",
        verified: "인증 완료",
        identitySettings: "신원 설정",
        profileEditor: "프로필 편집기",
        duelistName: "듀얼리스트 이름",
        duelistNamePlaceholder: "이름을 입력하세요",
        duelistTitle: "듀얼리스트 칭호",
        duelistTitlePlaceholder: "칭호를 입력하세요",
        profileDescription: "프로필 소개",
        duelistBioPlaceholder: "자신에 대해 소개해 보세요.",
        saveIdentity: "신원 정보 저장",
        downloadDuelistId: "듀얼리스트 ID 다운로드",

        duelistNameRequired: "듀얼리스트 이름을 입력해야 합니다.",
        identitySaveFailed: "신원 정보 저장에 실패했습니다.",
        identityVerified: "듀얼리스트 인증 완료.",

        imageGenerationFailed: "이미지 생성에 실패했습니다.",
        pngExportFailed: "PNG 내보내기에 실패했습니다.",
        duelistIdDownloaded: "듀얼리스트 ID를 다운로드했습니다.",

        returnToLobby: "로비로 돌아가기",

        mainDeckLimitError: "메인 덱은 반드시 40~60장이어야 합니다.",
        extraDeckLimitError: "엑스트라 덱은 최대 15장까지 등록할 수 있습니다.",
        deckSubmitted: "덱 검토 신청이 완료되었습니다.",

        ocg: "OCG",
        tcg: "TCG",

        banlistDataUnavailable: "선택한 듀얼 포맷의 금제 데이터가 준비되지 않았습니다.",
        banlistViolation: "덱에 선택한 듀얼 포맷의 금제 위반 카드가 있습니다.",

        banlistForbidden: "금지",
        banlistLimited: "제한",
        banlistSemiLimited: "준제한",

        deckBuilder: "덱 빌더",
        deckVault: "덱 보관함",
        vaultSectionLabel: "KC 듀얼리스트 시스템 / 컬렉션",
        vaultDescription: "저장한 덱을 관리하고 정리하세요.",

        monsterCategory: "몬스터 종류",
        cardClass: "카드 분류",
        effect: "효과",
        summonType: "소환 종류",
        fusion: "융합",
        synchro: "싱크로",
        xyz: "엑시즈",
        link: "링크",
        pendulum: "펜듈럼",
        specialType: "특수 종류",
        tuner: "튜너",
        flip: "리버스",
        spirit: "스피릿",
        toon: "툰",
        union: "유니온",
        gemini: "듀얼",
        level: "레벨",
        rank: "랭크",
        linkPlaceholder: "링크 수치 입력",
        rankPlaceholder: "랭크 입력",
        levelPlaceholder: "레벨 입력",

        backToArchive: "아카이브로 돌아가기",

        liveTitleBlueEyesIllusion: "KC 마술 쇼: 푸른 눈의 환상",

        character: "캐릭터",
        series: "시리즈",
    },
};
