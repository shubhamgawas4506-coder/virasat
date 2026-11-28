(() => {
    "use strict";

    function fixDropdown() {

        const paper = document.querySelector(".vcj-form-paper");

        if (!paper) return;

        const picker = paper.querySelector(".vr-service-picker");

        if (!picker) return;

        const native = picker.querySelector("select");

        if (!native) return;

        const names = Array.from(native.options)
            .map(option => option.textContent.trim().toLowerCase())
            .filter(Boolean);

        const candidates = paper.querySelectorAll(
            'button, [role="combobox"], [role="listbox"], select'
        );

        candidates.forEach(element => {

            if (picker.contains(element)) return;

            if (element.contains(picker)) return;

            if (element.type === "submit") return;

            const text = element.textContent
                .trim()
                .toLowerCase();

            const label = (
                element.getAttribute("aria-label") || ""
            ).toLowerCase();

            const isServiceSelector =
                names.includes(text) ||
                label.includes("interested service") ||
                label.includes("choose a service");

            if (isServiceSelector) {
                element.classList.add("vr-duplicate-selector");
            }
        });

        paper.querySelectorAll("select").forEach(select => {

            if (select === native) return;

            const options = Array.from(select.options)
                .map(option => option.textContent.trim().toLowerCase());

            if (
                options.length === names.length &&
                options.every((name, i) => name === names[i])
            ) {
                select.classList.add("vr-duplicate-selector");
                select.disabled = true;
            }
        });
    }

    function refineFooter() {

        const footer = document.querySelector("footer");

        if (!footer) return;

        if (footer.dataset.signatureRefined === "true") return;

        const matches = Array.from(
            footer.querySelectorAll("div, span, p, h1, h2, h3")
        ).filter(element => {

            if (element.children.length > 0) return false;

            return /^virasat\.?$/i.test(
                element.textContent.trim()
            );
        });

        if (!matches.length) return;

        const signature = matches.sort((a, b) => {
            return parseFloat(getComputedStyle(b).fontSize) -
                   parseFloat(getComputedStyle(a).fontSize);
        })[0];

        footer.dataset.signatureRefined = "true";

        signature.classList.add("vr-footer-signature");

        const ornament = document.createElement("div");

        ornament.className = "vr-footer-ornament";

        ornament.setAttribute("aria-hidden", "true");

        ornament.innerHTML = `
            <svg viewBox="0 0 40 40"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1">
                <path d="M20 2 L26 14 L38 20 L26 26
                         L20 38 L14 26 L2 20 L14 14 Z"/>
                <path d="M20 9 L31 20 L20 31 L9 20 Z"/>
                <circle cx="20" cy="20" r="4"/>
            </svg>
        `;

        const caption = document.createElement("p");

        caption.className = "vr-footer-caption";

        caption.textContent =
            "Rooted in heritage. Designed for tomorrow.";

        signature.insertAdjacentElement("afterend", ornament);

        ornament.insertAdjacentElement("afterend", caption);

        const bottom = Array.from(
            footer.querySelectorAll("div, section")
        ).find(element => {

            return element.textContent.includes("All rights reserved") &&
                   element.textContent.trim().length < 200;
        });

        bottom?.classList.add("vr-footer-bottom");
    }

    let queued = false;

    function refresh() {

        if (queued) return;

        queued = true;

        requestAnimationFrame(() => {

            queued = false;

            fixDropdown();
            refineFooter();
        });
    }

    function init() {

        refresh();

        const observer = new MutationObserver(refresh);

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        window.addEventListener("load", refresh, {
            once: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();