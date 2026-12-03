
// Select Navbar Elements

const nav = document.querySelector("nav");
const navLinks = document.querySelector("nav ul");

// Create Mobile Menu Button

const menuBtn = document.createElement("button");

menuBtn.className = "menuBtn";
menuBtn.innerHTML = "☰";

nav.insertBefore(menuBtn, navLinks);

// Mobile Menu Toggle

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("showMenu");

    if (navLinks.classList.contains("showMenu")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

// Close Menu After Clicking Link

document.querySelectorAll("nav ul li a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("showMenu");
        menuBtn.innerHTML = "☰";
    });

});

// Scroll Reveal Animation

const sections = document.querySelectorAll("main section");

sections.forEach(section => {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

// Active Navbar Link

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    document.querySelectorAll("nav ul li a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// Back To Top Button

const topBtn = document.createElement("button");

topBtn.id = "topBtn";
topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

// Show Button On Scroll

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

// Scroll To Top

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
