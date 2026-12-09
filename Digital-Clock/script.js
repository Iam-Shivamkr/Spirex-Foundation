
let is24Hour = false;

// Get HTML elements
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const ampmElement = document.getElementById("ampm");
const dayElement = document.getElementById("day");
const dateElement = document.getElementById("date");
const formatBtn = document.getElementById("formatBtn");

// Function to update clock
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // AM and PM
    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert into 12-hour format
    if (!is24Hour) {
        hours = hours % 12 || 12;
    }

    // Add zero before single digits
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    // Show AM/PM only in 12-hour format
    ampmElement.textContent = is24Hour ? "" : ampm;

    // Display day
    const days = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];

    dayElement.textContent = days[now.getDay()];

    // Display date
    const options = {
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    dateElement.textContent = now.toLocaleDateString("en-IN", options);

}

// Switch between 12 and 24 hour formats
formatBtn.addEventListener("click", function () {

    is24Hour = !is24Hour;

    formatBtn.textContent = is24Hour
        ? "Switch to 12-Hour Format"
        : "Switch to 24-Hour Format";

    updateClock();

});

// Update every second
updateClock();
setInterval(updateClock, 1000);
