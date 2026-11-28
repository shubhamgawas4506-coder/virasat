
document.addEventListener("DOMContentLoaded", function () {
    const home = document.querySelector("#home")
        || document.querySelector(".hero");

    document.querySelectorAll(".vr-cinematic-hero").forEach(el => {
        if (el !== home && !(home && home.contains(el))) {
            el.classList.remove("vr-cinematic-hero");
        }
    });

    if (home) {
        home.classList.add("vr-cinematic-hero");
    }
});
