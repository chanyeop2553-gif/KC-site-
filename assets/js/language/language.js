/* ========================================
   KC LANGUAGE SYSTEM
======================================== */

import { translations } from "./translations.js";

/* ========================================
   CONFIGURATION
======================================== */

const DEFAULT_LANGUAGE = "en";
const LANGUAGE_STORAGE_KEY = "kc-language";

/* ========================================
   LANGUAGE STATE
======================================== */

let currentLanguage = DEFAULT_LANGUAGE;

/* ========================================
   GET CURRENT LANGUAGE
======================================== */

export function getCurrentLanguage() {
    return currentLanguage;
}

/* ========================================
   TRANSLATION FUNCTION
======================================== */

export function t(key) {
    return translations[currentLanguage]?.[key] ?? translations[DEFAULT_LANGUAGE]?.[key] ?? key;
}

/* ========================================
   APPLY TRANSLATIONS
======================================== */

function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    // TEXT CONTENT
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.textContent = t(key);
    });

    // PLACEHOLDER
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = t(key);
    });

    // TITLE
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const key = element.dataset.i18nTitle;
        element.title = t(key);
    });

    // ARIA LABEL
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const key = element.dataset.i18nAriaLabel;
        element.setAttribute("aria-label", t(key));
    });

    // LANGUAGE BUTTON STATE
    document.querySelectorAll("[data-language]").forEach((button) => {
        const isActive = button.dataset.language === currentLanguage;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

/* ========================================
   CHANGE LANGUAGE
======================================== */

export function setLanguage(language) {
    if (!translations[language]) {
        console.warn(`[KC LANGUAGE] Unsupported language: ${language}`);
        return;
    }

    currentLanguage = language;

    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
        console.warn("[KC LANGUAGE] Unable to save language preference.", error);
    }

    applyTranslations();

    window.dispatchEvent(
        new CustomEvent("kc:language-change", {
            detail: { language },
        }),
    );

    console.log(`[KC LANGUAGE] LANGUAGE CHANGED: ${language.toUpperCase()}`);
}

/* ========================================
   INITIALIZE LANGUAGE
======================================== */

export function initLanguage() {
    let savedLanguage = DEFAULT_LANGUAGE;

    try {
        savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) || DEFAULT_LANGUAGE;
    } catch (error) {
        console.warn("[KC LANGUAGE] Unable to read saved language.", error);
    }

    if (!translations[savedLanguage]) {
        savedLanguage = DEFAULT_LANGUAGE;
    }

    // LANGUAGE BUTTON EVENTS
    document.addEventListener("click", (event) => {
        const button = event.target.closest("[data-language]");

        if (!button) return;

        const language = button.dataset.language;
        setLanguage(language);
    });

    currentLanguage = savedLanguage;
    applyTranslations();

    console.log(`[KC LANGUAGE] INITIALIZED: ${currentLanguage.toUpperCase()}`);
}
