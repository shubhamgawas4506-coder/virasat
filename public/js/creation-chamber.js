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
                              stroke="#30241a" stroke-width="8"/>
                        <path d="M750 320C800 490 530 480 500 350"
                              stroke="#30241a" stroke-width="7"/>
                        <path d="M80 0C160 180 20 170 120 300"
                              stroke="#49382a" stroke-width="5"/>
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
        const mobile = matchMedia("(max-width:700px), (pointer:coarse)");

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

        const sticky = section.querySelector(".vrc-sticky");
        const header = section.querySelector(".vrc-header");
        const cables = section.querySelector(".vrc-cables");

        const svgNS = "http://www.w3.org/2000/svg";

        const signals = [];

        [...cables.querySelectorAll("path")].forEach((path,i) => {
            path.setAttribute("stroke","#30241a");

            const signal = document.createElementNS(svgNS,"path");

            signal.setAttribute("d",path.getAttribute("d"));
            signal.setAttribute("class","vrc-signal");
            signal.setAttribute("fill","none");
            signal.setAttribute("stroke-width","1.8");
            signal.setAttribute("stroke-dasharray","7 110");
            signal.setAttribute("stroke-linecap","round");

            cables.appendChild(signal);
            signals.push(signal);
        });

        let visible = false;
        let frame = 0;
        let lastStage = -1;

        let current = 0;
        let target = 0;
        let previousTime = 0;

        let sectionTop = 0;
        let scrollDistance = 1;

        function measure() {
            sectionTop =
                section.getBoundingClientRect().top +
                window.scrollY;

            scrollDistance = Math.max(
                1,
                section.offsetHeight-sticky.clientHeight
            );
        }

        function readProgress() {
            target = clamp(
                (window.scrollY-sectionTop)/scrollDistance
            );
        }

        function update(time) {
            frame = 0;

            if (!visible || document.hidden) return;

            const dt = previousTime
                ? Math.min(time-previousTime,50)
                : 16.67;

            previousTime = time;

            const damping = 1-Math.exp(-dt/65);

            current += (target-current)*damping;

            if (Math.abs(target-current)<=.0008) {
                current = target;
            }

            const reduced = motion.matches;
            const small = mobile.matches;

            const p = reduced ? .55 : current;

            const expand = smooth(p/.32);
            const close = smooth((p-.78)/.22);
            const spread = expand*(1-close);

            const intensity = small ? .25 : 1;

            const float = Math.sin(p*Math.PI*3)*(small ? 3 : 7);

            const scale = small
                ? 1.00-expand*.18-close*.06
                : 1.28-expand*.38-close*.08;

            const tilt = small ? 0 : Math.sin(p*Math.PI*2)*3.5;

            const cameraY = -Math.sin(p*Math.PI)*18;

            header.style.opacity = reduced
                ? "1"
                : String(1-smooth((p-.04)/.23));

            header.style.transform =
                `translate3d(0,${-p*35}px,0)`;

            world.style.transform =
                `translate3d(-50%,calc(-50% + ${cameraY}px),0)
                 scale(${scale})
                 rotateX(${tilt}deg)
                 rotateY(${tilt*.7}deg)`;

            computer.style.transform =
                `translate3d(0,${-spread*24+float}px,
                 ${(1-expand)*55*intensity}px)`;

            left.style.transform =
                `translate3d(${-spread*90*intensity}px,
                 ${spread*12+float}px,0)
                 rotateY(${spread*10*intensity}deg)`;

            right.style.transform =
                `translate3d(${spread*90*intensity}px,
                 ${spread*12-float}px,0)
                 rotateY(${-spread*10*intensity}deg)`;

            left.style.opacity = .2+expand*.8;
            right.style.opacity = .2+expand*.8;

            papers.forEach((paper,i) => { if (small && i===2) return;
                const direction = i===0 ? -1 : 1;

                const wave =
                    Math.sin(p*Math.PI*4+i*1.4)*8;

                const x =
                    direction*spread*(65+i*18)*intensity;

                const y =
                    (i===2 ? 55 : -65)*spread+wave;

                paper.style.transform =
                    `translate3d(${x}px,${y}px,0)
                     rotateZ(${direction*(5+spread*10)}deg)`;

                paper.style.opacity =
                    clamp(spread*1.8);
            });

            keyboard.style.transform =
                `translate3d(0,${spread*18}px,0)
                 rotateX(${45-spread*10}deg)`;

            if (!small && !reduced) gauges.forEach((gauge,i) => {
                gauge.style.setProperty(
                    "--needle",
                    `${-90+p*210+i*20}deg`
                );
            });

            if (!small && !reduced) signals.forEach((signal,i) => {
                signal.setAttribute(
                    "stroke-dashoffset",
                    String(-p*650-i*40)
                );
            });

            const stage = Math.min(
                4,
                Math.floor(p*5)
            );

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

            progress.style.transform = `scaleX(${p})`;
            screenBar.style.transform = `scaleX(${p})`;

            if (
                !reduced &&
                Math.abs(target-current)>.0008
            ) {
                frame = requestAnimationFrame(update);
            } else {
                previousTime = 0;
            }
        }

        function schedule() {
            if (!visible || document.hidden) return;

            readProgress();

            if (!frame) {
                frame = requestAnimationFrame(update);
            }
        }

        function stop() {
            if (frame) cancelAnimationFrame(frame);

            frame = 0;
            previousTime = 0;
        }

        const observer = new IntersectionObserver(
            entries => {
                visible = entries[0].isIntersecting;

                if (visible) {
                    measure();
                    readProgress();
                    current = target;
                    schedule();
                } else {
                    stop();
                }
            },
            {rootMargin:"0px"}
        );

        observer.observe(section);

        window.addEventListener(
            "scroll",schedule,{passive:true}
        );

        window.addEventListener("resize",() => {
            measure();
            schedule();
        },{passive:true});

        window.addEventListener("hashchange",() => {
            measure();
            schedule();
        });

        document.addEventListener(
            "visibilitychange",
            () => document.hidden ? stop() : schedule()
        );

        if (motion.addEventListener) {
            motion.addEventListener("change",schedule);
        }

        if ("ResizeObserver" in window) {
            const resizeObserver = new ResizeObserver(() => {
                if (visible) {
                    measure();
                    schedule();
                }
            });

            resizeObserver.observe(home);
        }

        measure();

        console.info("VIRASAT Creation Chamber Heritage V5 ready.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",init);
    } else {
        init();
    }
})();


