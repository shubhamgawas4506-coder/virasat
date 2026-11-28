(() => {
    "use strict";

    const key = `
    <svg viewBox="0 0 220 100" aria-hidden="true">
        <defs>
            <linearGradient id="atelierGold" x2=".3" y2="1">
                <stop stop-color="#fff0b6"/>
                <stop offset=".3" stop-color="#b99149"/>
                <stop offset=".6" stop-color="#705020"/>
                <stop offset="1" stop-color="#d7b779"/>
            </linearGradient>
        </defs>
        <g fill="url(#atelierGold)" stroke="#52371c" stroke-width="2">
            <path d="M65 40H201V55H190V76H176V60H165V73H151V55H65Z"/>
            <ellipse cx="42" cy="48" rx="34" ry="35"/>
            <ellipse cx="42" cy="48" rx="20" ry="22"
                fill="#49301d"/>
            <path d="M72 33H82V62H72Z"/>
            <path d="M86 36H94V59H86Z"/>
        </g>
        <path d="M98 44H195" stroke="#ffe6a1"
            stroke-width="2" opacity=".7"/>
    </svg>`;

    const watch = `
    <svg viewBox="0 0 160 185" aria-hidden="true">
        <defs>
            <radialGradient id="watchMetal">
                <stop stop-color="#e6c17d"/>
                <stop offset=".7" stop-color="#96703b"/>
                <stop offset="1" stop-color="#52361c"/>
            </radialGradient>
        </defs>
        <ellipse cx="80" cy="14" rx="12" ry="10"
            fill="none" stroke="#b58d48" stroke-width="5"/>
        <rect x="69" y="22" width="22" height="14"
            rx="3" fill="#b58d48"/>
        <circle cx="80" cy="106" r="73"
            fill="url(#watchMetal)" stroke="#51371e" stroke-width="3"/>
        <circle cx="80" cy="106" r="62"
            fill="#ead7ac" stroke="#8c6739" stroke-width="3"/>
        <circle cx="80" cy="106" r="53"
            fill="none" stroke="#9e8050" stroke-dasharray="2 5"/>
        <g fill="#49321f" font-family="Georgia"
            font-size="14" text-anchor="middle">
            <text x="80" y="64">XII</text>
            <text x="128" y="111">III</text>
            <text x="80" y="157">VI</text>
            <text x="32" y="111">IX</text>
        </g>
        <path d="M80 106L58 77M80 106L116 91"
            stroke="#49321f" stroke-width="4"
            stroke-linecap="round"/>
        <path d="M80 106L86 145"
            stroke="#8d2e23" stroke-width="1.5"/>
        <circle cx="80" cy="106" r="5" fill="#805627"/>
    </svg>`;

    function prop(board, className, content) {
        const element = document.createElement("div");
        element.className = "vr-atelier-prop " + className;
        element.setAttribute("aria-hidden", "true");
        element.innerHTML = content;
        board.appendChild(element);
    }

    function decorate(board, process) {
        if (!board || board.dataset.atelierReady) return;

        board.dataset.atelierReady = "true";

        prop(board, "vr-antique-key", key);
        prop(board, "vr-pocket-watch", watch);

        prop(board, "vr-architect-sketch",
            `<img src="assets/images/palace.svg" alt="">`);

        prop(board, "vr-handwritten-note",
            process
                ? "Every legacy begins with a single idea."
                : "Rooted in heritage. Crafted for tomorrow."
        );

        const lamp = document.createElement("div");
        lamp.className = "vr-studio-lamp";
        lamp.setAttribute("aria-hidden", "true");
        board.appendChild(lamp);

        if (!process) return;

        const cards = [...board.querySelectorAll(":scope > article")];

        const ns = "http://www.w3.org/2000/svg";
        const threads = document.createElementNS(ns, "svg");

        threads.classList.add("vr-process-thread");
        threads.setAttribute("aria-hidden", "true");
        board.appendChild(threads);

        cards.forEach(card => {
            const pin = document.createElement("span");
            pin.className = "vr-process-pin";
            pin.setAttribute("aria-hidden", "true");
            card.appendChild(pin);
        });

        function draw() {
            const bounds = board.getBoundingClientRect();

            if (!bounds.width || !bounds.height) return;

            threads.setAttribute("viewBox",
                `0 0 ${bounds.width} ${bounds.height}`);

            threads.replaceChildren();

            const pins = cards.map(card => {
                const pin = card.querySelector(".vr-process-pin");
                const r = pin.getBoundingClientRect();

                return {
                    x: r.left - bounds.left + r.width / 2,
                    y: r.top - bounds.top + r.height / 2
                };
            });

            [[0,1],[1,2],[2,3]].forEach(([a,b]) => {
                if (!pins[a] || !pins[b]) return;

                const path = document.createElementNS(ns,"path");

                path.setAttribute("d",
                    `M${pins[a].x} ${pins[a].y}
                     Q${(pins[a].x+pins[b].x)/2}
                     ${Math.min(pins[a].y,pins[b].y)-45}
                     ${pins[b].x} ${pins[b].y}`);

                path.setAttribute("fill","none");
                path.setAttribute("stroke","#90271d");
                path.setAttribute("stroke-width","3");
                path.setAttribute("stroke-linecap","round");

                threads.appendChild(path);
            });
        }

        draw();

        if ("ResizeObserver" in window) {
            new ResizeObserver(draw).observe(board);
        }

        window.addEventListener("resize",draw);
    }

    function init() {
        const home = document.querySelector("#home");
        if (!home) return;

        function apply() {
            decorate(
                home.querySelector("#home-services.vr-vision-board"),
                false
            );

            decorate(
                home.querySelector(".process-grid.vr-cabinet"),
                true
            );
        }

        apply();

        const observer = new MutationObserver(() => {
            apply();

            if (home.querySelectorAll(
                '[data-atelier-ready="true"]'
            ).length >= 2) {
                observer.disconnect();
            }
        });

        observer.observe(home,{
            childList:true,
            subtree:true,
            attributes:true,
            attributeFilter:["class"]
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",init);
    } else {
        init();
    }
})();