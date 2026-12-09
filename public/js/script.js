"use strict";

const config = {
    email: "",
    booking30: "",
    booking60: "",
    logo: "assets/logo.jpg",
    heroImage: ""
};

const services = [
    {
        name: "Website Development",
        price: 3999,
        symbol: "I",
        color: "#654331",
        description: "Distinctive responsive websites designed around your business and audience."
    },
    {
        name: "Portfolio Design",
        price: 2000,
        symbol: "II",
        color: "#484b39",
        description: "Basic portfolios from ₹2,000 and advanced portfolios from ₹4,000."
    },
    {
        name: "Data Analysis",
        price: 1499,
        symbol: "III",
        color: "#66543d",
        description: "Excel-based data cleaning, analysis, reporting and visual insights."
    },
    {
        name: "Brand Identity",
        price: 1000,
        symbol: "IV",
        color: "#554039",
        description: "Logo design and distinctive visual foundations for emerging brands."
    },
    {
        name: "Reputation Engine",
        price: 999,
        symbol: "V",
        color: "#3c4a45",
        description: "Google Business Profile optimization and ethical review-management guidance."
    },
    {
        name: "Launch Pad 360",
        price: 7999,
        symbol: "VI",
        color: "#725037",
        description: "A coordinated digital launch combining design, web presence and brand identity."
    }
];

const money = value => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
}).format(value);

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const entrance = $("#entrance");

function showPage(initial = false) {
    const requested = location.hash.slice(1) || "home";
    const pages = $$(".page");
    const page = pages.find(item => item.id === requested) || $("#home");

    pages.forEach(item => item.classList.toggle("active", item === page));

    $$("nav a").forEach(link => {
        const active = link.hash === "#" + page.id;
        link.classList.toggle("active", active);

        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });

    document.title = page.id === "home"
        ? "VIRASAT — Built to Endure."
        : page.id.charAt(0).toUpperCase() + page.id.slice(1) + " — VIRASAT";

    window.scrollTo(0, 0);

    $("#navigation").classList.remove("expanded");
    $(".menu-toggle").setAttribute("aria-expanded", "false");

    if (!initial && !reducedMotion) {
        page.animate(
            [
                { opacity: 0, transform: "translateY(8px)" },
                { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 260, easing: "ease-out" }
        );
    }
}

window.addEventListener("hashchange", () => showPage());

showPage(true);




$(".menu-toggle").addEventListener("click", event => {
    const expanded = $("#navigation").classList.toggle("expanded");
    event.currentTarget.setAttribute("aria-expanded", String(expanded));
});

$("#home-services").innerHTML = services.map((service, index) => `
    <article>
        <span>0${index + 1}</span>
        <h3>${service.name}</h3>
        <a href="#services" data-service="${index}">Explore ↗</a>
    </article>
`).join("");

$("#service-chapters").innerHTML = services.map((service, index) => `
    <button class="chapter"
        style="--chapter-color:${service.color}"
        data-service="${index}"
        aria-pressed="false">
        <span>CHAPTER ${service.symbol}</span>
        <span class="symbol">${service.symbol}</span>
        <strong>${service.name}</strong>
        <span>Discover ↗</span>
    </button>
`).join("");

function selectService(index) {
    const service = services[index];
    if (!service) return;

    $$(".chapter").forEach((chapter, i) => {
        chapter.classList.toggle("selected", i === index);
        chapter.setAttribute("aria-pressed", String(i === index));
    });

    $("#service-detail").innerHTML = `
        <span class="eyebrow">Our expertise / ${service.symbol}</span>
        <h2>${service.name}</h2>
        <p>${service.description}</p>
        <p>Starting from <strong>${money(service.price)}</strong></p>
        <button class="button" data-book>Discuss your project ↗</button>
    `;
}

selectService(0);

const pricing = [
    { name: "Brand Identity", price: 1000 },
    { name: "Reputation Engine", price: 999 },
    { name: "Basic Portfolio", price: 2000 },
    { name: "Data Analysis", price: 1499 },
    { name: "Advanced Portfolio", price: 4000 },
    { name: "Website Development", price: 3999 },
    { name: "Launch Pad 360", price: 7999 }
];

$("#pricing-list").innerHTML = pricing.map((item, index) => `
    <article>
        <span>0${index + 1}</span>
        <div><h3>${item.name}</h3><p>Customized to your requirements.</p></div>
        <div class="price"><small>Starting from</small>${money(item.price)}</div>
        <button class="button" data-book>Get a quote ↗</button>
    </article>
`).join("");

$("#contact-service").innerHTML = services.map(service =>
    `<option>${service.name}</option>`
).join("");

const concepts = [
    {
        title: "Digital identities.",
        description: "An exploration of editorial typography, responsive layouts and distinctive digital experiences.",
        symbol: "V."
    },
    {
        title: "Brands with character.",
        description: "A study of visual identity, heritage-inspired geometry and meaningful brand expression.",
        symbol: "✦"
    },
    {
        title: "Clarity through data.",
        description: "An exploration of clean information design and accessible analytical reporting.",
        symbol: "III"
    }
];

let bookIndex = 0;
let turning = false;

function renderBook() {
    const item = concepts[bookIndex];

    $("#book-title").textContent = item.title;
    $("#book-description").textContent = item.description;
    $("#book-art").textContent = item.symbol;
    $("#book-number").textContent = "ARCHIVE / 0" + (bookIndex + 1);
    $("#book-counter").textContent = `${bookIndex + 1} / ${concepts.length}`;

    $("#previous").disabled = bookIndex === 0;
    $("#next").disabled = bookIndex === concepts.length - 1;
}

async function turnBook(direction) {
    const target = bookIndex + direction;

    if (turning || target < 0 || target >= concepts.length) return;

    turning = true;

    const page = $("#book-page");

    try {
        if (!reducedMotion) {
            await page.animate(
                [
                    { transform: "rotateY(0deg)", opacity: 1 },
                    { transform: "rotateY(-75deg)", opacity: .15 }
                ],
                { duration: 220, easing: "ease-in", fill: "forwards" }
            ).finished;
        }

        bookIndex = target;
        page.getAnimations().forEach(animation => animation.cancel());
        renderBook();

        if (!reducedMotion) {
            await page.animate(
                [
                    { transform: "rotateY(-65deg)", opacity: .15 },
                    { transform: "rotateY(0deg)", opacity: 1 }
                ],
                { duration: 280, easing: "ease-out" }
            ).finished;
        }
    } finally {
        turning = false;
    }
}

renderBook();

$("#previous").addEventListener("click", () => turnBook(-1));
$("#next").addEventListener("click", () => turnBook(1));

const booking = $("#booking");

document.addEventListener("click", event => {
    const service = event.target.closest("[data-service]");
    const book = event.target.closest("[data-book]");

    if (service) selectService(Number(service.dataset.service));

    if (book) {
        $("#booking-status").textContent = "";
        if (!booking.open) booking.showModal();
    }
});

$(".close-dialog").addEventListener("click", () => booking.close());

booking.addEventListener("click", event => {
    if (event.target === booking) {
        const rect = booking.getBoundingClientRect();
        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) booking.close();
    }
});

