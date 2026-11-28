
(function () {
    function repairBackground() {

        const headings = [...document.querySelectorAll("h1,h2,h3")];

        const homeHeading = headings.find(el =>
            /Ideas\s+become/i.test(el.textContent)
        );

        const serviceHeading = headings.find(el =>
            /Six\s+disciplines/i.test(el.textContent)
        );

        if (!homeHeading || !serviceHeading) {
            console.warn("VIRASAT: Required headings not found.");
            return;
        }

        const home = homeHeading.closest("section")
            || homeHeading.closest("#home");

        const services = serviceHeading.closest("section")
            || serviceHeading.closest("#services");

        if (!home || !services || home === services) {
            console.warn("VIRASAT: Section detection failed.");
            return;
        }

        home.classList.add("vr-home-background-only");
        services.classList.add("vr-services-restored");

        const nodes = [services, ...services.querySelectorAll("*")];

        nodes.forEach(el => {

            const background = getComputedStyle(el).backgroundImage;

            if (/bg1?\.jpg/i.test(background)) {
                el.style.setProperty(
                    "background-image", "none", "important"
                );
            }

            el.classList.remove("vr-cinematic-hero");

            ["::before", "::after"].forEach(pseudo => {

                const bg = getComputedStyle(el, pseudo).backgroundImage;

                if (/bg1?\.jpg/i.test(bg)) {
                    el.classList.add(
                        pseudo === "::before"
                            ? "vr-remove-bg-before"
                            : "vr-remove-bg-after"
                    );
                }
            });
        });

        services.style.setProperty(
            "background", "#1c1915", "important"
        );

        console.log("VIRASAT: Services background restored.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", repairBackground);
    } else {
        repairBackground();
    }

    window.addEventListener("load", repairBackground);
})();
