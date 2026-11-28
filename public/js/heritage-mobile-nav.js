(function () {
    "use strict";

    function init() {
        if (document.querySelector(".vr-mobile-toggle")) return;

        const menu = Array.from(
            document.querySelectorAll("button, a")
        ).find(el => el.textContent.trim().toLowerCase() === "menu");

        const header = menu?.closest("header, nav, .navbar, .site-header")
            || document.querySelector("header");

        if (!header) {
            console.warn("VIRASAT: Header not found.");
            return;
        }

        const book = Array.from(
            header.querySelectorAll("button, a")
        ).find(el => /book a call/i.test(el.textContent));

        const brand = Array.from(
            header.querySelectorAll("a")
        ).find(el => /virasat/i.test(el.textContent) || el.querySelector("img"));

        if (!brand) {
            console.warn("VIRASAT: Brand not found.");
            return;
        }

        header.classList.add("vr-mobile-header");
        brand.classList.add("vr-mobile-brand");

        const originalLinks = Array.from(
            header.querySelectorAll("a")
        );

        if (menu) menu.classList.add("vr-mobile-original");
        if (book) book.classList.add("vr-mobile-original");

        originalLinks.forEach(link => {
            if (link !== brand && !brand.contains(link)) {
                link.classList.add("vr-mobile-original");
            }
        });

        const toggle = document.createElement("button");

        toggle.type = "button";
        toggle.className = "vr-mobile-toggle";
        toggle.setAttribute("aria-label", "Open navigation");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", "vr-mobile-navigation");

        toggle.innerHTML = "<span></span><span></span><span></span>";

        header.appendChild(toggle);

        const overlay = document.createElement("div");
        overlay.className = "vr-mobile-overlay";
        overlay.inert = true;

        overlay.innerHTML = `
            <div class="vr-mobile-panel"
                 id="vr-mobile-navigation"
                 role="dialog"
                 aria-modal="true"
                 aria-label="Virasat navigation">

                <div class="vr-mobile-panel-head">
                    <div class="vr-mobile-wordmark">VIRASAT.</div>
                    <button type="button"
                            class="vr-mobile-close"
                            aria-label="Close navigation">&times;</button>
                </div>

                <div class="vr-mobile-caption">
                    The Studio &middot; Est. 2026
                </div>

                <nav class="vr-mobile-links"
                     aria-label="Mobile navigation"></nav>

                <button type="button" class="vr-mobile-book">
                    Book a call &#8599;
                </button>

                <div class="vr-mobile-signature">
                    <span>&#10086;</span>
                    &#2325;&#2368;&#2352;&#2381;&#2340;&#2367;&#2307;
                    &#2360;&#2342;&#2376;&#2357;
                    &#2349;&#2357;&#2340;&#2369;
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        const panel = overlay.querySelector(".vr-mobile-panel");
        const close = overlay.querySelector(".vr-mobile-close");
        const links = overlay.querySelector(".vr-mobile-links");

        const items = [
            ["Home", "#home"],
            ["Our work", "#work"],
            ["Services", "#services"],
            ["Pricing", "#pricing"],
            ["About", "#about"],
            ["Contact", "#contact"]
        ];

        let previousOverflow = "";

        function openMenu() {
            previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            overlay.inert = false;
            overlay.classList.add("is-open");
            toggle.setAttribute("aria-expanded", "true");
            close.focus();
        }

        function closeMenu() {
            if (!overlay.classList.contains("is-open")) return;

            overlay.classList.remove("is-open");
            overlay.inert = true;
            document.body.style.overflow = previousOverflow;
            toggle.setAttribute("aria-expanded", "false");
            toggle.focus();
        }

        items.forEach(([label, fallback], index) => {
            const original = originalLinks.find(link => {
                const text = link.textContent.trim().toLowerCase();
                return text === label.toLowerCase()
                    || (label === "Our work" && text === "work");
            });

            const link = document.createElement("a");
            link.href = original?.getAttribute("href") || fallback;

            link.innerHTML = `
                <span class="vr-mobile-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>
                <span>${label}</span>
                <span class="vr-mobile-arrow">&#8599;</span>
            `;

            link.addEventListener("click", closeMenu);
            links.appendChild(link);
        });

        toggle.addEventListener("click", openMenu);
        close.addEventListener("click", closeMenu);

        overlay.addEventListener("click", event => {
            if (event.target === overlay) closeMenu();
        });

        overlay.querySelector(".vr-mobile-book")
            .addEventListener("click", () => {
                closeMenu();

                if (book) {
                    book.click();
                } else {
                    location.hash = "contact";
                }
            });

        document.addEventListener("keydown", event => {
            if (!overlay.classList.contains("is-open")) return;

            if (event.key === "Escape") closeMenu();

            if (event.key === "Tab") {
                const focusable = panel.querySelectorAll("a, button");
                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        window.matchMedia("(max-width: 1024px)")
            .addEventListener("change", event => {
                if (!event.matches) closeMenu();
            });

        console.log("VIRASAT: Heritage mobile navigation ready.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