$$("[data-duration]").forEach(button => {
    button.addEventListener("click", () => {
        const url = button.dataset.duration === "30"
            ? config.booking30
            : config.booking60;

        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        } else {
            $("#booking-status").textContent =
                "Online scheduling is not configured yet. Please use our contact page.";
        }
    });
});

$("#contact-form").addEventListener("submit", async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById("contact-status");

    if (form.dataset.sending === "true") return;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const token = data.get("cf-turnstile-response");

    if (!token) {
        status.textContent =
            "Please complete the security verification.";
        status.style.color = "#a13b32";
        return;
    }

    const originalText = button.textContent;

    form.dataset.sending = "true";
    button.disabled = true;
    button.textContent = "Sealing your letter...";

    status.textContent = "Delivering your correspondence...";
    status.style.color = "#78654d";

    const controller = new AbortController();

    const timeout = setTimeout(
        () => controller.abort(),
        30000
    );

    try {

        const response = await fetch(
            "https://virasat-contact.virasatstudios.workers.dev",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: data.get("name"),
                    email: data.get("email"),
                    service: data.get("service"),
                    message: data.get("message"),
                    website: data.get("website") || "",
                    token: token
                }),
                signal: controller.signal
            }
        );

        const result = await response.json();

        if (!response.ok || result.success !== true) {
            throw new Error(
                result.message || "Submission failed."
            );
        }

        status.textContent =
            "Your letter has been sent successfully. We look forward to connecting with you.";

        status.style.color = "#386641";

        form.reset();

        console.info("VIRASAT: Enquiry accepted.");

    } catch (error) {

        status.textContent =
            error.name === "AbortError"
                ? "Delivery timed out. Please try again."
                : error.message === "Failed to fetch"
                    ? "Connection unavailable. Please try again."
                    : error.message;

        status.style.color = "#a13b32";

    } finally {

        clearTimeout(timeout);

        form.dataset.sending = "false";
        button.disabled = false;
        button.textContent = originalText;

        if (window.turnstile) {
            try {
                window.turnstile.reset(
                    "#virasat-turnstile"
                );
            } catch (_) {}
        }
    }
});

if (!reducedMotion && matchMedia("(pointer:fine)").matches) {
    const hero = $(".hero");

    hero.addEventListener("pointermove", event => {
        const rect = hero.getBoundingClientRect();

        hero.style.setProperty(
            "--mx",
            ((event.clientX - rect.left) / rect.width - .5) * 24 + "px"
        );

        hero.style.setProperty(
            "--my",
            ((event.clientY - rect.top) / rect.height - .5) * 24 + "px"
        );
    });

    hero.addEventListener("pointerleave", () => {
        hero.style.setProperty("--mx", "0px");
        hero.style.setProperty("--my", "0px");
    });
}

