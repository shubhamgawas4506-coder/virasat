(() => {
    "use strict";

    function initialiseJournal() {
        if (document.querySelector(".vcj-journal")) return;

        const section = document.querySelector(
            '#contact, section[data-section="contact"], section.contact, .contact-section'
        );

        if (!section) {
            console.warn("VIRASAT: Contact section not found.");
            return;
        }

        const form = section.querySelector("form");

        if (!form) {
            console.warn("VIRASAT: Contact form not found.");
            return;
        }

        section.classList.add("vcj-section");

        const journal = document.createElement("div");
        journal.className = "vcj-journal";

        journal.innerHTML = `
            <div class="vcj-clip" aria-hidden="true"></div>

            <div class="vcj-pages">

                <div class="vcj-left">

                    <div class="vcj-archive">

                        <svg viewBox="0 0 420 290"
                             fill="none"
                             stroke="#c4a773"
                             stroke-width="1.5"
                             aria-hidden="true">

                            <rect x="8" y="8"
                                  width="404" height="274"/>

                            <rect x="16" y="16"
                                  width="388" height="258"
                                  opacity=".45"/>

                            <path d="M35 240H385
                                     M45 230H375
                                     M65 220H355"/>

                            <path d="M70 220V95
                                     M350 220V95
                                     M60 95H360
                                     M55 85H365"/>

                            <path d="M55 85L210 28L365 85Z"/>

                            <circle cx="210" cy="62" r="12"/>

                            <path d="M100 220V145
                                     Q125 100 150 145V220
                                     M175 220V135
                                     Q210 80 245 135V220
                                     M270 220V145
                                     Q295 100 320 145V220"/>

                            <path d="M87 220V110
                                     M162 220V110
                                     M258 220V110
                                     M333 220V110"/>

                            <path d="M25 255H395
                                     M35 263H385"
                                  opacity=".5"/>

                            <g opacity=".4">
                                <path d="M25 30L65 70
                                         M25 45L55 75
                                         M355 70L395 30
                                         M365 75L395 45"/>
                            </g>

                        </svg>

                        <div class="vcj-archive-caption">
                            FIG. 01 — THE ARCHITECTURE OF LEGACY
                        </div>

                    </div>

                    <div class="vcj-letter">

                        <div class="vcj-kicker">
                            From the studio / Est. 2026
                        </div>

                        <h3>
                            Every legacy begins
                            with a conversation.
                        </h3>

                        <p>Dear visionary,</p>

                        <p>
                            Every remarkable creation begins
                            with an idea. Share yours with us,
                            and together we shall transform it
                            into something meaningful,
                            distinctive and enduring.
                        </p>

                        <p>With warm regards,</p>

                        <div class="vcj-signature">
                            Team Virasat.
                        </div>

                    </div>

                    <div class="vcj-objects"
                         aria-hidden="true">

                        <div class="vcj-coin">&#10022;</div>
                        <div class="vcj-coin">V.</div>
                        <div class="vcj-coin">&#10023;</div>

                    </div>

                </div>

                <div class="vcj-right">

                    <div class="vcj-form-paper">

                        <div class="vcj-form-heading">

                            <div class="vcj-kicker">
                                Private correspondence / 01
                            </div>

                            <h2>Write to us.</h2>

                            <p>
                                Tell us about your vision.
                                Let us create something
                                extraordinary together.
                            </p>

                        </div>

                        <div class="vcj-form-slot"></div>

                        <div class="vcj-wax"
                             aria-hidden="true">V.</div>

                        <div class="vcj-motto">
                            कीर्तिः सदैव भवतु
                        </div>

                    </div>

                </div>

            </div>

            <div class="vcj-journal-footer">
                <span>VIRASAT / CORRESPONDENCE</span>
                <span>CRAFTED WITH PURPOSE</span>
                <span>EST. 2026</span>
            </div>
        `;

        /*
         * Move the original form, rather than rebuilding it.
         * Existing form fields and attached event listeners
         * are preserved.
         */

        const originalParent = form.parentElement;

        originalParent.insertBefore(journal, form);

        journal.querySelector(".vcj-form-slot")
            .appendChild(form);

        const submit = form.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (submit) {
            if (submit.tagName === "INPUT") {
                submit.value = "Seal & send your letter";
            } else {
                submit.textContent =
                    "Seal & send your letter ↗";
            }
        }

        const message = form.querySelector("textarea");

        if (message) {
            message.placeholder =
                "Tell us about your vision...";
        }

        console.log(
            "VIRASAT: Heritage correspondence journal ready."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialiseJournal
        );
    } else {
        initialiseJournal();
    }
})();