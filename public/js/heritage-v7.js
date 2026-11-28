
(function () {
    "use strict";

    function initialize() {

        /* CUSTOM DROPDOWN */

        document.querySelectorAll("#contact select, .letter select")
            .forEach(function (select) {

            if (select.dataset.v7Ready) return;
            select.dataset.v7Ready = "true";

            const wrapper = document.createElement("div");
            wrapper.className = "v7-select";

            const trigger = document.createElement("button");
            trigger.type = "button";
            trigger.className = "v7-select-trigger";
            trigger.setAttribute("aria-haspopup", "listbox");
            trigger.setAttribute("aria-expanded", "false");

            const label = document.createElement("span");

            const arrow = document.createElement("span");
            arrow.className = "v7-select-arrow";
            arrow.setAttribute("aria-hidden", "true");

            trigger.append(label, arrow);

            const menu = document.createElement("div");
            menu.className = "v7-select-menu";
            menu.hidden = true;
            menu.setAttribute("role", "listbox");

            menu.id = "v7-services-" +
                Math.random().toString(36).slice(2, 9);

            trigger.setAttribute("aria-controls", menu.id);

            const fieldLabel = select.labels?.[0]?.textContent
                || "Interested service";

            menu.setAttribute("aria-label", fieldLabel);

            const buttons = [];

            function sync() {
                label.textContent =
                    select.options[select.selectedIndex]?.text
                    || "Select a service";

                trigger.setAttribute(
                    "aria-label",
                    fieldLabel + ": " + label.textContent
                );

                buttons.forEach(function (button) {
                    button.setAttribute(
                        "aria-selected",
                        String(
                            Number(button.dataset.index)
                            === select.selectedIndex
                        )
                    );
                });
            }

            function close(returnFocus) {
                menu.hidden = true;
                wrapper.classList.remove("is-open");
                trigger.setAttribute("aria-expanded", "false");

                if (returnFocus) trigger.focus();
            }

            function open() {
                menu.hidden = false;
                wrapper.classList.add("is-open");
                trigger.setAttribute("aria-expanded", "true");

                const current = buttons.find(
                    button =>
                        Number(button.dataset.index)
                        === select.selectedIndex
                );

                (current || buttons[0])?.focus();
            }

            Array.from(select.options)
                .forEach(function (option, index) {

                if (option.disabled || option.hidden) return;

                const button = document.createElement("button");

                button.type = "button";
                button.className = "v7-select-option";
                button.dataset.index = index;
                button.setAttribute("role", "option");
                button.tabIndex = -1;

                const number = document.createElement("span");
                number.className = "v7-select-number";
                number.textContent =
                    String(index + 1).padStart(2, "0");

                const name = document.createElement("span");
                name.textContent = option.text;

                const check = document.createElement("span");
                check.className = "v7-select-check";
                check.textContent = "\u2713";

                button.append(number, name, check);

                button.addEventListener("click", function () {
                    select.selectedIndex = index;

                    select.dispatchEvent(
                        new Event("input", { bubbles: true })
                    );

                    select.dispatchEvent(
                        new Event("change", { bubbles: true })
                    );

                    sync();
                    close(true);
                });

                buttons.push(button);
                menu.append(button);
            });

            select.parentNode.insertBefore(wrapper, select);

            wrapper.append(select, trigger, menu);

            select.classList.add("v7-native-select");
            select.tabIndex = -1;

            trigger.addEventListener("click", function () {
                menu.hidden ? open() : close(true);
            });

            trigger.addEventListener("keydown", function (event) {
                if (["ArrowDown", "ArrowUp"].includes(event.key)) {
                    event.preventDefault();
                    open();
                }
            });

            menu.addEventListener("keydown", function (event) {
                const index = buttons.indexOf(document.activeElement);

                if (event.key === "Escape") {
                    event.preventDefault();
                    close(true);
                }

                if (event.key === "ArrowDown") {
                    event.preventDefault();
                    buttons[(index + 1) % buttons.length]?.focus();
                }

                if (event.key === "ArrowUp") {
                    event.preventDefault();
                    buttons[
                        (index - 1 + buttons.length)
                        % buttons.length
                    ]?.focus();
                }

                if (event.key === "Home") {
                    event.preventDefault();
                    buttons[0]?.focus();
                }

                if (event.key === "End") {
                    event.preventDefault();
                    buttons.at(-1)?.focus();
                }

                if (event.key === "Tab") {
                    close(false);
                }
            });

            document.addEventListener("pointerdown", function (event) {
                if (!wrapper.contains(event.target)) {
                    close(false);
                }
            });

            select.addEventListener("change", sync);

            select.addEventListener("invalid", function (event) {
                event.preventDefault();
                open();
            });

            select.form?.addEventListener("reset", function () {
                setTimeout(sync, 0);
            });

            sync();
        });


        /* FOUNDERS PORTRAIT FRAMES */

        const founders = [
            {
                original: "Pranay Chandra",
                name: "Pranay Chandra",
                initials: "PC",
                image: "pranay-chandra.jpg"
            },
            {
                original: "Omkar",
                name: "Omkar Askat",
                initials: "OA",
                image: "omkar-askat.jpg"
            },
            {
                original: "Shubham Gawas",
                name: "Shubham Gawas",
                initials: "SG",
                image: "shubham-gawas.jpg"
            }
        ];

        const about = document.querySelector("#about");

        if (about) {
            founders.forEach(function (founder) {

                const heading = Array.from(
                    about.querySelectorAll("h2,h3,h4")
                ).find(function (element) {
                    const value = element.textContent.trim();

                    return value === founder.original
                        || value === founder.name;
                });

                if (!heading) return;

                heading.textContent = founder.name;

                const card = heading.parentElement;

                if (card.querySelector(".v7-portrait-frame")) return;

                card.classList.add("v7-founder-card");

                const previous = heading.previousElementSibling;

                const frame = document.createElement("div");
                frame.className = "v7-portrait-frame";

                const inner = document.createElement("div");
                inner.className = "v7-portrait-inner";

                const initials = document.createElement("span");
                initials.className = "v7-portrait-initials";
                initials.textContent = founder.initials;

                inner.append(initials);
                frame.append(inner);

                for (let i = 0; i < 4; i++) {
                    const corner = document.createElement("i");
                    corner.className = "v7-portrait-corner";
                    frame.append(corner);
                }

                const image = new Image();

                image.alt = founder.name;
                image.decoding = "async";

                image.onload = function () {
                    inner.append(image);
                    initials.hidden = true;
                };

                image.src = "assets/founders/" + founder.image;

                if (previous &&
                    previous.textContent.trim().length <= 3) {
                    previous.replaceWith(frame);
                } else {
                    heading.before(frame);
                }
            });
        }


        /* CONTACT DECORATIONS */

        const contact = document.querySelector("#contact");

        if (contact &&
            !contact.querySelector(".v7-contact-decoration")) {

            const decoration = document.createElement("div");

            decoration.className = "v7-contact-decoration";
            decoration.setAttribute("aria-hidden", "true");

            ["arch", "pillar", "compass", "quill"]
                .forEach(function (object) {

                const image = document.createElement("img");

                image.src = "assets/heritage/" + object + ".svg";
                image.alt = "";
                image.className = "v7-object-" + object;

                decoration.append(image);
            });

            contact.prepend(decoration);
        }


        /* BOOKING INVITATION */

        function upgradeBooking() {

            const candidates = document.querySelectorAll(
                'dialog, [role="dialog"], .modal-content, ' +
                '.booking-modal, .booking-panel, .modal-panel'
            );

            candidates.forEach(function (panel) {

                if (panel.dataset.v7Invitation) return;

                const heading = Array.from(
                    panel.querySelectorAll("h1,h2,h3")
                ).find(element =>
                    /book a call/i.test(element.textContent)
                );

                if (!heading) return;

                panel.dataset.v7Invitation = "true";
                panel.classList.add("v7-invitation");

                const header = document.createElement("div");

                header.className = "v7-invitation-header";

                const seal = document.createElement("div");
                seal.className = "v7-invitation-seal";
                seal.textContent = "V";
                seal.setAttribute("aria-hidden", "true");

                const kicker = document.createElement("div");
                kicker.className = "v7-invitation-kicker";
                kicker.textContent = "VIRASAT STUDIO";

                const title = document.createElement("div");
                title.className = "v7-invitation-title";
                title.textContent = "An invitation to create.";

                const subtitle = document.createElement("div");
                subtitle.className = "v7-invitation-subtitle";
                subtitle.textContent =
                    "Every great legacy begins with a conversation.";

                header.append(seal, kicker, title, subtitle);

                heading.before(header);

                panel.querySelectorAll("button, a")
                    .forEach(function (element) {

                    if (/30\s*min|60\s*min/i.test(
                        element.textContent
                    )) {
                        element.classList.add(
                            "v7-invitation-session"
                        );
                    }
                });

                const motto = document.createElement("p");

                motto.className = "v7-invitation-motto";
                motto.lang = "sa";

                motto.textContent =
                    "\u0915\u0940\u0930\u094d\u0924\u093f\u0903 " +
                    "\u0938\u0926\u0948\u0935 " +
                    "\u092d\u0935\u0924\u0941";

                panel.append(motto);
            });
        }

        upgradeBooking();

        document.addEventListener("click", function (event) {
            if (event.target.closest("button, a")) {
                requestAnimationFrame(upgradeBooking);
                setTimeout(upgradeBooking, 150);
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();
