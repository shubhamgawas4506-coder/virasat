(() => {
    const illustrations = [
        `<path d="M35 125V55Q100-20 165 55V125Z"/>
         <path d="M52 125V61Q100 7 148 61V125"/>
         <path d="M70 125V70Q100 35 130 70V125"/>
         <path d="M25 125H175M35 55H165"/>
         <path d="M45 130H155M20 140H180"/>`,

        `<rect x="43" y="22" width="114" height="108"/>
         <rect x="51" y="30" width="98" height="92"/>
         <path d="M60 106L87 68L109 90L128 58L140 106Z"/>
         <circle cx="80" cy="48" r="9"/>
         <path d="M35 140H165M100 12V22"/>`,

        `<path d="M30 20V125H177"/>
         <path d="M48 107L78 79L108 91L137 44L169 26"/>
         <rect x="50" y="91" width="17" height="34"/>
         <rect x="82" y="72" width="17" height="53"/>
         <rect x="114" y="52" width="17" height="73"/>
         <rect x="146" y="35" width="17" height="90"/>`,

        `<circle cx="100" cy="75" r="57"/>
         <circle cx="100" cy="75" r="48"/>
         <path d="M100 25L150 75L100 125L50 75Z"/>
         <path d="M73 52L100 108L127 52"/>
         <path d="M66 52H83M117 52H134"/>
         <circle cx="100" cy="75" r="4"/>`,

        `<path d="M100 15L151 35V79Q145 115 100 138
                  Q55 115 49 79V35Z"/>
         <path d="M100 27L139 43V78Q133 104 100 124
                  Q67 104 61 78V43Z"/>
         <path d="M76 77L94 95L126 59"/>
         <path d="M31 45L15 75L31 105M169 45L185 75L169 105"/>`,

        `<path d="M100 13Q130 45 122 96H78Q70 45 100 13Z"/>
         <circle cx="100" cy="52" r="12"/>
         <path d="M78 70L57 102L78 96M122 70L143 102L122 96"/>
         <path d="M88 103L100 139L112 103"/>
         <path d="M25 125H70M130 125H175"/>
         <path d="M30 35H48M39 26V44M150 25H168M159 16V34"/>`
    ];

    const notes = [
        "Digital architecture, built to endure.",
        "An identity worth remembering.",
        "Finding meaning within complexity.",
        "Distinctive by design. Timeless by intent.",
        "Building trust, preserving credibility.",
        "From first vision to final launch."
    ];

    const angles = [-3,2,-2,2,-3,2];

    function decorate() {
        const board = document.querySelector(
            "#home #home-services"
        );

        if (!board || board.dataset.architectReady)
            return;

        const cards = Array.from(board.children);

        if (cards.length !== 6) return;

        const names = [
            "Website Development",
            "Portfolio Design",
            "Data Analysis",
            "Brand Identity",
            "Reputation Engine",
            "Launch Pad 360"
        ];

        if (!cards.every((card,i) =>
            card.textContent.includes(names[i])
        )) return;

        board.dataset.architectReady = "true";
        board.classList.add("vr-vision-board");

        cards.forEach((card,index) => {
            card.classList.add("vr-service-document");

            card.style.setProperty(
                "--vr-angle",
                angles[index] + "deg"
            );

            const original = document.createElement("div");
            original.hidden = true;

            while (card.firstChild) {
                original.appendChild(card.firstChild);
            }

            card.appendChild(original);

            card.insertAdjacentHTML("beforeend", `
                <div class="vr-document-art">
                    <svg viewBox="0 0 200 150"
                         aria-hidden="true"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.8"
                         stroke-linecap="round"
                         stroke-linejoin="round">
                        ${illustrations[index]}
                    </svg>
                </div>
                <span class="vr-document-index">
                    DISCIPLINE / 0${index + 1}
                </span>
                <strong class="vr-document-title">
                    ${names[index]}
                </strong>
                <span class="vr-document-note">
                    ${notes[index]}
                </span>
                <span class="vr-document-action">
                    Explore discipline &#8599;
                </span>
            `);

            const nestedLink = original.querySelector(
                "a,button"
            );

            if (nestedLink && !card.matches("a,button")) {
                card.tabIndex = 0;
                card.setAttribute("role","link");

                card.addEventListener("click",event => {
                    if (!original.contains(event.target)) {
                        nestedLink.click();
                    }
                });

                card.addEventListener("keydown",event => {
                    if (event.key === "Enter") {
                        event.preventDefault();
                        nestedLink.click();
                    }
                });
            }
        });

        const heading = document.createElement("div");
        heading.className = "vr-board-heading";
        heading.textContent = "THE ARCHITECT'S BLUEPRINT";
        board.prepend(heading);

        const signature = document.createElement("div");
        signature.className = "vr-board-signature";
        signature.textContent =
            "Six disciplines. Woven into one legacy.";
        board.appendChild(signature);

        const ns = "http://www.w3.org/2000/svg";
        const threads = document.createElementNS(ns,"svg");

        threads.classList.add("vr-board-threads");
        threads.setAttribute("aria-hidden","true");
        board.prepend(threads);

        function drawThreads() {
            const bounds = board.getBoundingClientRect();

            if (!bounds.width || !bounds.height) return;

            threads.setAttribute(
                "viewBox",
                `0 0 ${bounds.width} ${bounds.height}`
            );

            threads.replaceChildren();

            const pins = cards.map(card => {
                const rect = card.getBoundingClientRect();

                return {
                    x: rect.left - bounds.left + rect.width / 2,
                    y: rect.top - bounds.top + 15
                };
            });

            const connections = [
                [0,1],[1,2],[2,5],
                [5,4],[4,3],[3,0],
                [0,4],[1,5]
            ];

            connections.forEach(([a,b]) => {
                const line = document.createElementNS(ns,"line");

                line.setAttribute("x1",pins[a].x);
                line.setAttribute("y1",pins[a].y);
                line.setAttribute("x2",pins[b].x);
                line.setAttribute("y2",pins[b].y);
                line.setAttribute("stroke","#792d22");
                line.setAttribute("stroke-width","2.5");
                line.setAttribute("opacity",".85");

                threads.appendChild(line);
            });
        }

        drawThreads();

        if ("ResizeObserver" in window) {
            const observer = new ResizeObserver(drawThreads);
            observer.observe(board);
        }

        window.addEventListener("resize",drawThreads);
    }

    function init() {
        decorate();

        const board = document.querySelector(
            "#home #home-services"
        );

        if (board && !board.dataset.architectReady) {
            const observer = new MutationObserver(() => {
                decorate();

                if (board.dataset.architectReady) {
                    observer.disconnect();
                }
            });

            observer.observe(board,{
                childList:true
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",init);
    } else {
        init();
    }
})();