$$("[data-logo]").forEach(img => {
    if (config.logo) img.src = config.logo;
    else img.hidden = true;
});

if (config.heroImage) {
    $(".hero").style.setProperty(
        "--hero-image",
        `url("${config.heroImage}")`
    );
    $(".hero").classList.add("has-image");
}

$("#year").textContent = new Date().getFullYear();






/* VIRASAT ASSETS V6 START */

(function () {
    const hero = document.querySelector(".hero");

    const candidates = [
        "assets/images/palace.svg"
    ];

    function loadArchitecture(index) {
        if (!hero || index >= candidates.length) return;

        const image = new Image();

        image.onload = function () {
            hero.style.setProperty(
                "--hero-image",
                'url("' + candidates[index] + '")'
            );

            hero.classList.add("has-image");
        };

        image.onerror = function () {
            loadArchitecture(index + 1);
        };

        image.src = candidates[index];
    }

    loadArchitecture(0);

    const availableChapterImages = new Set([]);
    const chapterImages = [
        "chapter-01.webp",
        "chapter-02.webp",
        "chapter-03.webp",
        "chapter-04.webp",
        "chapter-05.webp",
        "chapter-06.webp"
    ];

    document.querySelectorAll(".chapter").forEach(
        function (chapter, index) {
            const path = "assets/images/" + chapterImages[index];

            // Skip optional images that are not installed.
            if (!availableChapterImages.has(chapterImages[index])) return;

            const image = new Image();

            image.onload = function () {
                chapter.style.setProperty(
                    "--chapter-image",
                    'url("' + path + '")'
                );

                chapter.classList.add("has-art");
            };

            image.src = path;
        }
    );
})();

/* VIRASAT ASSETS V6 END */


/* VIRASAT BOOK V6 START */

(function () {
    const book = document.querySelector(".book");
    const scene = document.querySelector(".book-scene");

    if (!book || !scene) return;

    if (
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !matchMedia("(pointer: fine)").matches
    ) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    function render() {
        book.style.transform =
            "rotateX(" + x + "deg) " +
            "rotateY(" + y + "deg) " +
            "translate3d(0,-4px,0)";

        frame = 0;
    }

    scene.addEventListener("pointermove", function (event) {
        const rect = scene.getBoundingClientRect();

        x = -(
            (event.clientY - rect.top) /
            rect.height - .5
        ) * 6;

        y = (
            (event.clientX - rect.left) /
            rect.width - .5
        ) * 8;

        if (!frame) {
            frame = requestAnimationFrame(render);
        }
    });

    scene.addEventListener("pointerleave", function () {
        if (frame) cancelAnimationFrame(frame);

        frame = 0;
        book.style.transform =
            "rotateX(3deg) rotateY(0deg)";
    });

    document.addEventListener("keydown", function (event) {
        const work = document.querySelector("#work");

        if (!work || !work.classList.contains("active")) {
            return;
        }

        if (
            event.target.matches(
                "input, textarea, select, button"
            )
        ) return;

        if (event.key === "ArrowRight") {
            document.querySelector("#next")?.click();
        }

        if (event.key === "ArrowLeft") {
            document.querySelector("#previous")?.click();
        }
    });
})();

/* VIRASAT BOOK V6 END */


/* VIRASAT ENTRANCE V6 START */

(function () {
    const screen = document.querySelector("#entrance");

    if (!screen) return;

    const reduced = matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let running = false;

    function playEntrance(initial) {
        if (running || reduced) {
            if (reduced) screen.hidden = true;
            return;
        }

        running = true;

        screen.hidden = false;
        screen.classList.remove("open");

        document.body.classList.add("entrance-lock");

        const mark = screen.querySelector(".entrance-brand");
        const logo = mark.querySelector("img");
        const heading = mark.querySelector("h2");
        const motto = mark.querySelector("p");

        [logo, heading, motto].forEach(function (element) {
            if (!element) return;

            element.getAnimations().forEach(
                animation => animation.cancel()
            );
        });

        function reveal(element, delay) {
            if (!element) return;

            element.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate3d(0,8px,0)"
                    },
                    {
                        opacity: 1,
                        transform: "translate3d(0,0,0)"
                    }
                ],
                {
                    duration: 300,
                    delay: delay,
                    fill: "both",
                    easing: "cubic-bezier(.22,1,.36,1)"
                }
            );
        }

        reveal(logo, 0);
        reveal(heading, 100);
        reveal(motto, 220);

        const hold = initial ? 1050 : 650;

        setTimeout(function () {
            screen.classList.add("open");
        }, hold);

        setTimeout(function () {
            screen.hidden = true;

            document.body.classList.remove(
                "entrance-lock"
            );

            running = false;
        }, hold + 750);
    }

    playEntrance(true);

    window.addEventListener("hashchange", function () {
        playEntrance(false);
    });
})();

/* VIRASAT ENTRANCE V6 END */
