
(function () {
    function applyHeritageBackground() {
        const heading = Array.from(
            document.querySelectorAll("h1")
        ).find(element =>
            /ideas\s+become/i.test(element.textContent)
        );

        const hero = heading?.closest("section")
            || heading?.closest(".hero")
            || document.querySelector("section#home")
            || document.querySelector(".hero");

        if (!hero) {
            console.warn("VIRASAT: Hero section not found.");
            return;
        }

        hero.classList.add("vr-cinematic-hero");

        console.info("VIRASAT: Heritage background applied.");
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            applyHeritageBackground
        );
    } else {
        applyHeritageBackground();
    }
})();
