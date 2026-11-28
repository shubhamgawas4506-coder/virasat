(function () {
    "use strict";

    const bookingLinks = {
        "30": "https://cal.com/virasat/30min",
        "60": "https://cal.com/virasat/60-min-meeting"
    };

    document.addEventListener("click", function (event) {
        const button = event.target.closest(
            "button.session[data-duration]"
        );

        if (!button) return;

        const duration = button.dataset.duration;
        const url = bookingLinks[duration];

        if (!url) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        const status = document.getElementById(
            "booking-status"
        );

        if (status) {
            status.textContent =
                "Opening your consultation booking...";
        }

        window.open(url, "_blank", "noopener,noreferrer");
    }, true);
})();