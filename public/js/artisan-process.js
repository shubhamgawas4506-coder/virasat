(() => {
    const icons = [
        `<svg viewBox="0 0 140 140" aria-hidden="true">
            <circle cx="70" cy="70" r="58"
                fill="#694a29" stroke="#d4b579" stroke-width="5"/>
            <circle cx="70" cy="70" r="48"
                fill="#ead7ad" stroke="#967244" stroke-width="2"/>
            <circle cx="70" cy="70" r="39"
                fill="none" stroke="#ad9269" stroke-dasharray="2 5"/>
            <path d="M70 26 L83 70 L70 114 L57 70 Z"
                fill="#7b3927" stroke="#52321e"/>
            <path d="M26 70 L70 57 L114 70 L70 83 Z"
                fill="#ac8851"/>
            <circle cx="70" cy="70" r="6" fill="#56391e"/>
            <g fill="#52391e" font-size="10"
                font-family="Georgia" text-anchor="middle">
                <text x="70" y="19">N</text>
                <text x="70" y="130">S</text>
                <text x="13" y="74">W</text>
                <text x="127" y="74">E</text>
            </g>
        </svg>`,

        `<svg viewBox="0 0 140 140" aria-hidden="true">
            <g transform="rotate(-6 70 70)">
                <rect x="16" y="13" width="100" height="116"
                    rx="3" fill="#e5cca0" stroke="#9b7747"/>
                <rect x="23" y="20" width="86" height="102"
                    fill="none" stroke="#b99a68"/>
                <g stroke="#765438" fill="none" stroke-width="2">
                    <path d="M33 99 V57 Q66 10 99 57 V99 Z"/>
                    <path d="M45 99 V62 Q66 32 87 62 V99"/>
                    <path d="M33 57 H99 M28 99 H104"/>
                    <path d="M38 60 V99 M94 60 V99"/>
                    <path d="M29 110 H102"/>
                </g>
            </g>
            <g transform="rotate(24 116 70)">
                <rect x="111" y="17" width="9" height="99"
                    fill="#78502c" stroke="#c8a66b"/>
                <path d="M111 116 L120 116 L115 130 Z"
                    fill="#dbc49b"/>
            </g>
        </svg>`,

        `<svg viewBox="0 0 140 140" aria-hidden="true">
            <rect x="10" y="18" width="120" height="92"
                rx="5" fill="#593a23" stroke="#c19a60"
                stroke-width="4"/>
            <rect x="19" y="27" width="102" height="74"
                rx="2" fill="#30291e" stroke="#92734a"/>
            <g stroke="#e0c58b" fill="none"
                stroke-width="4" stroke-linecap="round">
                <path d="M48 45 L32 64 L48 83"/>
                <path d="M92 45 L108 64 L92 83"/>
                <path d="M79 39 L61 89"/>
            </g>
            <path d="M60 110 V123 H80 V110"
                fill="#a8834d"/>
            <rect x="40" y="123" width="60" height="6"
                rx="2" fill="#684529"/>
        </svg>`,

        `<svg viewBox="0 0 140 140" aria-hidden="true">
            <g transform="rotate(-5 70 70)">
                <rect x="9" y="32" width="122" height="82"
                    rx="3" fill="#d7ba86" stroke="#8f6a3c"
                    stroke-width="2"/>
                <path d="M9 114 L70 64 L131 114"
                    fill="#e6d0a6" stroke="#aa8957"/>
                <path d="M9 32 L70 85 L131 32 Z"
                    fill="#efdbb3" stroke="#a78452"/>
                <circle cx="70" cy="79" r="17"
                    fill="#763b2c" stroke="#a66346"
                    stroke-width="3"/>
                <circle cx="70" cy="79" r="12"
                    fill="none" stroke="#b97a55"/>
                <text x="70" y="85" fill="#e0bc82"
                    font-family="Georgia" font-size="18"
                    text-anchor="middle">V</text>
            </g>
        </svg>`
    ];

    function init() {
        const grid = document.querySelector(
            "#home .process-grid"
        );

        if (!grid || grid.classList.contains("vr-cabinet"))
            return;

        const cards = Array.from(grid.children);

        if (cards.length !== 4) return;

        cards.forEach((card, index) => {
            const title = card.querySelector("h3");
            const description = card.querySelector("p");

            if (!title || !description) return;

            const number = document.createElement("span");
            number.className = "vr-stage-number";
            number.textContent =
                "STAGE " + String(index + 1).padStart(2, "0");

            const object = document.createElement("div");
            object.className = "vr-object";
            object.innerHTML = icons[index];

            const copy = document.createElement("div");
            copy.className = "vr-stage-copy";
            copy.append(title, description);

            card.replaceChildren(number, object, copy);
        });

        grid.classList.add("vr-cabinet");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
