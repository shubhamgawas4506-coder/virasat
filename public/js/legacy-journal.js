(() => {
    "use strict";

    // Replace with confirmed business statistics.
    const statistics = [
        ["05", "Clients served"],
        ["05", "Projects delivered"],
        ["06", "Creative disciplines"],
        ["03", "Founding members"]
    ];

    // Development preview testimonials.
    // Replace with genuine client feedback before public launch.
    const reviews = [
        {
            name: "Aarav Mehta",
            date: "24 October 2026",
            service: "Website Development",
            rating: 5,
            color: "#557760",
            text: "VIRASAT understood our vision perfectly. The website looks professional, runs smoothly and reflects our brand beautifully."
        },
        {
            name: "Sneha Patil",
            date: "4 September 2026",
            service: "Portfolio Design",
            rating: 5,
            color: "#936d84",
            text: "Loved the creativity and attention to detail. The team made the entire experience simple and enjoyable."
        },
        {
            name: "Rohan Kulkarni",
            date: "15 September 2026",
            service: "Brand Identity",
            rating: 4,
            color: "#55758c",
            text: "Great design sense and professional communication. Really appreciated their willingness to incorporate feedback."
        },
        {
            name: "Priya Shah",
            date: "1 November 2026",
            service: "Website Development",
            rating: 5,
            color: "#99754f",
            text: "A wonderful balance of creativity and technology. The final design felt unique, elegant and thoughtfully crafted."
        },
        {
            name: "Aditya Deshmukh",
            date: "15 November 2026",
            service: "Launch Pad 360",
            rating: 4,
            color: "#78688e",
            text: "A dedicated team with fresh ideas and a practical approach to development. A very positive experience overall."
        }
    ];

    const founders = [
        {
            name: "Pranay Chandra",
            role: "Executive Lead",
            chapter: "01 / THE VISIONARY",
            image: "f.jpg",
            bio: "A multidisciplinary creative mind bringing together business strategy, technology, design and leadership. Pranay guides VIRASAT's strategic direction and studio operations with a versatile approach to problem-solving, transforming ambitious ideas into purposeful digital experiences.",
            skills: [
                "Business Strategy",
                "Team Leadership",
                "Creative Direction",
                "Project Management",
                "UI/UX Design",
                "Web Development",
                "Client Relations",
                "Product Planning",
                "HTML & CSS",
                "JavaScript",
                "Responsive Design",
                "Git & GitHub"
            ]
        },
        {
            name: "Shubham Gawas",
            role: "Development Lead",
            chapter: "02 / THE CREATIVE ENGINEER",
            image: "cf2.jpg",
            bio: "A creative technologist combining visual design, software engineering and artificial intelligence. Shubham brings together UI/UX design, frontend development, backend architecture and intelligent systems to create distinctive, functional digital products with a strong focus on craftsmanship and innovation.",
            skills: [
                "UI/UX Design",
                "Creative Direction",
                "Frontend Development",
                "Backend Development",
                "Software Engineering",
                "AI & Machine Learning",
                "System Architecture",
                "Product Development",
                "Brand Identity",
                "Web Deployment",
                "Python & FastAPI",
                "React & Next.js"
            ]
        },
        {
            name: "Omkar Askat",
            role: "Design Lead",
            chapter: "03 / THE DIGITAL ARCHITECT",
            image: "cf1.jpg",
            bio: "A full-stack developer focused on transforming creative concepts into reliable digital experiences. Omkar works across frontend interfaces, backend systems, databases and application functionality, bringing together technical precision, practical problem-solving and thoughtful development.",
            skills: [
                "Frontend Development",
                "Backend Development",
                "Database Management",
                "REST APIs",
                "Responsive Design",
                "System Integration",
                "Debugging",
                "Web Deployment",
                "React.js",
                "Node.js",
                "SQL",
                "Git & GitHub"
            ]
        },
        {
            name: "Sarthak Gaikwad",

            role: "Social Media Lead",

            chapter: "04 / THE CREATIVE COMMUNICATOR",

            image: "S.jpg",

            bio: "A creative and technology-driven individual with a strong interest in full-stack development, digital marketing and content creation. Sarthak combines technical knowledge with creative storytelling to develop engaging digital experiences and strengthen brand presence. At VIRASAT, he focuses on social media strategy, content development, digital promotions and audience engagement. His experience in team coordination, event management and technical initiatives brings a collaborative and purposeful approach to the studio.",

            skills: [
                "Python",
                "SQL",
                "Full-Stack Development",
                "Web Development",
                "Social Media & Account Management",
                "Content Creation & Digital Marketing Strategy",
                "Project Management",
                "Event Planning",
                "Leadership & Team Coordination",
                "Research & Presentation",
                "Teamwork",
                "Communication & Interpersonal Skills"
            ]
        },
        {
            name: "Yash Deshmukh",

            role: "Management Lead",

            chapter: "05 / THE STRATEGIC COORDINATOR",

            image: "y.jpg",

            bio: "Yash focuses on the organisational and operational aspects of VIRASAT, supporting project coordination, creative planning and effective team collaboration. His role is centred on maintaining structured workflows, coordinating studio activities and supporting the execution of creative initiatives. He contributes to an organised working environment where ideas can develop into meaningful digital experiences.",

            skills: [
                "Operations Management",
                "Project Coordination",
                "Strategic Planning",
                "Creative Planning",
                "Team Collaboration",
                "Client Communication",
                "Workflow Management",
                "Brand Development",
                "Content Planning",
                "Time Management",
                "Problem-Solving",
                "Research & Presentation"
            ]
        }
    ];

    function createJournal() {
        const home = document.querySelector("#home");

        if (!home || home.querySelector(".vr-legacy-section"))
            return;

        const closing = home.querySelector(".closing");

        if (!closing) {
            console.warn("Home closing section not found.");
            return;
        }

        const section = document.createElement("section");
        section.className = "vr-legacy-section";

        section.innerHTML = `
            <div class="vr-legacy-heading">
                <span class="vr-journal-label">
                    04 / TRUST & CRAFTSMANSHIP
                </span>
                <h2>Legacies in the <em>making.</em></h2>
                <p>Meaningful relationships. Remarkable creations.</p>
            </div>

            <div class="vr-legacy-book">

                <div class="vr-legacy-page vr-legacy-left">
                    <span class="vr-journal-label">
                        FOLIO I / OUR JOURNEY
                    </span>

                    <h3>Crafted with purpose.</h3>

                    <div class="vr-stat-grid">
                        ${statistics.map(([value,label]) => `
                            <div class="vr-stat">
                                <strong>${value}</strong>
                                <span>${label}</span>
                            </div>
                        `).join("")}
                    </div>

                    <svg class="vr-journal-arch"
                         viewBox="0 0 200 150"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.5"
                         aria-hidden="true">
                        <path d="M15 140H185M25 130H175"/>
                        <path d="M35 130V65Q100-20 165 65V130"/>
                        <path d="M50 130V70Q100 5 150 70V130"/>
                        <path d="M65 130V80Q100 35 135 80V130"/>
                        <path d="M25 60H175M35 100H50M150 100H165"/>
                        <path d="M90 15L100 5L110 15"/>
                    </svg>

                    <p class="vr-journal-note">
                        Every project begins with an idea.
                        Every legacy begins with trust.
                    </p>
                </div>

                <div class="vr-legacy-page vr-legacy-right">
                    <span class="vr-journal-label">
                        FOLIO II / SAMPLE REVIEWS
                    </span>

                    <h3>Words that stay with us.</h3>

                    <div class="vr-review-card"
                         aria-live="polite"></div>

                    <div class="vr-review-controls">
                        <button type="button"
                                data-review-prev
                                aria-label="Previous review">
                            &#8592;
                        </button>

                        <span class="vr-review-counter"></span>

                        <button type="button"
                                data-review-next
                                aria-label="Next review">
                            &#8594;
                        </button>
                    </div>

                    <p class="vr-journal-note">
                        A journal of collaboration,
                        creativity and shared ambition.
                    </p>
                </div>
            </div>
        `;

        closing.before(section);

        const card = section.querySelector(".vr-review-card");
        const counter = section.querySelector(".vr-review-counter");

        let index = 0;

        function render() {
            const review = reviews[index];

            card.innerHTML = `
                <div class="vr-review-person">
                    <span class="vr-review-avatar"
                          style="background:${review.color}">
                        ${review.name[0]}
                    </span>

                    <div>
                        <strong>${review.name}</strong>
                        <small>${review.service} &middot; ${review.date}</small>
                    </div>
                </div>

                <div class="vr-review-stars"
                     aria-label="${review.rating} out of 5 stars">
                    ${"&#9733;".repeat(review.rating)}
                    ${"&#9734;".repeat(5-review.rating)}
                </div>

                <p>${review.text}</p>

                
            `;

            counter.textContent =
                String(index+1).padStart(2,"0") +
                " / " +
                String(reviews.length).padStart(2,"0");

            card.classList.remove("vr-turning");
            void card.offsetWidth;
            card.classList.add("vr-turning");
        }

        function change(direction) {
            index =
                (index + direction + reviews.length)
                % reviews.length;

            render();
        }

        section.querySelector("[data-review-prev]")
            .addEventListener("click",() => change(-1));

        section.querySelector("[data-review-next]")
            .addEventListener("click",() => change(1));

        let startX = 0;
        let startY = 0;

        card.addEventListener("touchstart",event => {
            startX = event.touches[0].clientX;
            startY = event.touches[0].clientY;
        },{passive:true});

        card.addEventListener("touchend",event => {
            const dx =
                event.changedTouches[0].clientX-startX;

            const dy =
                event.changedTouches[0].clientY-startY;

            if (Math.abs(dx)>55 &&
                Math.abs(dx)>Math.abs(dy)) {
                change(dx<0 ? 1 : -1);
            }
        },{passive:true});

        render();
    }

    function createFounders() {
        const about = document.querySelector("#about");

        if (!about ||
            about.querySelector(".vr-founder-gallery"))
            return;

        const gallery = document.createElement("section");
        gallery.className = "vr-founder-gallery";

        gallery.innerHTML = `
            <div class="vr-founder-gallery-heading">
                <span>VIRASAT / FOUNDING TEAM</span>
                <h2>The minds behind the legacy.</h2>
            </div>

            <div class="vr-founder-grid">
                ${founders.map(founder => `
                    <article class="vr-founder-profile">

                        <div class="vr-hanging-portrait">

                            <svg class="vr-hanging-string"
                                 viewBox="0 0 250 85"
                                 preserveAspectRatio="none"
                                 aria-hidden="true">

                                <path d="M125 7L25 80M125 7L225 80"
                                      fill="none"
                                      stroke="#17100b"
                                      stroke-width="4"/>

                                <path d="M125 7L25 80M125 7L225 80"
                                      fill="none"
                                      stroke="#b49b7c"
                                      stroke-width="1.8"/>

                                <circle cx="125" cy="7"
                                        r="5"
                                        fill="#8c8071"
                                        stroke="#34281e"/>

                            </svg>

                            <div class="vr-portrait-wood">
                                <div class="vr-portrait-mat">
                                    <img
                                        src="assets/founders/${founder.image}"
                                        alt="${founder.name}"
                                        loading="lazy"
                                        draggable="false">
                                </div>
                            </div>
                        </div>

                        <div class="vr-founder-paper">

                            <span class="vr-founder-chapter">
                                ${founder.chapter}
                            </span>

                            <h3>${founder.name}</h3>

                            <span class="vr-founder-role">
                                ${founder.role}
                            </span>

                            <p>${founder.bio}</p>

                            <div class="vr-founder-skills">
                                ${founder.skills.map(skill =>
                                    `<span>${skill}</span>`
                                ).join("")}
                            </div>

                        </div>
                    </article>
                `).join("")}
            </div>
        `;

        // Locate existing founder portrait frames.
        const oldFrames = [
            ...about.querySelectorAll(".v7-portrait-frame")
        ];

        // Hide the old gallery only if a common container
        // holding all three portraits is identified.
        if (oldFrames.length === 3) {
            let parent = oldFrames[0].parentElement;

            while (parent && parent !== about) {
                if (oldFrames.every(frame =>
                    parent.contains(frame))) {
                    break;
                }

                parent = parent.parentElement;
            }

            if (parent && parent !== about &&
                !parent.querySelector("form,[data-book]")) {
                parent.before(gallery);
                parent.style.display = "none";
            } else {
                console.warn(
                    "Old founder gallery needs manual inspection."
                );
                return;
            }
        } else {
            console.warn(
                "Expected three original founder frames."
            );
            return;
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        gallery.querySelectorAll(".vr-hanging-portrait")
            .forEach(frame => {

                let animation;

                function swing(direction) {
                    if (reducedMotion.matches) return;

                    if (animation) animation.cancel();

                    animation = frame.animate([
                        {transform:"rotate(0deg)"},
                        {transform:`rotate(${direction*7}deg)`},
                        {transform:`rotate(${-direction*4}deg)`},
                        {transform:`rotate(${direction*2}deg)`},
                        {transform:`rotate(${-direction}deg)`},
                        {transform:"rotate(0deg)"}
                    ],{
                        duration:1400,
                        easing:"ease-out"
                    });
                }

                frame.addEventListener("pointerenter",event => {
                    if (event.pointerType==="mouse") swing(1);
                });

                frame.addEventListener("pointerdown",event => {
                    if (event.pointerType!=="mouse") swing(-1);
                });
            });
    }

    function init() {
        createJournal();
        createFounders();

        // Existing founder cards may be generated dynamically.
        if (!document.querySelector("#about .vr-founder-gallery")) {
            const about = document.querySelector("#about");

            if (!about) return;

            const observer = new MutationObserver(() => {
                createFounders();

                if (about.querySelector(".vr-founder-gallery")) {
                    observer.disconnect();
                }
            });

            observer.observe(about,{
                childList:true,
                subtree:true
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",init);
    } else {
        init();
    }
})();

// VIRASAT SKILL TILE FIX V2
(() => {
    const skills = new Set([
        "Python",
        "SQL",
        "Full-Stack Development",
        "Web Development",
        "Social Media & Account Management",
        "Content Creation & Digital Marketing Strategy",
        "Project Management",
        "Event Planning",
        "Leadership & Team Coordination",
        "Research & Presentation",
        "Teamwork",
        "Communication & Interpersonal Skills"
    ]);

    function fixSkillTiles() {
        document.querySelectorAll("span, li, div, p").forEach(el => {
            if (
                el.children.length === 0 &&
                skills.has(el.textContent.trim())
            ) {
                el.classList.add("virasat-skill-fixed");
            }
        });
    }

    function init() {
        fixSkillTiles();

        new MutationObserver(fixSkillTiles).observe(
            document.body,
            { childList: true, subtree: true }
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();

// VIRASAT OAK FRAME START
(() => {
    "use strict";

    function mountOakFrame() {

        const gallery = document.querySelector(
            "#about .vr-founder-gallery"
        );

        if (!gallery) return false;

        if (gallery.querySelector(".vr-oak-team-sign")) {
            return true;
        }

        const grid = gallery.querySelector(
            ".vr-founder-grid"
        );

        if (!grid) return false;

        const sign = document.createElement("div");

        sign.className = "vr-oak-team-sign";

        sign.innerHTML = `
            <div class="vr-oak-rope rope-left"></div>
            <div class="vr-oak-rope rope-right"></div>

            <div class="vr-oak-board">

                <i class="vr-oak-bolt bolt-tl"></i>
                <i class="vr-oak-bolt bolt-tr"></i>
                <i class="vr-oak-bolt bolt-bl"></i>
                <i class="vr-oak-bolt bolt-br"></i>

                <div class="vr-oak-lantern"
                     aria-hidden="true">

                    <div class="vr-lantern-hook"></div>
                    <div class="vr-lantern-roof"></div>
                    <div class="vr-lantern-glass"></div>
                    <div class="vr-lantern-base"></div>

                </div>

                <div class="vr-oak-inscription">

                    <span class="vr-oak-studio">
                        VIRASAT STUDIOS
                    </span>

                    <h2>Founding Team</h2>

                    <div class="vr-oak-ornament"
                         aria-hidden="true">
                        <span></span>
                        <i></i>
                        <span></span>
                    </div>

                    <p>Five minds. One legacy.</p>

                    <small>
                        UNITED BY A SHARED VISION
                    </small>

                </div>
            </div>
        `;

        // Replace the old gallery heading visually,
        // while preserving the existing team profiles.

        [...gallery.children].forEach(child => {

            if (
                child !== grid &&
                !child.contains(grid) &&
                child.querySelector("h2") &&
                !child.querySelector(".vr-founder-profile")
            ) {
                child.hidden = true;
            }
        });

        grid.before(sign);

        console.info("VIRASAT: Founding Team frame ready.");

        return true;
    }

    function init() {

        if (mountOakFrame()) return;

        const about = document.querySelector("#about");

        if (!about) return;

        const observer = new MutationObserver(() => {

            if (mountOakFrame()) {
                observer.disconnect();
            }
        });

        observer.observe(about, {
            childList: true,
            subtree: true
        });

        setTimeout(() => observer.disconnect(), 10000);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
// VIRASAT OAK FRAME END
