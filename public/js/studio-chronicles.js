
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

        section.insertAdjacentElement("afterend", chronicles);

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
