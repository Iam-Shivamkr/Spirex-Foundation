const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const appointmentForm = document.getElementById("appointment-form");
const dateInput = document.getElementById("date");
const doctorSelect = document.getElementById("doctor");
const formMessage = document.getElementById("form-message");

// Prevent selecting a date in the past.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// A doctor card can preselect that doctor in the appointment form.
document.querySelectorAll(".choose-doctor").forEach(button => {
  button.addEventListener("click", () => {
    doctorSelect.value = button.dataset.doctor;
    document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
  });
});

appointmentForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!appointmentForm.reportValidity()) return;

  const appointment = {
    name: document.getElementById("patient-name").value.trim(),
    email: document.getElementById("patient-email").value.trim(),
    phone: document.getElementById("patient-phone").value.trim(),
    service: document.getElementById("service").value,
    doctor: doctorSelect.value,
    date: dateInput.value,
    time: document.getElementById("time").value,
    reason: document.getElementById("reason").value.trim()
  };

  if (appointment.date < localToday) {
    formMessage.textContent = "Please choose today or a future date.";
    formMessage.style.color = "#c0392b";
    return;
  }

  formMessage.style.color = "#21805c";
  formMessage.textContent =
    `Thank you, ${appointment.name}! Your appointment request with ${appointment.doctor} for ${appointment.date} at ${appointment.time} has been recorded in this demo.`;

  appointmentForm.reset();
  dateInput.min = localToday;
});
