(() => {
    "use strict";

    const architecture = `
        <svg viewBox="0 0 200 150"
             fill="none"
             stroke="currentColor"
             stroke-width="1.4"
             aria-hidden="true">
            <path d="M15 135H185M25 128H175"/>
            <path d="M40 128V65H160V128"/>
            <path d="M65 128V75Q100 25 135 75V128"/>
            <path d="M78 128V83Q100 50 122 83V128"/>
            <path d="M45 65Q100 0 155 65Z"/>
            <path d="M100 12V0"/>
            <path d="M15 128V45H32V128"/>
            <path d="M168 128V45H185V128"/>
            <path d="M12 45Q23 20 35 45Z"/>
            <path d="M165 45Q176 20 188 45Z"/>
            <path d="M40 95H65M135 95H160"/>
            <path d="M47 128V104H57V128"/>
            <path d="M143 128V104H153V128"/>
            <path d="M8 141H192"/>
        </svg>`;

    const compass = `
        <svg viewBox="0 0 200 200"
             fill="none"
             stroke="currentColor"
             aria-hidden="true">
            <circle cx="100" cy="100" r="86"/>
            <circle cx="100" cy="100" r="76"/>
            <circle cx="100" cy="100" r="64"
                    stroke-dasharray="2 5"/>
            <circle cx="100" cy="100" r="42"/>
            <path d="M100 15L117 83L185 100
                     L117 117L100 185L83 117
                     L15 100L83 83Z"
                  fill="#a27b3d"
                  stroke="#e2c18a"/>
            <path d="M100 15V100L117 83Z"
                  fill="#f1d7a0"/>
            <path d="M185 100H100L117 117Z"
                  fill="#e6c68c"/>
            <path d="M100 185V100L83 117Z"
                  fill="#e6c68c"/>
            <path d="M15 100H100L83 83Z"
                  fill="#e6c68c"/>
            <circle cx="100" cy="100" r="8"
                    fill="#523419"/>
            <g fill="#e1c38c"
               stroke="none"
               font-family="Georgia"
               font-size="13"
               text-anchor="middle">
                <text x="100" y="12">N</text>
                <text x="100" y="198">S</text>
                <text x="192" y="104">E</text>
                <text x="8" y="104">W</text>
            </g>
        </svg>`;

    function gear(reverse = false) {
        const teeth = Array.from(
            {length: 20},
            (_,i) => `
                <rect x="91" y="4"
                      width="18" height="24" rx="2"
                      transform="rotate(${i*18} 100 100)"
                      fill="#a77c3d"
                      stroke="#503319"
                      stroke-width="2"/>
            `
        ).join("");

        const spokes = Array.from(
            {length: 6},
            (_,i) => `
                <rect x="91" y="32"
                      width="18" height="60"
                      transform="rotate(${i*60} 100 100)"
                      fill="#9a7035"
                      stroke="#543719"
                      stroke-width="2"/>
            `
        ).join("");

        return `
            <svg class="vr-gear ${reverse ? "reverse" : ""}"
                 viewBox="0 0 200 200"
                 aria-hidden="true">
                ${teeth}
                <circle cx="100" cy="100" r="78"
                        fill="none"
                        stroke="#ae8244"
                        stroke-width="18"/>
                <circle cx="100" cy="100" r="85"
                        fill="none"
                        stroke="#d5b16b"
                        stroke-width="2"/>
                ${spokes}
                <circle cx="100" cy="100" r="25"
                        fill="#a27a3c"
                        stroke="#513419"
                        stroke-width="4"/>
                <circle cx="100" cy="100" r="10"
                        fill="#372312"
                        stroke="#d3ad66"
                        stroke-width="3"/>
            </svg>`;
    }

    const clock = `
        <svg viewBox="0 0 100 100"
             aria-hidden="true">
            <circle cx="50" cy="50" r="43"
                    fill="none"
                    stroke="#72502d"
                    stroke-dasharray="1 3"/>
            <g font-family="Georgia"
               font-size="10"
               fill="#40291a"
               text-anchor="middle">
                <text x="50" y="16">XII</text>
                <text x="84" y="54">III</text>
                <text x="50" y="90">VI</text>
                <text x="16" y="54">IX</text>
            </g>
            <path d="M50 50L30 30M50 50L73 34"
                  stroke="#3b281a"
                  stroke-width="3"
                  stroke-linecap="round"/>
            <path d="M50 50L55 80"
                  stroke="#8b3325"/>
            <circle cx="50" cy="50" r="4"
                    fill="#775022"/>
        </svg>`;

    function init() {
        const dialog = document.querySelector("#booking");

        if (!dialog || dialog.dataset.chamberReady)
            return;

        const close = dialog.querySelector(".close-dialog");
        const eyebrow = dialog.querySelector(".eyebrow");
        const heading = dialog.querySelector("h2");
        const sessions = [...dialog.querySelectorAll(".session")];
        const status = dialog.querySelector("#booking-status");

        const description = [...dialog.children].find(
            el => el.tagName === "P" && el !== status
        );

        if (!close || !heading || sessions.length !== 2) {
            console.warn("Meeting chamber structure not found.");
            return;
        }

        dialog.dataset.chamberReady = "true";

        const layout = document.createElement("div");
        layout.className = "vr-chamber-layout";

        const left = document.createElement("aside");
        left.className =
            "vr-chamber-panel vr-chamber-left";
        left.setAttribute("aria-hidden","true");

        left.innerHTML = `
            <div class="vr-brass-plaque">
                <strong>VIRASAT.</strong>
                <small>ESTABLISHED 2026</small>
            </div>

            <div class="vr-parchment">
                ${architecture}
                <p><em>A private invitation.</em></p>
                <p>Every enduring creation begins
                with a meaningful conversation.</p>
                <p>Let us discover what we can
                build together.</p>
                <div class="vr-wax-seal">V</div>
            </div>

            <div class="vr-books">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div class="vr-brass-plaque"
                 style="margin:20px 0 0">
                <small>DESIGN · ENGINEERING</small>
                <small>HERITAGE · IDENTITY</small>
            </div>
        `;

        const main = document.createElement("div");
        main.className =
            "vr-chamber-panel vr-chamber-main";

        const counter = document.createElement("div");
        counter.className = "vr-counter";
        counter.setAttribute("aria-hidden","true");

        counter.innerHTML = `
            <span>0</span>
            <span>1</span>
            <span>/</span>
            <span>2</span>
            <span>6</span>
        `;

        main.appendChild(counter);

        if (eyebrow) main.appendChild(eyebrow);

        main.appendChild(heading);

        const porthole = document.createElement("div");
        porthole.className = "vr-porthole";
        porthole.setAttribute("aria-hidden","true");
        porthole.innerHTML = compass;

        main.appendChild(porthole);

        if (description) main.appendChild(description);

        // Move existing buttons instead of replacing them.
        // Existing Cal.com click listeners remain attached.

        sessions.forEach(button => {
            main.appendChild(button);
        });

        if (status) main.appendChild(status);

        const right = document.createElement("aside");
        right.className =
            "vr-chamber-panel vr-mechanical-bay";
        right.setAttribute("aria-hidden","true");

        right.innerHTML = `
            <div class="vr-lamp"></div>
            <div class="vr-pipe"></div>
            ${gear()}
            ${gear(true)}
            <div class="vr-clock">${clock}</div>
            <div class="vr-pipe"></div>
            <div class="vr-blueprint">
                ${architecture}
            </div>
        `;

        layout.append(left,main,right);
        dialog.appendChild(layout);

        const footer = document.createElement("div");
        footer.className = "vr-chamber-footer";
        footer.textContent =
            "VIRASAT STUDIO / INDIA";
        dialog.appendChild(footer);

        heading.id = heading.id || "vr-booking-title";

        if (!dialog.hasAttribute("aria-labelledby")) {
            dialog.setAttribute(
                "aria-labelledby",
                heading.id
            );
        }

        console.info("VIRASAT Mechanical Chamber ready.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",init);
    } else {
        init();
    }
})();