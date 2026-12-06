
(() => {
    function mountChronicles() {
        if (document.querySelector(".vc-chronicles")) {
            return true;
        }

        const work = document.querySelector(
            "section#work, #work, section#portfolio, #portfolio"
        );

        if (!work) return false;

        const section = work.closest("section") || work;

        const chronicles = document.createElement("section");

        chronicles.className = "vc-chronicles";
        chronicles.id = "studio-chronicles";

        chronicles.innerHTML = `
            <header class="vc-heading">
                <span class="vc-eyebrow">
                    Virasat / Selected works
                </span>

                <h2>The Studio Chronicles.</h2>

                <p>
                    Every creation carries a story.
                    A collection of our ideas, craftsmanship
                    and digital experiences.
                </p>
            </header>

            <div class="vc-manuscript">

                <span class="vc-corner vc-tl">&#10087;</span>
                <span class="vc-corner vc-tr">&#10087;</span>
                <span class="vc-corner vc-bl">&#10087;</span>
                <span class="vc-corner vc-br">&#10087;</span>

                <header class="vc-manuscript-header">
                    <span>Virasat &middot; The collected works</span>
                    <h3>Stories carved in digital.</h3>
                    <span>&#10022; &nbsp; Volume I &nbsp; &#10022;</span>
                </header>

                <article class="vc-chapter">

                    <div class="vc-copy">

                        <div class="vc-part">
                            Chapter I
                        </div>

                        <h4>Nevsity.</h4>

                        <span class="vc-category">
                            Automated Machine Learning
                        </span>

                        <p>
                            An intelligent digital platform
                            designed to simplify machine learning.
                            Nevsity brings data preparation,
                            automated model training, evaluation
                            and experiment reporting together
                            in one unified experience.
                        </p>

                        <p>
                            A meeting of modern engineering,
                            purposeful design and accessible
                            artificial intelligence.
                        </p>

                        <a class="vc-link"
                           href="https://nevsity.in"
                           target="_blank"
                           rel="noopener noreferrer">
                            Explore the creation &#8599;
                        </a>

                    </div>

                    <figure class="vc-picture">

                        <div class="vc-picture-frame">
                            <img
                                src="assets/chronicle-nevsity.png"
                                alt="Nevsity machine learning platform website"
                                loading="lazy"
                                decoding="async"
                            >
                        </div>

                        <figcaption>
                            Fig. 01 &mdash; Nevsity,
                            digital product showcase.
                        </figcaption>

                    </figure>

                </article>

                <div class="vc-end">
                    &#10022; &nbsp;
                    The chronicle continues
                    &nbsp; &#10022;
                </div>

            </div>
        `;

        section.appendChild(chronicles);

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("vc-reveal");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1 }
            );

            chronicles.querySelectorAll(".vc-chapter")
                .forEach(chapter => observer.observe(chapter));
        }

        return true;
    }

    function init() {
        if (mountChronicles()) return;

        const observer = new MutationObserver(() => {
            if (mountChronicles()) observer.disconnect();
        });

        observer.observe(document.body, {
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

// VIRASAT FIVE CHAPTERS START
(() => {
    "use strict";

    const projects = [
        {
            chapter: "I",
            title: "Launch Pad 360 - I",
            subtitle: "Nevsity - Automated Machine Learning Platform",
            name: "Nevsity",
            image: "assets/work/w1.png",
            url: "https://nevsity.in",
            description:
                "An intelligent automated machine learning platform that simplifies data preparation, model training, evaluation and experimentation through a unified digital experience.",
            details:
                "Combining modern software engineering, automated machine learning and purposeful product design to make artificial intelligence more accessible."
        },
        {
            chapter: "II",
            title: "Advanced Portfolio I",
            subtitle: "Personal Branding & Web Development",
            name: "Advanced Portfolio I",
            image: "assets/work/ap1.png",
            url: "https://portfolio-pi-liard-38.vercel.app",
            description:
                "A thoughtfully crafted personal portfolio presenting professional identity, skills and achievements through a distinctive digital experience.",
            details:
                "Combining modern web development, visual storytelling, responsive layouts and purposeful interface design."
        },
        {
            chapter: "III",
            title: "Advanced Portfolio II",
            subtitle: "Software Engineering & Developer Portfolio",
            name: "Advanced Portfolio II",
            image: "assets/work/ap2.png",
            url: "https://portfolio-black-xi-20.vercel.app/",
            description:
                "A technology-focused personal portfolio showcasing software engineering, technical expertise and innovative digital projects.",
            details:
                "A distinctive digital identity bringing together creative direction, project presentation and modern web development."
        },
        {
            chapter: "IV",
            title: "Website Development",
            subtitle: "WishVerse - Interactive Digital Gifting Platform",
            name: "WishVerse",
            image: "assets/work/img4.png",
            url: "https://wishverse-psi.vercel.app/",
            description:
                "A personalised digital gifting platform that transforms letters, photographs, music, memories and emotions into immersive, shareable digital experiences.",
            details:
                "Featuring interactive greetings, digital bouquets, memory books, personalised surprises and creative storytelling, WishVerse makes digital connections more meaningful."
        },
        {
            chapter: "V",
            title: "Launch Pad 360 - II",
            subtitle: "DevMind - AI Software Reliability & Engineering Agent",
            name: "DevMind",
            image: "assets/work/img5.png",
            url: "https://devmind-zvzi.onrender.com/",
            description:
                "An AI-powered software engineering platform designed to support intelligent code reviews, repository analysis and software reliability.",
            details:
                "Combining automated engineering workflows, static code analysis and artificial intelligence to help developers identify issues and improve software quality."
        }
    ];

    function configureChapter(card, project) {

        const visit = card.querySelector(".vc-link");

        if (!visit) return;

        const copy = visit.parentElement;

        const heading =
            copy.querySelector("h2, h3, h4") ||
            card.querySelector("h2, h3, h4");

        // Preserve the existing heading style.

        if (heading) {
            heading.textContent = project.title;
        }

        let chapterFound = false;

        card.querySelectorAll("*").forEach(el => {

            if (el.children.length !== 0) return;

            const value = el.textContent.trim();

            if (/\bchapter\s+(?:IV|V|I{1,3}|0?[1-5])\b/i.test(value)) {

                el.textContent = value.replace(
                    /\bchapter\s+(?:IV|V|I{1,3}|0?[1-5])\b/i,
                    "CHAPTER " + project.chapter
                );

                chapterFound = true;
            }
        });

        if (!chapterFound && heading) {

            const label = document.createElement("span");

            label.className = "eyebrow";
            label.textContent = "CHAPTER " + project.chapter;
            label.style.display = "block";
            label.style.marginBottom = "18px";
            label.style.color = "#B59A62";

            heading.before(label);
        }

        // Update the project description.

        const paragraphs = [...copy.querySelectorAll("p")]
            .filter(el => !el.classList.contains("vr-project-subtitle"));

        if (paragraphs[0]) {
            paragraphs[0].textContent = project.description;
        }

        if (paragraphs[1]) {
            paragraphs[1].textContent = project.details;
        }

        // Remove outdated category labels.

        copy.querySelectorAll("span, small").forEach(el => {

            if (el.children.length !== 0) return;

            if (
                /automated machine learning|artificial intelligence|nevsity/i
                    .test(el.textContent) &&
                !/chapter/i.test(el.textContent)
            ) {
                el.remove();
            }
        });

        // Add the project name below the main heading.

        if (heading) {

            let subtitle = copy.querySelector(
                ".vr-project-subtitle"
            );

            if (!subtitle) {

                subtitle = document.createElement("p");

                subtitle.className = "vr-project-subtitle";

                heading.after(subtitle);
            }

            subtitle.textContent = project.subtitle;

            Object.assign(subtitle.style, {
                fontSize: "clamp(13px, 1.3vw, 17px)",
                fontWeight: "600",
                lineHeight: "1.65",
                letterSpacing: "0.035em",
                marginTop: "12px",
                marginBottom: "22px",
                color: "inherit"
            });
        }

        // Update the framed project image.

        const image = card.querySelector(".vc-picture img");

        if (image) {

            image.src = project.image;
            image.alt = project.name + " website";
            image.removeAttribute("srcset");
            image.loading = "lazy";
            image.decoding = "async";
        }

        card.querySelectorAll("figcaption").forEach(el => {
            el.textContent = project.name + " - Digital showcase";
        });

        // Update all existing project links.

        card.querySelectorAll("a").forEach(el => {

            if (
                el.classList.contains("vc-link") ||
                el.href.includes("nevsity.in")
            ) {
                el.href = project.url;
                el.target = "_blank";
                el.rel = "noopener noreferrer";
            }
        });

        visit.textContent = "Explore the creation \u2197";

        card.dataset.vrChapter = project.chapter;
    }

    function mountFiveChapters() {

        const section = document.querySelector(".vc-chronicles");

        if (!section) return false;

        if (section.dataset.fiveChapters === "ready") {
            return true;
        }

        const link = section.querySelector(
            'a[href*="nevsity.in"]'
        );

        if (!link) return false;

        let original = link.parentElement.parentElement;

        while (
            original &&
            original !== section &&
            !original.querySelector(".vc-picture")
        ) {
            original = original.parentElement;
        }

        if (!original || original === section) {
            return false;
        }

        // Preserve the original Nevsity layout as the template.

        const template = original.cloneNode(true);

        configureChapter(original, projects[0]);

        let anchor = original;

        projects.slice(1).forEach(project => {

            const card = template.cloneNode(true);

            card.removeAttribute("id");

            card.querySelectorAll("[id]").forEach(el => {
                el.removeAttribute("id");
            });

            configureChapter(card, project);

            card.style.marginTop =
                "clamp(45px, 7vw, 110px)";

            anchor.after(card);
            anchor = card;
        });

        section.dataset.fiveChapters = "ready";

        console.info(
            "VIRASAT: All five work chapters mounted."
        );

        return true;
    }

    function init() {

        if (mountFiveChapters()) return;

        const observer = new MutationObserver(() => {

            if (mountFiveChapters()) {
                observer.disconnect();
            }
        });

        observer.observe(document.body, {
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
// VIRASAT FIVE CHAPTERS END

// VIRASAT PROJECT LINKS START
(() => {
    "use strict";

    const links = {
        I: "https://nevsity.in/",
        II: "https://portfolio-pi-liard-38.vercel.app/",
        III: "https://portfolio-black-xi-20.vercel.app/",
        IV: "https://wishverse-psi.vercel.app/",
        V: "https://devmind-zvzi.onrender.com/"
    };

    function configureLinks() {

        const chapters = document.querySelectorAll(
            ".vc-chronicles [data-vr-chapter]"
        );

        chapters.forEach(chapter => {

            const url = links[chapter.dataset.vrChapter];

            if (!url) return;

            chapter.querySelectorAll(".vc-link").forEach(link => {

                link.setAttribute("href", url);
                link.setAttribute("target", "_blank");
                link.setAttribute("rel", "noopener noreferrer");

                link.removeAttribute("data-book");
                link.removeAttribute("data-page");
                link.removeAttribute("data-route");
                link.removeAttribute("onclick");

                link.textContent = "Explore the creation \u2197";
            });
        });

        return chapters.length === 5;
    }

    // Prevent internal navigation from intercepting project links.

    window.addEventListener("click", event => {

        if (!(event.target instanceof Element)) return;

        const button = event.target.closest(
            ".vc-chronicles .vc-link"
        );

        if (!button) return;

        const chapter = button.closest("[data-vr-chapter]");

        if (!chapter) return;

        const url = links[chapter.dataset.vrChapter];

        if (!url) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        window.open(url, "_blank", "noopener,noreferrer");

    }, true);

    function init() {

        if (configureLinks()) return;

        const observer = new MutationObserver(() => {

            if (configureLinks()) {
                observer.disconnect();
            }
        });

        observer.observe(document.body, {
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
// VIRASAT PROJECT LINKS END
