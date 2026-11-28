
(() => {
    "use strict";

    function updateArchive() {
        const heading = [...document.querySelectorAll(
            "h1,h2,h3,h4"
        )].find(el =>
            /^(Digital identities\.?|Nevsity\.?)$/i.test(
                el.textContent.trim()
            )
        );

        if (!heading) return;

        const right = heading.parentElement;

        let book = right.parentElement;

        while (book && book !== document.body) {
            if (book.textContent.includes(
                "Creative concept collection"
            ) || book.querySelector(".va-nevsity-image")) {
                break;
            }
            book = book.parentElement;
        }

        if (!book || book === document.body) return;

        heading.textContent = "Nevsity.";

        const description = [...right.querySelectorAll("p")]
            .find(el =>
                el.textContent.includes("An exploration") ||
                el.classList.contains("va-nevsity-description")
            );

        if (description) {
            description.classList.add("va-nevsity-description");
            description.textContent =
                "An intelligent automated machine learning platform " +
                "that simplifies data preparation, model training, " +
                "evaluation and experimentation through a refined " +
                "digital experience.";
        }

        if (!right.querySelector(".va-nevsity-category")) {
            const category = document.createElement("span");

            category.className = "va-nevsity-category";
            category.textContent =
                "AUTOMATED MACHINE LEARNING PLATFORM";

            heading.after(category);
        }

        const caption = [...book.querySelectorAll(
            "p,span,figcaption,small"
        )].find(el =>
            el.textContent.trim() ===
                "Creative concept collection"
        );

        const artwork = [...book.querySelectorAll("*")]
            .find(el =>
                el.children.length === 0 &&
                el.textContent.trim() === "V."
            );

        if (artwork && !book.querySelector(".va-nevsity-image")) {
            const frame = artwork.parentElement;

            const link = document.createElement("a");
            link.href = "https://nevsity.in";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "va-nevsity-art-link";

            const image = document.createElement("img");

            image.src = "assets/work/w1.png";
            image.alt = "Nevsity machine learning platform";
            image.className = "va-nevsity-image";
            image.decoding = "async";

            link.appendChild(image);

            artwork.replaceWith(link);
            frame.classList.add("va-nevsity-art");
        }

        if (caption) {
            caption.textContent =
                "Nevsity - Digital product showcase";
        }

        const note = [...right.querySelectorAll(
            "p,span,small"
        )].find(el =>
            el.children.length === 0 &&
            el.textContent.includes("Studio concept")
        );

        if (note) {
            note.textContent =
                "Product design / Web development / AI & ML";
        }

        if (!right.querySelector(".va-nevsity-link")) {
            const visit = document.createElement("a");

            visit.className = "va-nevsity-link";
            visit.href = "https://nevsity.in";
            visit.target = "_blank";
            visit.rel = "noopener noreferrer";

            visit.textContent =
                "Explore live website \u2197";

            right.appendChild(visit);
        }
    }

    function init() {
        updateArchive();

        let scheduled = false;

        const observer = new MutationObserver(() => {
            if (scheduled) return;

            scheduled = true;

            requestAnimationFrame(() => {
                scheduled = false;
                observer.disconnect();

                updateArchive();

                observer.observe(document.body, {
                    childList: true,
                    subtree: true,
                    characterData: true
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
