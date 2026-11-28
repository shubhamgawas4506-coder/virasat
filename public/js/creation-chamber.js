(() => {
    "use strict";

    function init() {
        const home = document.querySelector("#home");

        if (!home || document.getElementById("vr-creation-chamber")) {
            return;
        }

        const process = home.querySelector(".process-grid");
        const anchor = process
            ? process.closest("section")
            : home.querySelector(".vr-legacy-section,.closing");

        if (!anchor || anchor === home) {
            console.warn("Creation Chamber: insertion point not found.");
            return;
        }

        const section = document.createElement("section");
        section.id = "vr-creation-chamber";
        section.setAttribute("aria-label","Our creative process");

        const blueprint = `
            <svg viewBox="0 0 160 110" fill="none"
                 stroke="currentColor" stroke-width=".8">
                <circle cx="80" cy="55" r="43"/>
                <circle cx="80" cy="55" r="33"/>
                <circle cx="80" cy="55" r="20"/>
                <path d="M0 55H160M80 0V110
                         M40 15L120 95M120 15L40 95
                         M20 10H140V100H20Z"/>
                <path d="M5 5H155M5 105H155"
                      stroke-dasharray="3 4"/>
                <path d="M58 55L80 30L102 55L80 80Z"/>
            </svg>
        `;

        function consolePanel(side,label) {
            return `
                <div class="vrc-console vrc-console-${side}">
                    <span class="vrc-console-label">${label}</span>
                    <div class="vrc-gauge"></div>
                    <div class="vrc-switches">
                        ${"<i></i>".repeat(8)}
                    </div>
                    <div class="vrc-vents"></div>
                </div>
            `;
        }

        section.innerHTML = `
            <div class="vrc-sticky">

                <div class="vrc-grid" aria-hidden="true"></div>

                <div class="vrc-header">
                    <span class="vrc-kicker">
                        VIRASAT / THE CREATION CHAMBER
                    </span>
                    <h2>The art of<br><em>building tomorrow.</em></h2>
                </div>

                <div class="vrc-world" aria-hidden="true">

                    <div class="vrc-desk"></div>

                    <svg class="vrc-cables"
                         viewBox="0 0 850 510" fill="none">
                        <path d="M100 320C100 490 350 460 380 340"
                              stroke="#121612" stroke-width="8"/>
                        <path d="M750 320C800 490 530 480 500 350"
                              stroke="#121612" stroke-width="7"/>
                        <path d="M80 0C160 180 20 170 120 300"
                              stroke="#171b16" stroke-width="5"/>
                    </svg>

                    ${consolePanel("left","SYSTEM / 01")}
                    ${consolePanel("right","CONTROL / 02")}

                    <div class="vrc-paper vrc-paper-one">
                        <small>FIG. 01 / STRUCTURE</small>
                        ${blueprint}
                    </div>

                    <div class="vrc-paper vrc-paper-two">
                        <small>FIG. 02 / ENGINEERING</small>
                        ${blueprint}
                    </div>

                    <div class="vrc-paper vrc-paper-three">
                        <small>FIG. 03 / BLUEPRINT</small>
                        ${blueprint}
                    </div>

                    <div class="vrc-computer">

                        <div class="vrc-monitor">

                            <div class="vrc-screen">
                                <span class="vrc-screen-label">
                                    VIRASAT SYSTEMS / 2026
                                </span>
                                <strong class="vrc-screen-title">
                                    VIRASAT.
                                </strong>
                                <span class="vrc-screen-copy">
                                    Initialising creative systems...
                                </span>
                                <div class="vrc-screen-bar">
                                    <i></i>
                                </div>
                            </div>

                            <span class="vrc-led"></span>
                        </div>

                        <div class="vrc-monitor-base"></div>
                    </div>

                    <div class="vrc-keyboard">
                        ${"<i></i>".repeat(48)}
                    </div>
                </div>

                <div class="vrc-caption">
                    <strong>Every legacy begins with an idea.</strong>
                    <p>Scroll to explore our creative process.</p>
                </div>

                <span class="vrc-chapter">01 / 05</span>

                <div class="vrc-progress">
                    <i></i>
                </div>
            </div>
        `;

        anchor.before(section);

        const world = section.querySelector(".vrc-world");
        const computer = section.querySelector(".vrc-computer");
        const left = section.querySelector(".vrc-console-left");
        const right = section.querySelector(".vrc-console-right");
        const papers = [...section.querySelectorAll(".vrc-paper")];
        const gauges = [...section.querySelectorAll(".vrc-gauge")];
        const keyboard = section.querySelector(".vrc-keyboard");
        const screenTitle = section.querySelector(".vrc-screen-title");
        const screenCopy = section.querySelector(".vrc-screen-copy");
        const screenBar = section.querySelector(".vrc-screen-bar i");
        const progress = section.querySelector(".vrc-progress i");
        const caption = section.querySelector(".vrc-caption strong");
        const description = section.querySelector(".vrc-caption p");
        const chapter = section.querySelector(".vrc-chapter");

        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        const mobile = matchMedia("(max-width:700px)");

        const stages = [
            {
                title:"VIRASAT.",
                screen:"Initialising creative systems...",
                heading:"Every legacy begins with an idea.",
                text:"Scroll to explore our creative process."
            },
            {
                title:"DISCOVER",
                screen:"Analysing requirements / defining direction",
                heading:"Understanding the vision.",
                text:"We begin with your ambitions, identity and purpose."
            },
            {
                title:"DESIGN",
                screen:"Constructing interfaces / visual architecture",
                heading:"Giving imagination a structure.",
                text:"Thoughtful design becomes a distinctive digital identity."
            },
            {
                title:"DEVELOP",
                screen:"Building systems / validating functionality",
                heading:"Engineering every detail.",
                text:"Precision, performance and technology come together."
            },
            {
                title:"DELIVER",
                screen:"Systems ready / launch sequence complete",
                heading:"Built to endure.",
                text:"A meaningful digital experience, ready for tomorrow."
            }
        ];

        const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
        const smooth = v => {
            v = clamp(v);
            return v*v*(3-2*v);
        };

        let visible = false;
        let frame = 0;
        let lastStage = -1;

        function update() {
            frame = 0;

            if (!visible || !section.getClientRects().length) return;

            const rect = section.getBoundingClientRect();
            const stickyHeight = section.firstElementChild.clientHeight;
            const distance = Math.max(1,section.offsetHeight-stickyHeight);

            const p = motion.matches
                ? .65
                : clamp(-rect.top/distance);

            const expand = smooth((p-.08)/.30);
            const contract = smooth((p-.76)/.24);
            const spread = expand*(1-contract);
            const amplitude = mobile.matches ? .45 : 1;

            const scale =
                (mobile.matches ? 1.25 : 1.65)
                - expand*.65
                - contract*.15;

            const tilt = Math.sin(p*Math.PI*2)*7*amplitude;
            const cameraY = Math.sin(p*Math.PI)*-15;

            world.style.transform =
                `translate(-50%,calc(-50% + ${cameraY}px))
                 scale(${scale})
                 rotateX(${tilt}deg)
                 rotateY(${tilt*.7}deg)`;

            computer.style.transform =
                `translateZ(${(1-expand)*100}px)
                 translateY(${-spread*25}px)`;

            left.style.transform =
                `translate3d(${-spread*85*amplitude}px,
                 ${spread*12}px,${spread*55}px)
                 rotateY(${spread*13}deg)`;

            right.style.transform =
                `translate3d(${spread*85*amplitude}px,
                 ${spread*12}px,${spread*55}px)
                 rotateY(${-spread*13}deg)`;

            left.style.opacity = .15+expand*.85;
            right.style.opacity = .15+expand*.85;

            papers.forEach((paper,i) => {
                const direction = i===0 ? -1 : 1;
                const x = direction*spread*(65+i*20)*amplitude;
                const y = (i===2 ? 65 : -75)*spread;
                const rotation = direction*(8+spread*12);

                paper.style.transform =
                    `translate3d(${x}px,${y}px,
                    ${spread*(80+i*25)}px)
                    rotateZ(${rotation}deg)`;

                paper.style.opacity = clamp(spread*1.7);
            });

            keyboard.style.transform =
                `translateY(${spread*25}px)
                 rotateX(${45-spread*15}deg)`;

            gauges.forEach((gauge,i) => {
                gauge.style.setProperty(
                    "--needle",
                    `${-100+p*220+i*20}deg`
                );
            });

            const stage = Math.min(4,Math.floor(p*5));

            if (stage !== lastStage) {
                const data = stages[stage];

                screenTitle.textContent = data.title;
                screenCopy.textContent = data.screen;
                caption.textContent = data.heading;
                description.textContent = data.text;

                chapter.textContent =
                    String(stage+1).padStart(2,"0")+" / 05";

                lastStage = stage;
            }

            progress.style.width = `${p*100}%`;
            screenBar.style.width = `${p*100}%`;
        }

        function schedule() {
            if (!frame && visible) {
                frame = requestAnimationFrame(update);
            }
        }

        const observer = new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;

            if (visible) schedule();

            if (!visible && frame) {
                cancelAnimationFrame(frame);
                frame = 0;
            }
        },{rootMargin:"100px"});

        observer.observe(section);

        window.addEventListener("scroll",schedule,{passive:true});
        window.addEventListener("resize",schedule,{passive:true});
        window.addEventListener("hashchange",schedule);

        if (motion.addEventListener) {
            motion.addEventListener("change",schedule);
        }

        console.info("VIRASAT Creation Chamber initialised.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",init);
    } else {
        init();
    }
})();

