
document.addEventListener("DOMContentLoaded", function () {
    const hero = document.querySelector(".vr-cinematic-hero")
        || document.querySelector("#home")
        || document.querySelector(".hero");

    if (!hero) return;

    const elements = hero.querySelectorAll("*");

    for (const element of elements) {
        if (
            element.children.length === 3 &&
            element.textContent.includes("EST. 2026") &&
            element.textContent.includes("DESIGN") &&
            element.children[1].textContent.includes("भवतु")
        ) {
            element.classList.add("vr-hero-meta-centered");
            break;
        }
    }
});
