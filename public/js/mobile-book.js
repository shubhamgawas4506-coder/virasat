
(() => {
    "use strict";

    function findText(pattern) {
        return [...document.querySelectorAll(
            "h2,h3,h4,p,span,small,div,figcaption"
        )].find(el =>
            el.children.length === 0 &&
            pattern.test(el.textContent.trim())
        );
    }

    function commonParent(a, b) {
        let el = a;
        while (el && !el.contains(b)) {
            el = el.parentElement;
        }
        return el;
    }

    function childUnder(el, parent) {
        while (el && el.parentElement !== parent) {
            el = el.parentElement;
        }
        return el;
    }

    function setup() {
        const buttons = [...document.querySelectorAll(
            "button, [role='button'], a"
        )];

        const prev = buttons.find(el =>
            /\bPrevious\b/i.test(el.textContent)
        );

        const next = buttons.find(el =>
            /\bNext\b/i.test(el.textContent)
        );

        if (!prev || !next) {
            console.warn("VIRASAT: Book controls not found.");
            return;
        }

        const controls = commonParent(prev, next);

        if (controls && controls !== document.body) {
            controls.classList.add("vm-book-controls");
        }

        function fixArrows() {
            const previous = prev.textContent.trim();
            const following = next.textContent.trim();

            if (previous !== "\u2190 Previous") {
                prev.textContent = "\u2190 Previous";
            }

            if (following !== "Next \u2192") {
                next.textContent = "Next \u2192";
            }
        }

        function enhance() {
            fixArrows();

            const caption = findText(
                /^Creative concept collection$/i
            );

            const archive = findText(
                /^ARCHIVE\s*\/\s*\d+/i
            );

            if (!caption || !archive) return;

            const spread = commonParent(caption, archive);

            if (
                !spread ||
                spread === document.body ||
                spread.tagName === "MAIN" ||
                spread.tagName === "SECTION"
            ) return;

            const left = childUnder(caption, spread);
            const right = childUnder(archive, spread);

            if (!left || !right || left === right) return;

            if (
                left.contains(prev) ||
                right.contains(next)
            ) return;

            spread.classList.add("vm-book-content");

            left.classList.add("vm-book-page");
            right.classList.add("vm-book-page");

            caption.classList.add("vm-book-caption");

            let cover = spread.parentElement;

            if (
                !cover ||
                cover.contains(prev) ||
                cover.tagName === "SECTION" ||
                cover.tagName === "MAIN"
            ) {
                cover = spread;
            }

            cover.classList.add("vm-book");

            const candidates = [
                ...left.querySelectorAll(
                    "figure,img,div,[class*='visual'],[class*='art']"
                )
            ].filter(el => {
                const rect = el.getBoundingClientRect();
                return (
                    !el.contains(caption) &&
                    rect.height > 70 &&
                    rect.width > 100
                );
            });

            candidates.sort((a, b) =>
                b.offsetHeight - a.offsetHeight
            );

            if (candidates[0]) {
                candidates[0].classList.add("vm-book-art");
            }

            return spread;
        }

        function turn(direction) {
            requestAnimationFrame(() => {
                const spread = enhance();

                if (
                    !spread ||
                    !matchMedia("(max-width: 767px)").matches
                ) return;

                spread.classList.remove(
                    "vm-book-turn-next",
                    "vm-book-turn-prev"
                );

                void spread.offsetWidth;

                spread.classList.add(
                    direction === "next"
                    ? "vm-book-turn-next"
                    : "vm-book-turn-prev"
                );
            });

            setTimeout(enhance, 450);
        }

        prev.addEventListener("click", () => turn("prev"));
        next.addEventListener("click", () => turn("next"));

        enhance();

        window.addEventListener("load", enhance, {
            once: true
        });

        console.log("VIRASAT mobile book enhancement loaded.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setup);
    } else {
        setup();
    }
})();
