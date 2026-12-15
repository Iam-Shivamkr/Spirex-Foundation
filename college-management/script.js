const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const courseCards = [...document.querySelectorAll(".course-card")];
const courseSearch = document.getElementById("courseSearch");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function updateCourses() {
  const query = courseSearch.value.trim().toLowerCase();
  let visibleCount = 0;
  courseCards.forEach((card) => {
    const matchesFilter =
      activeFilter === "all" || card.dataset.level === activeFilter;
    const matchesSearch =
      card.dataset.name.includes(query) ||
      card.querySelector("h3").textContent.toLowerCase().includes(query);
    const visible = matchesFilter && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateCourses();
  });
});
courseSearch.addEventListener("input", updateCourses);

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formMessage = document.getElementById("formMessage");
  formMessage.textContent =
    "Thanks! This is a frontend demo, so your message has not been sent.";
  formMessage.style.color = "#d96519";
  event.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((item) =>
          item.classList.toggle(
            "active",
            item.getAttribute("href") === `#${entry.target.id}`,
          ),
        );
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);
sections.forEach((section) => observer.observe(section));
