(() => {
    "use strict";

    function initRoyalServices() {
        if (document.querySelector(".vrs-overlay")) return;

        const services = [
            {
                name: "Website Development",
                aliases: ["website development", "website building"],
                roman: "I",
                price: 3999,
                description:
                    "A distinctive digital presence, crafted with thoughtful design, modern technology and attention to every detail.",
                features: [
                    "Custom website design and development",
                    "Mobile, tablet and desktop compatibility",
                    "Essential search engine optimisation",
                    "Deployment and launch assistance"
                ],
                art: "architecture"
            },
            {
                name: "Portfolio Design",
                aliases: ["portfolio design", "portfolio"],
                roman: "II",
                price: 2000,
                description:
                    "An elegant digital showcase that communicates your skills, achievements and professional identity.",
                features: [
                    "Basic portfolio starting from ₹2,000",
                    "Advanced portfolio starting from ₹4,000",
                    "Personal branding and project showcase",
                    "Responsive, professionally crafted layouts"
                ],
                art: "book"
            },
            {
                name: "Data Analysis",
                aliases: ["data analysis"],
                roman: "III",
                price: 1499,
                description:
                    "Bring clarity to your information through structured analysis, meaningful visualisations and actionable insights.",
                features: [
                    "Excel data cleaning and organisation",
                    "Spreadsheet analysis",
                    "Charts and visual dashboards",
                    "Business insight reports"
                ],
                art: "chart"
            },
            {
                name: "Brand Identity",
                aliases: ["brand identity"],
                roman: "IV",
                price: 1000,
                description:
                    "Create a memorable visual identity that reflects your purpose and distinguishes your business.",
                features: [
                    "Custom logo design",
                    "Brand colour direction",
                    "Typography selection",
                    "Essential visual brand assets"
                ],
                art: "emblem"
            },
            {
                name: "Reputation Engine",
                aliases: ["reputation engine"],
                roman: "V",
                price: 999,
                description:
                    "Build a credible digital presence and strengthen how customers discover and perceive your business.",
                features: [
                    "Google Business Profile optimisation",
                    "Business information improvements",
                    "Authentic review management guidance",
                    "Local visibility recommendations"
                ],
                art: "seal"
            },
            {
                name: "Launch Pad 360",
                aliases: ["launch pad 360", "launchpad 360"],
                roman: "VI",
                price: 7999,
                description:
                    "A coordinated digital launch experience designed to establish your business with confidence.",
                features: [
                    "Website development",
                    "Visual brand identity",
                    "Digital business presence setup",
                    "Launch planning and guidance"
                ],
                art: "compass"
            }
        ];

        const drawings = {
            architecture: `
                <path d="M20 45L100 10L180 45Z"/>
                <path d="M25 50H175M30 58H170"/>
                <path d="M35 60V155M65 60V155
                         M135 60V155M165 60V155"/>
                <path d="M82 155V100
                         Q100 65 118 100V155"/>
                <path d="M20 155H180V168H20Z
                         M10 175H190V185H10Z"/>
                <circle cx="100" cy="34" r="8"/>
            `,
            book: `
                <path d="M100 45Q55 15 15 35V155
                         Q60 135 100 165
                         Q140 135 185 155V35
                         Q145 15 100 45Z"/>
                <path d="M100 45V165"/>
                <path d="M30 60L82 70M30 80L82 90
                         M30 100L82 110
                         M118 70L170 60
                         M118 90L170 80
                         M118 110L170 100"/>
            `,
            chart: `
                <path d="M25 25V175H180"/>
                <path d="M45 155V110H70V155Z
                         M85 155V80H110V155Z
                         M125 155V45H150V155Z"/>
                <path d="M40 95L90 55L125 65L175 20"/>
                <circle cx="90" cy="55" r="5"/>
            `,
            emblem: `
                <path d="M100 15L165 45V105
                         Q160 155 100 185
                         Q40 155 35 105V45Z"/>
                <path d="M100 35L145 58V105
                         Q140 140 100 160
                         Q60 140 55 105V58Z"/>
                <path d="M100 65L110 95L142 95
                         L116 114L126 145
                         L100 125L74 145
                         L84 114L58 95H90Z"/>
            `,
            seal: `
                <circle cx="100" cy="90" r="65"/>
                <circle cx="100" cy="90" r="51"/>
                <path d="M60 140L45 185L80 170
                         L100 185L115 150
                         M140 140L155 185
                         L120 170"/>
                <path d="M70 90L90 110L130 65"/>
            `,
            compass: `
                <circle cx="100" cy="100" r="80"/>
                <circle cx="100" cy="100" r="65"/>
                <path d="M100 20L115 85L180 100
                         L115 115L100 180
                         L85 115L20 100L85 85Z"/>
                <path d="M100 20V180M20 100H180"/>
                <circle cx="100" cy="100" r="10"/>
            `
        };

        const overlay = document.createElement("div");
        overlay.className = "vrs-overlay";
        overlay.setAttribute("aria-hidden", "true");

        overlay.innerHTML = `
            <div class="vrs-modal"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="vrs-title"
                 tabindex="-1">

                <span class="vrs-corner vrs-tl">❦</span>
                <span class="vrs-corner vrs-tr">❦</span>
                <span class="vrs-corner vrs-bl">❦</span>
                <span class="vrs-corner vrs-br">❦</span>

                <button class="vrs-close"
                        aria-label="Close service"
                        type="button">×</button>

                <div class="vrs-frame">
                    <div class="vrs-paper">

                        <div class="vrs-brand">
                            <img src="assets/logo.jpg"
                                 alt="Virasat logo">
                            <strong>VIRASAT.</strong>
                            <small>कीर्तिः सदैव भवतु</small>
                        </div>

                        <div class="vrs-content">
                            <div class="vrs-art">
                                <svg viewBox="0 0 200 200"
                                     fill="none"
                                     stroke="currentColor"
                                     stroke-width="2"
                                     stroke-linejoin="round"
                                     aria-hidden="true">
                                </svg>
                                <span class="vrs-art-label"></span>
                            </div>

                            <div class="vrs-details">
                                <span class="vrs-chapter"></span>
                                <h2 id="vrs-title"></h2>
                                <p class="vrs-description"></p>
                                <ul class="vrs-features"></ul>

                                <div class="vrs-price">
                                    <small>Starting from</small>
                                    <strong></strong>
                                    <p>
                                        Final quotation depends on
                                        your project requirements.
                                    </p>
                                </div>

                                <button class="vrs-cta"
                                        type="button">
                                    Start your project ↗
                                </button>
                            </div>
                        </div>

                        <div class="vrs-navigation">
                            <button class="vrs-prev"
                                    type="button">
                                ← Previous
                            </button>

                            <span class="vrs-counter"></span>

                            <button class="vrs-next"
                                    type="button">
                                Next →
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        const modal = overlay.querySelector(".vrs-modal");
        const closeButton = overlay.querySelector(".vrs-close");

        let current = 0;
        let previousFocus = null;

        function render(index) {
            current = (index + services.length) % services.length;

            const service = services[current];

            overlay.querySelector(".vrs-chapter").textContent =
                "The Studio Collection / Chapter " + service.roman;

            overlay.querySelector("#vrs-title").textContent =
                service.name;

            overlay.querySelector(".vrs-description").textContent =
                service.description;

            overlay.querySelector(".vrs-art svg").innerHTML =
                drawings[service.art];

            overlay.querySelector(".vrs-art-label").textContent =
                "CHAPTER " + service.roman;

            const features = overlay.querySelector(".vrs-features");
            features.replaceChildren();

            service.features.forEach(feature => {
                const li = document.createElement("li");
                li.textContent = feature;
                features.appendChild(li);
            });

            overlay.querySelector(".vrs-price strong").textContent =
                "₹" + service.price.toLocaleString("en-IN");

            overlay.querySelector(".vrs-counter").textContent =
                String(current + 1).padStart(2, "0") + " / 06";
        }

        function open(index) {
            previousFocus = document.activeElement;
            render(index);

            overlay.classList.add("is-open");
            overlay.setAttribute("aria-hidden", "false");

            document.documentElement.classList.add("vrs-modal-open");
            document.body.classList.add("vrs-modal-open");

            modal.scrollTop = 0;
            closeButton.focus({preventScroll: true});
        }

        function close() {
            overlay.classList.remove("is-open");
            overlay.setAttribute("aria-hidden", "true");

            document.documentElement.classList.remove("vrs-modal-open");
            document.body.classList.remove("vrs-modal-open");

            if (previousFocus && previousFocus.isConnected) {
                previousFocus.focus({preventScroll: true});
            }
        }

        closeButton.addEventListener("click", close);

        overlay.addEventListener("click", event => {
            if (event.target === overlay) close();
        });

        overlay.querySelector(".vrs-prev")
            .addEventListener("click", () => render(current - 1));

        overlay.querySelector(".vrs-next")
            .addEventListener("click", () => render(current + 1));

        document.addEventListener("keydown", event => {
            if (!overlay.classList.contains("is-open")) return;

            if (event.key === "Escape") close();

            if (event.key === "ArrowRight") render(current + 1);
            if (event.key === "ArrowLeft") render(current - 1);

            if (event.key === "Tab") {
                const items = [...modal.querySelectorAll(
                    "button:not([disabled]), a[href], input, select"
                )];

                const first = items[0];
                const last = items[items.length - 1];

                if (event.shiftKey &&
                    document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey &&
                    document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        overlay.querySelector(".vrs-cta")
            .addEventListener("click", () => {
                const service = services[current];
                close();

                const contactLink = [...document.querySelectorAll(
                    "a, button"
                )].find(el =>
                    !overlay.contains(el) &&
                    el.textContent.trim().toLowerCase() === "contact"
                );

                if (contactLink) {
                    contactLink.click();
                } else {
                    const contact = document.querySelector("#contact");

                    if (contact) {
                        contact.scrollIntoView({
                            behavior: "smooth"
                        });
                    }
                }

                let attempts = 0;

                const timer = setInterval(() => {
                    attempts++;

                    const selects = document.querySelectorAll("select");

                    for (const select of selects) {
                        const option = [...select.options].find(opt =>
                            service.aliases.includes(
                                opt.textContent.trim().toLowerCase()
                            )
                        );

                        if (option) {
                            select.value = option.value;

                            select.dispatchEvent(
                                new Event("change", {bubbles: true})
                            );

                            clearInterval(timer);
                            return;
                        }
                    }

                    if (attempts >= 20) clearInterval(timer);
                }, 100);
            });

        function identifyService(element) {
            if (!element || !element.closest) return -1;

            let node = element;

            for (let depth = 0; node && depth < 7; depth++) {
                if (node === document.body) break;

                const text = node.textContent
                    .trim()
                    .toLowerCase();

                if (text.length < 1400) {
                    const matches = services
                        .map((service, index) =>
                            service.aliases.some(alias =>
                                text.includes(alias)
                            ) ? index : -1
                        )
                        .filter(index => index !== -1);

                    if (
                        matches.length === 1 &&
                        /chapter|discover/.test(text)
                    ) {
                        return matches[0];
                    }
                }

                node = node.parentElement;
            }

            return -1;
        }

        function intercept(event) {

            // Never intercept project links in the Work section.
            if (event.target instanceof Element) {

                if (event.target.closest(
                    "#work, .vc-chronicles, [data-vr-chapter]"
                )) return;

                const external = event.target.closest("a[href]");

                if (external && external.origin !== location.origin) {
                    return;
                }
            }

            if (overlay.contains(event.target)) return;

            const index = identifyService(event.target);

            if (index === -1) return;

            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();

            open(index);
        }

        window.addEventListener("click", intercept, true);

        window.VirasatRoyalServices = {open, close};

        console.log(
            "VIRASAT: Royal Heritage Service Modal ready."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initRoyalServices
        );
    } else {
        initRoyalServices();
    }
})();