(() => {
  "use strict";

  const countdown = document.getElementById("hotel-cutoff-countdown");
  if (!countdown) return;

  const cutoffDate = countdown.dataset.cutoffDate;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cutoffDate || "")) return;

  const [year, month, day] = cutoffDate.split("-").map(Number);
  const cutoffDay = Date.UTC(year, month - 1, day);

  const centralDateFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  function updateCountdown() {
    const parts = centralDateFormatter.formatToParts(new Date());

    const centralDate = Object.fromEntries(
      parts.map(({ type, value }) => [type, value]),
    );

    // Compare calendar dates so daylight saving changes do not alter the count.
    const today = Date.UTC(
      Number(centralDate.year),
      Number(centralDate.month) - 1,
      Number(centralDate.day),
    );

    const daysRemaining = Math.round(
      (cutoffDay - today) / 86400000,
    );

    let message;

    if (daysRemaining > 0) {
      const unit = daysRemaining === 1 ? "day" : "days";
      message = `${daysRemaining} ${unit} until the room-block cutoff.`;
    } else if (daysRemaining === 0) {
      message =
        "Room-block cutoff is today. Check availability with the hotel.";
    } else {
      message =
        "The room-block cutoff has passed. Contact the hotel for current availability and rates.";
    }

    if (countdown.textContent !== message) {
      countdown.textContent = message;
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 60000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      updateCountdown();
    }
  });
})();