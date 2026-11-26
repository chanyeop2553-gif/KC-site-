/* ========================================
   KC DUELIST NETWORK
   GLOBAL MODAL SYSTEM
======================================== */
import { t } from "../language/language.js";

let modalElement = null;
let modalResolve = null;

export function initModal() {
    if (modalElement) return;

    modalElement = document.createElement("div");
    modalElement.id = "kc-global-modal";
    modalElement.className = "kc-modal";
    modalElement.setAttribute("aria-hidden", "true");

    modalElement.innerHTML = `
        <div class="kc-modal-backdrop" data-modal-close></div>

        <section
            class="kc-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kc-modal-title"
        >
            <button
                type="button"
                class="kc-modal-close"
                data-modal-close
                aria-label="Close"
            >
                &times;
            </button>

            <div class="kc-modal-content">
                <span class="kc-modal-eyebrow">
                    KC DUELIST NETWORK
                </span>

                <h2 id="kc-modal-title"></h2>

                <p
                    id="kc-modal-description"
                    class="kc-modal-description"
                ></p>

                <div id="kc-modal-body"></div>

                <div class="kc-modal-actions">
                    <button
                        type="button"
                        class="kc-modal-button kc-modal-cancel"
                        data-modal-cancel
                    ></button>

                    <button
                        type="button"
                        class="kc-modal-button kc-modal-confirm"
                        data-modal-confirm
                    ></button>
                </div>
            </div>
        </section>
    `;

    document.body.appendChild(modalElement);

    modalElement.addEventListener("click", (event) => {
        if (event.target.closest("[data-modal-close]")) {
            closeModal(null);
        }

        if (event.target.closest("[data-modal-cancel]")) {
            closeModal(null);
        }

        if (event.target.closest("[data-modal-confirm]")) {
            const input = modalElement.querySelector("#kc-modal-input");

            if (input) {
                const value = input.value.trim();

                if (!value) {
                    input.focus();
                    return;
                }

                closeModal(value);
                return;
            }

            closeModal(true);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!modalElement.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeModal(null);
        }

        if (event.key === "Enter") {
            const input = modalElement.querySelector("#kc-modal-input");

            if (input && document.activeElement === input) {
                event.preventDefault();

                modalElement.querySelector("[data-modal-confirm]")?.click();
            }
        }
    });

    document.addEventListener("kc:language-change", () => {
        if (modalElement.classList.contains("active")) {
            updateModalLanguage();
        }
    });
}

function updateModalLanguage() {
    if (!modalElement) return;

    const cancelButton = modalElement.querySelector("[data-modal-cancel]");

    const closeButton = modalElement.querySelector(".kc-modal-close");

    if (cancelButton) cancelButton.textContent = t("cancel");
    if (closeButton) closeButton.setAttribute("aria-label", t("close"));
}

export function openInputModal({
    title,
    description,
    value = "",
    placeholder = "",
    confirmText,
    maxLength = 40,
}) {
    return new Promise((resolve) => {
        if (modalElement?.classList.contains("active")) {
            closeModal(null);
        }

        if (!modalElement) initModal();

        modalResolve = resolve;

        const body = modalElement.querySelector("#kc-modal-body");

        modalElement.querySelector("#kc-modal-title").textContent = title;
        modalElement.querySelector("#kc-modal-description").textContent = description;

        body.innerHTML = `
            <label class="kc-modal-input-label" for="kc-modal-input">
                ${escapeHTML(t("deckNameLabel"))}
            </label>

            <input
                id="kc-modal-input"
                class="kc-modal-input"
                type="text"
                maxlength="${maxLength}"
                placeholder="${escapeHTML(placeholder)}"
                autocomplete="off"
            />
        `;

        const input = body.querySelector("#kc-modal-input");
        input.value = value;

        modalElement.querySelector("[data-modal-cancel]").textContent = t("cancel");

        modalElement.querySelector("[data-modal-confirm]").textContent =
            confirmText || t("confirmAction");

        showModal();

        requestAnimationFrame(() => {
            input.focus();
            input.select();
        });
    });
}

export function openConfirmModal({ title, description, confirmText }) {
    return new Promise((resolve) => {
        if (modalElement?.classList.contains("active")) {
            closeModal(null);
        }

        if (!modalElement) initModal();

        modalResolve = resolve;

        modalElement.querySelector("#kc-modal-title").textContent = title;
        modalElement.querySelector("#kc-modal-description").textContent = description;

        modalElement.querySelector("#kc-modal-body").innerHTML = "";

        modalElement.querySelector("[data-modal-cancel]").textContent = t("cancel");

        modalElement.querySelector("[data-modal-confirm]").textContent =
            confirmText || t("confirmAction");

        showModal();
    });
}

function showModal() {
    modalElement.classList.add("active");
    modalElement.setAttribute("aria-hidden", "false");
    document.body.classList.add("kc-modal-open");
}

export function closeModal(result = null) {
    if (!modalElement) return;

    modalElement.classList.remove("active");
    modalElement.setAttribute("aria-hidden", "true");
    document.body.classList.remove("kc-modal-open");

    if (modalResolve) {
        modalResolve(result);
        modalResolve = null;
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return entities[character];
    });
}
