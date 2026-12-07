document.addEventListener("DOMContentLoaded", () => {
    const dayButtons = document.querySelectorAll(".day-tab");
    const schedules = document.querySelectorAll(".schedule");

   
    if (dayButtons.length === 0) {
        return;
    }

    function showDay(day) {
        dayButtons.forEach((button) => {
            const isActive = button.dataset.day === day;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        schedules.forEach((schedule) => {
            schedule.hidden = schedule.dataset.schedule !== day;
        });
    }

    dayButtons.forEach((button) => {
        button.addEventListener("click", () => showDay(button.dataset.day));
    });
});