// VRC V2 ENGINE START

(() => {
    "use strict";

    function enhance() {
        const section = document.getElementById(
            "vr-creation-chamber"
        );

        if (!section || section.dataset.v2Ready) {
            return;
        }

        section.dataset.v2Ready = "true";

        const sticky = section.querySelector(".vrc-sticky");
        const world = section.querySelector(".vrc-world");
        const computer = section.querySelector(".vrc-computer");
        const left = section.querySelector(".vrc-console-left");
        const right = section.querySelector(".vrc-console-right");
        const keyboard = section.querySelector(".vrc-keyboard");
        const cables = section.querySelector(".vrc-cables");

        const papers = [
            ...section.querySelectorAll(".vrc-paper")
        ];

        const gauges = [
            ...section.querySelectorAll(".vrc-gauge")
        ];

        const screen = section.querySelector(".vrc-screen");
        const screenTitle = section.querySelector(".vrc-screen-title");
        const caption = section.querySelector(".vrc-caption");

        const reduced = matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const mobile = matchMedia("(max-width:700px)");

        const atmosphere = document.createElement("div");
        atmosphere.className = "vrc-atmosphere";
        atmosphere.setAttribute("aria-hidden","true");

        sticky.appendChild(atmosphere);

        const dust = [];

        for (let i = 0; i < 12; i++) {
            const particle = document.createElement("i");

            particle.className = "vrc-dust";
            particle.style.left = `${(i*37+11)%100}%`;
            particle.style.top = `${(i*23+17)%100}%`;

            atmosphere.appendChild(particle);
            dust.push(particle);
        }

        const cablePaths = [
            "M100 320C100 490 350 460 380 340",
            "M750 320C800 490 530 480 500 350",
            "M80 0C160 180 20 170 120 300",
            "M760 0C650 90 810 180 700 260",
            "M420 0C390 70 520 80 480 140"
        ];

        const svgNS = "http://www.w3.org/2000/svg";

        cables.replaceChildren();

        const wires = cablePaths.map((d,i) => {
            const base = document.createElementNS(svgNS,"path");

            base.setAttribute("d",d);
            base.setAttribute("fill","none");
            base.setAttribute("stroke","#111710");
            base.setAttribute("stroke-width",i%2 ? "7" : "9");
            base.setAttribute("stroke-linecap","round");

            const highlight = document.createElementNS(
                svgNS,"path"
            );

            highlight.setAttribute("d",d);
            highlight.setAttribute("fill","none");
            highlight.setAttribute("stroke","#687260");
            highlight.setAttribute("stroke-width","1.5");
            highlight.setAttribute("opacity",".55");

            const signal = document.createElementNS(
                svgNS,"path"
            );

            signal.setAttribute("d",d);
            signal.setAttribute(
                "class",
                i%2
                    ? "vrc-signal vrc-signal-amber"
                    : "vrc-signal"
            );

            cables.append(base,highlight,signal);

            return {base,highlight,signal};
        });

        const clamp = (v,a=0,b=1) =>
            Math.max(a,Math.min(b,v));

        function ease(v) {
            v = clamp(v);
            return v*v*(3-2*v);
        }

        let current = 0;
        let target = 0;
        let frame = 0;
        let active = false;
        let previousTime = 0;
        let previousStage = "";

        function readProgress() {
            const rect = section.getBoundingClientRect();

            const distance = Math.max(
                1,
                section.offsetHeight-sticky.clientHeight
            );

            target = clamp(-rect.top/distance);
        }

        function render(time) {
            frame = 0;

            if (!active || document.hidden) return;

            const delta = previousTime
                ? Math.min(time-previousTime,50)
                : 16.67;

            previousTime = time;

            const damping = 1-Math.exp(-delta/105);

            current += (target-current)*damping;

            if (Math.abs(target-current)<.0001) {
                current = target;
            }

            const p = reduced.matches ? .5 : current;

            const clock = time*.001;
            const intensity = mobile.matches ? .45 : 1;

            const opening = ease(p/.28);
            const closing = ease((p-.78)/.22);
            const spread = opening*(1-closing);

            const ambient = reduced.matches
                ? 0
                : Math.sin(clock*.85)*3;

            const titleOpacity = 1-ease((p-.03)/.20);

            section.style.setProperty(
                "--vrc-progress",p
            );

            section.style.setProperty(
                "--vrc-title-opacity",titleOpacity
            );

            const scale = mobile.matches
                ? 1.18-opening*.40-closing*.10
                : 1.48-opening*.57-closing*.14;

            const cameraY =
                -Math.sin(p*Math.PI)*28+ambient;

            const cameraX =
                Math.sin(p*Math.PI*2)*14*intensity;

            const tiltX =
                Math.sin(p*Math.PI*2)*5*intensity;

            const tiltY =
                Math.sin(p*Math.PI*1.6)*8*intensity;

            world.style.transform = `
                translate3d(
                    calc(-50% + ${cameraX}px),
                    calc(-50% + ${cameraY}px),
                    0
                )
                scale(${scale})
                rotateX(${tiltX}deg)
                rotateY(${tiltY}deg)
            `;

            computer.style.transform = `
                translate3d(
                    0,
                    ${-spread*32+ambient}px,
                    ${(1-opening)*75+spread*35}px
                )
                rotateY(${Math.sin(p*Math.PI)*-5}deg)
            `;

            left.style.transform = `
                translate3d(
                    ${-spread*115*intensity}px,
                    ${spread*18+ambient}px,
                    ${spread*55}px
                )
                rotateY(${spread*16}deg)
                rotateZ(${-spread*2}deg)
            `;

            right.style.transform = `
                translate3d(
                    ${spread*115*intensity}px,
                    ${spread*12-ambient}px,
                    ${spread*65}px
                )
                rotateY(${-spread*16}deg)
                rotateZ(${spread*2}deg)
            `;

            left.style.opacity = .12+opening*.88;
            right.style.opacity = .12+opening*.88;

            papers.forEach((paper,i) => {
                const direction = i===0 ? -1 : 1;

                const floating = reduced.matches
                    ? 0
                    : Math.sin(clock*(.75+i*.17)+i)*9;

                const x =
                    direction*spread*(75+i*25)*intensity;

                const y =
                    (i===2 ? 75 : -80)*spread+floating;

                const rotation =
                    direction*(5+spread*13)+floating*.18;

                paper.style.transform = `
                    translate3d(
                        ${x}px,
                        ${y}px,
                        ${spread*(70+i*40)}px
                    )
                    rotateZ(${rotation}deg)
                    rotateY(${floating*.5}deg)
                `;

                paper.style.opacity = clamp(spread*1.8);
            });

            keyboard.style.transform = `
                translate3d(
                    0,
                    ${spread*28}px,
                    ${spread*25}px
                )
                rotateX(${45-spread*12}deg)
            `;

            gauges.forEach((gauge,i) => {
                const movement = reduced.matches
                    ? 0
                    : Math.sin(clock*1.4+i)*3;

                gauge.style.setProperty(
                    "--needle",
                    `${-90+p*210+i*25+movement}deg`
                );
            });

            const sway = reduced.matches
                ? 0
                : Math.sin(clock*.8)*8;

            const dynamicPaths = [
                `M${100-spread*50} 320
                 C${100-spread*35} ${490+sway}
                 350 460 380 340`,

                `M${750+spread*50} 320
                 C${800+spread*35} ${490-sway}
                 530 480 500 350`,

                `M80 0C${160+sway} 180
                 20 170 ${120-spread*35} 300`,

                `M760 0C${650-sway} 90
                 810 180 ${700+spread*35} 260`,

                `M420 0C${390+sway} 70
                 520 80 480 ${140-spread*15}`
            ];

            wires.forEach((wire,i) => {
                const d = dynamicPaths[i];

                wire.base.setAttribute("d",d);
                wire.highlight.setAttribute("d",d);
                wire.signal.setAttribute("d",d);

                wire.signal.setAttribute(
                    "stroke-dashoffset",
                    String(-clock*35-i*45)
                );

                wire.signal.style.opacity =
                    String(.2+spread*.6);
            });

            if (!mobile.matches) {
                dust.forEach((particle,i) => {
                    const x =
                        Math.sin(clock*.25+i)*20;

                    const y =
                        Math.cos(clock*.18+i)*28;

                    particle.style.transform =
                        `translate3d(${x}px,${y}px,0)`;

                    particle.style.opacity =
                        String(.15+spread*.2);
                });
            }

            if (screenTitle.textContent!==previousStage) {
                previousStage = screenTitle.textContent;

                screen.classList.remove("vrc-screen-change");
                caption.classList.remove("vrc-caption-change");

                void screen.offsetWidth;

                screen.classList.add("vrc-screen-change");
                caption.classList.add("vrc-caption-change");
            }

            if (active && !reduced.matches) {
                frame = requestAnimationFrame(render);
            }
        }

        function start() {
            if (!frame && active && !document.hidden) {
                previousTime = 0;
                frame = requestAnimationFrame(render);
            }
        }

        function stop() {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            previousTime = 0;
        }

        const observer = new IntersectionObserver(
            entries => {
                active = entries[0].isIntersecting;

                if (active) {
                    readProgress();
                    current = target;
                    start();
                } else {
                    stop();
                }
            },
            {threshold:0}
        );

        observer.observe(section);

        window.addEventListener("scroll",() => {
            if (!active) return;
            readProgress();
            start();
        },{passive:true});

        window.addEventListener("resize",() => {
            readProgress();
            start();
        },{passive:true});

        document.addEventListener(
            "visibilitychange",
            () => document.hidden ? stop() : start()
        );

        reduced.addEventListener("change",start);

        console.info(
            "VIRASAT Creation Chamber V2 ready."
        );
    }

    if (document.readyState==="loading") {
        document.addEventListener(
            "DOMContentLoaded",enhance
        );
    } else {
        enhance();
    }
})();

// VRC V2 ENGINE END
