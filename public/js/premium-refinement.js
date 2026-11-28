(() => {
    "use strict";

    function createServicePicker(select) {

        if (select.dataset.vrEnhanced) return;

        if (select.multiple || select.size > 1) return;

        select.dataset.vrEnhanced = "true";

        const wrapper = document.createElement("div");
        wrapper.className = "vr-service-picker";

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "vr-service-trigger";
        trigger.setAttribute("aria-expanded", "false");
        trigger.setAttribute("aria-haspopup", "menu");
        trigger.setAttribute("aria-label", "Interested service");

        const label = document.createElement("span");

        const chevron = document.createElement("span");
        chevron.className = "vr-service-chevron";
        chevron.setAttribute("aria-hidden", "true");

        trigger.append(label, chevron);

        const menu = document.createElement("div");
        menu.className = "vr-service-menu";
        menu.setAttribute("role", "menu");
        menu.setAttribute("aria-label", "Choose a service");

        const roman = ["I", "II", "III", "IV", "V", "VI"];
        const buttons = [];

        function closeMenu(restoreFocus = false) {
            wrapper.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");

            if (restoreFocus) trigger.focus();
        }

        function openMenu() {
            wrapper.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");

            const selected = buttons[select.selectedIndex];

            if (selected && !selected.disabled) {
                selected.focus();
            } else {
                buttons.find(b => !b.disabled)?.focus();
            }
        }

        function syncSelection() {

            label.textContent =
                select.options[select.selectedIndex]?.textContent
                || "Choose your service";

            buttons.forEach((button, index) => {
                button.setAttribute(
                    "aria-checked",
                    String(index === select.selectedIndex)
                );
            });
        }

        Array.from(select.options).forEach((option, index) => {

            const button = document.createElement("button");
            button.type = "button";
            button.className = "vr-service-option";
            button.setAttribute("role", "menuitemradio");
            button.disabled = option.disabled;

            const number = document.createElement("span");
            number.className = "vr-option-number";
            number.textContent = roman[index] || "";

            const name = document.createElement("span");
            name.textContent = option.textContent;

            const check = document.createElement("span");
            check.className = "vr-option-check";
            check.textContent = "\u2713";
            check.setAttribute("aria-hidden", "true");

            button.append(number, name, check);

            button.addEventListener("click", () => {

                select.selectedIndex = index;

                select.dispatchEvent(
                    new Event("input", { bubbles: true })
                );

                select.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

                syncSelection();
                closeMenu(true);
            });

            buttons.push(button);
            menu.appendChild(button);
        });

        select.parentNode.insertBefore(wrapper, select);

        wrapper.append(select, trigger, menu);

        select.classList.add("vr-native-select");
        select.tabIndex = -1;

        trigger.addEventListener("click", () => {

            if (wrapper.classList.contains("is-open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        select.addEventListener("change", syncSelection);

        select.addEventListener("invalid", () => {
            trigger.focus();
        });

        select.form?.addEventListener("reset", () => {
            setTimeout(syncSelection, 0);
        });

        document.addEventListener("click", event => {
            if (!wrapper.contains(event.target)) closeMenu();
        });

        wrapper.addEventListener("focusout", event => {
            if (!wrapper.contains(event.relatedTarget)) {
                closeMenu();
            }
        });

        wrapper.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu(true);
                event.stopPropagation();
                return;
            }

            if (!["ArrowDown", "ArrowUp", "Home", "End"]
                .includes(event.key)) return;

            event.preventDefault();

            if (!wrapper.classList.contains("is-open")) {
                openMenu();
                return;
            }

            const enabled = buttons.filter(b => !b.disabled);

            if (!enabled.length) return;

            const current = enabled.indexOf(document.activeElement);

            let next = current;

            if (event.key === "ArrowDown") {
                next = (current + 1) % enabled.length;
            }

            if (event.key === "ArrowUp") {
                next = (current - 1 + enabled.length) % enabled.length;
            }

            if (event.key === "Home") next = 0;
            if (event.key === "End") next = enabled.length - 1;

            enabled[next]?.focus();
        });

        syncSelection();
    }

    function refineContact() {

        const paper = document.querySelector(".vcj-form-paper");

        if (!paper) return;

        paper.querySelectorAll("form select")
            .forEach(createServicePicker);

        paper.querySelectorAll("form h2, form h3, form h4")
            .forEach(heading => {

                if (/^a letter to virasat[.!]?$/i.test(
                    heading.textContent.trim()
                )) {
                    heading.classList.add(
                        "vr-redundant-contact-heading"
                    );
                }
            });
    }

    function removeLegacyServicePanel() {

        const section = document.querySelector(
            '#services, section[data-section="services"], .services-section'
        );

        if (!section) return;

        const candidates = section.querySelectorAll(
            "article, div, aside"
        );

        candidates.forEach(panel => {

            if (panel.closest(
                '[role="dialog"], dialog, [aria-modal="true"]'
            )) return;

            const heading = Array.from(panel.children).find(
                el => /^H[1-6]$/.test(el.tagName)
            );

            if (!heading) return;

            const text = panel.textContent.trim();

            if (
                /our expertise\s*\//i.test(text) &&
                /starting from/i.test(text) &&
                /discuss your project/i.test(text) &&
                text.length < 1500
            ) {
                panel.classList.add("vr-legacy-service-panel");
            }
        });
    }

    function refineModals() {

        document.querySelectorAll(
            '[role="dialog"], dialog, [aria-modal="true"]'
        ).forEach(dialog => {

            const text = dialog.textContent;

            if (
                !/studio collection/i.test(text) &&
                !/starting from/i.test(text)
            ) return;

            dialog.classList.add("vr-compact-modal");

            const brand = dialog.querySelector(
                '[class*="brand"], [class*="masthead"]'
            );

            brand?.classList.add("vr-modal-brand");

            const art = dialog.querySelector(
                '[class*="artwork"], [class*="illustration"], [class*="poster"]'
            );

            art?.classList.add("vr-modal-art");
        });
    }

    let scheduled = false;

    function refresh() {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            scheduled = false;

            refineContact();
            removeLegacyServicePanel();
            refineModals();
        });
    }

    function init() {

        refresh();

        const observer = new MutationObserver(refresh);

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();