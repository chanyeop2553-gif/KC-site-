/* ========================================
   KC DUELIST NETWORK - INTRO SYSTEM
======================================== */

/* CARD DATABASE */
const introCards = [
    { name: "DARK MAGICIAN", src: "assets/img/cards/dark-magician.jpg" },
    { name: "ELEMENTAL HERO NEOS", src: "assets/img/cards/neos.jpg" },
    { name: "STARDUST DRAGON", src: "assets/img/cards/stardust.jpg" },
    { name: "NUMBER 39: UTOPIA", src: "assets/img/cards/utopia.jpg" },
    { name: "ODD-EYES PENDULUM DRAGON", src: "assets/img/cards/odd-eyes.jpg" },
    { name: "FIREWALL DRAGON", src: "assets/img/cards/firewall.jpg" },
];

export function initIntro() {
    const introScreen = document.querySelector("#intro-screen");
    const mainScreen = document.querySelector("#main-screen");
    const cardInner = document.querySelector(".intro-card-inner");
    const cardImage = document.querySelector("#intro-card-image");
    const loadingBar = document.querySelector("#intro-loading-bar");
    const loadingPercent = document.querySelector("#intro-loading-percent");

    if (!introScreen || !mainScreen || !cardInner || !cardImage || !loadingBar || !loadingPercent) {
        console.error("[KC INTRO] REQUIRED ELEMENT NOT FOUND");
        return;
    }

    /* ========================================
       SETTINGS
    ======================================== */

    const ROTATION_TIME = 5000;
    const CARD_CHANGE_TIME = ROTATION_TIME / 2;

    const LOGO_SEQUENCE_TIME = 3000;
    const CARD_FADE_TIME = 1000;
    const CARD_START_TIME = LOGO_SEQUENCE_TIME + CARD_FADE_TIME;

    const LAST_CARD_BACK_TIME =
        CARD_START_TIME + (introCards.length - 1) * ROTATION_TIME + CARD_CHANGE_TIME;

    const INTRO_DURATION = LAST_CARD_BACK_TIME;

    let currentIndex = 0;
    let availableCards = [];
    let isIntroFinished = false;

    let cardChangeTimer = null;
    let introFinishTimer = null;
    let progressFrame = null;
    let startTime = null;

    /* ========================================
       PRELOAD CARDS
    ======================================== */

    Promise.all(
        introCards.map(
            (card) =>
                new Promise((resolve) => {
                    const img = new Image();

                    img.onload = () => resolve(card);

                    img.onerror = () => {
                        console.warn("[KC INTRO] CARD LOAD ERROR:", card.src);
                        resolve(null);
                    };

                    img.src = card.src;
                }),
        ),
    ).then((results) => {
        if (!introScreen.isConnected) return;

        availableCards = results.filter(Boolean);

        if (!availableCards.length) {
            console.error("[KC INTRO] ALL CARD IMAGES FAILED");
            return;
        }

        /* ========================================
           INITIAL CARD
        ======================================== */

        currentIndex = 0;

        cardImage.src = availableCards[0].src;
        cardImage.alt = availableCards[0].name;

        /* ========================================
           CARD CHANGE
        ======================================== */

        function changeCard() {
            if (isIntroFinished) return;

            if (currentIndex >= availableCards.length - 1) {
                return;
            }

            currentIndex++;

            const nextCard = availableCards[currentIndex];

            cardImage.src = nextCard.src;
            cardImage.alt = nextCard.name;

            console.log("[KC INTRO] CARD:", nextCard.name);

            if (currentIndex < availableCards.length - 1) {
                cardChangeTimer = setTimeout(changeCard, ROTATION_TIME);
            }
        }

        /* ========================================
           LOADING PROGRESS
        ======================================== */

        startTime = performance.now();

        function updateProgress(currentTime) {
            if (isIntroFinished) return;

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / INTRO_DURATION, 1);

            loadingBar.style.width = `${progress * 100}%`;
            loadingPercent.textContent = `${Math.floor(progress * 100)}%`;

            if (progress < 1) {
                progressFrame = requestAnimationFrame(updateProgress);
            }
        }

        /* ========================================
           FINISH INTRO
        ======================================== */

        function finishIntro() {
            if (isIntroFinished) return;

            isIntroFinished = true;

            clearTimeout(cardChangeTimer);
            clearTimeout(introFinishTimer);

            if (progressFrame !== null) {
                cancelAnimationFrame(progressFrame);
            }

            loadingBar.style.width = "100%";
            loadingPercent.textContent = "100%";

            cardInner.style.animationPlayState = "paused";

            introScreen.classList.add("is-exiting");
            mainScreen.classList.add("is-visible");

            console.log("[KC INTRO] COMPLETE");

            setTimeout(() => {
                introScreen.remove();
            }, 1000);
        }

        /* ========================================
           START INTRO
        ======================================== */

        introScreen.classList.add("is-started");

        progressFrame = requestAnimationFrame(updateProgress);

        /* FIRST CARD CHANGE AT BACK SIDE */
        cardChangeTimer = setTimeout(changeCard, CARD_START_TIME + CARD_CHANGE_TIME);

        /* FINISH AT FIREWALL BACK SIDE */
        introFinishTimer = setTimeout(finishIntro, INTRO_DURATION);

        /* START ROTATION AFTER CARD FADE-IN */
        setTimeout(() => {
            if (isIntroFinished) return;

            cardInner.style.animationPlayState = "running";
        }, CARD_START_TIME);
    });
}
