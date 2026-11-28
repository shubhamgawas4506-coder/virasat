
(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let busy = false;
    let bypass = false;
    let startX = 0;
    let startY = 0;

    function findControls() {
        const buttons = [...document.querySelectorAll(
            "button, [role='button']"
        )];

        const next = buttons.find(
            b => /\bnext\b/i.test(b.textContent)
        );

        const previous = buttons.find(
            b => /\bprevious\b/i.test(b.textContent)
        );

        if (!next || !previous) return null;

        const section = next.closest("section");

        if (!section || !section.contains(previous)) {
            return null;
        }

        const candidates = [...section.querySelectorAll(
            "[class*='book'], [class*='journal']"
        )];

        const book = candidates.find(el =>
            el.getBoundingClientRect().width > 150 &&
            el.getBoundingClientRect().height > 200 &&
            /ARCHIVE/i.test(el.textContent) &&
            !el.contains(next) &&
            !el.contains(previous)
        );

        if (!book) return null;

        return { next, previous, book };
    }

    function animate(el, frames, duration) {
        return el.animate(frames, {
            duration,
            easing: "cubic-bezier(.22,1,.36,1)",
            fill: "both"
        });
    }

    async function slide(button, direction) {
        if (busy || button.disabled ||
            button.getAttribute("aria-disabled") === "true") {
            return;
        }

        const controls = findControls();

        if (!controls) return;

        busy = true;

        const book = controls.book;

        book.classList.add(
            "virasat-mobile-archive",
            "vc-sliding"
        );

        let outgoing;
        let incoming;

        try {
            if (!reduced.matches) {
                outgoing = animate(book, [
                    {
                        transform: "translateX(0)",
                        opacity: 1
                    },
                    {
                        transform:
                            `translateX(${-direction * 45}px)`,
                        opacity: 0
                    }
                ], 160);

                await outgoing.finished;
            }

            bypass = true;
            button.click();
            bypass = false;

            await new Promise(resolve =>
                setTimeout(resolve, 100)
            );

            const updated = findControls();
            const newBook = updated ? updated.book : book;

            newBook.classList.add(
                "virasat-mobile-archive"
            );

            if (outgoing) outgoing.cancel();

            if (!reduced.matches) {
                incoming = animate(newBook, [
                    {
                        transform:
                            `translateX(${direction * 55}px)`,
                        opacity: 0
                    },
                    {
                        transform: "translateX(0)",
                        opacity: 1
                    }
                ], 360);

                await incoming.finished;
                incoming.cancel();
            }

        } finally {
            bypass = false;
            busy = false;

            book.classList.remove("vc-sliding");

            if (outgoing) outgoing.cancel();
            if (incoming) incoming.cancel();
        }
    }

    document.addEventListener("click", event => {
        if (!mobile.matches || bypass) return;

        const controls = findControls();

        if (!controls) return;

        const button = event.target.closest(
            "button, [role='button']"
        );

        if (
            button !== controls.next &&
            button !== controls.previous
        ) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        slide(
            button,
            button === controls.next ? 1 : -1
        );

    }, true);

    document.addEventListener("touchstart", event => {
        if (!mobile.matches) return;

        const controls = findControls();

        if (!controls ||
            !controls.book.contains(event.target)) return;

        startX = event.changedTouches[0].clientX;
        startY = event.changedTouches[0].clientY;

    }, { passive: true });

    document.addEventListener("touchend", event => {
        if (!mobile.matches || busy) return;

        const controls = findControls();

        if (!controls ||
            !controls.book.contains(event.target)) return;

        const dx =
            event.changedTouches[0].clientX - startX;

        const dy =
            event.changedTouches[0].clientY - startY;

        if (
            Math.abs(dx) < 65 ||
            Math.abs(dx) < Math.abs(dy) * 1.5
        ) return;

        slide(
            dx < 0 ? controls.next : controls.previous,
            dx < 0 ? 1 : -1
        );

    }, { passive: true });

    function init() {
        const controls = findControls();

        if (controls) {
            controls.book.classList.toggle(
                "virasat-mobile-archive",
                mobile.matches
            );
        }
    }

    window.addEventListener("resize", init);

    window.addEventListener("load", () => {
        init();
        setTimeout(init, 500);
        setTimeout(init, 1500);
    });

})();
