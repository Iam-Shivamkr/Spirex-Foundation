const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Toggle mobile menu

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.innerHTML = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// PRICING MONTHLY / YEARLY TOGGLE

const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

billingToggle.addEventListener("change", function () {

    prices.forEach(price => {

        const monthlyPrice = price.dataset.monthly;
        const yearlyPrice = price.dataset.yearly;

        if (billingToggle.checked) {

            price.innerHTML = `₹${yearlyPrice}<span>/year</span>`;

        } else {

            price.innerHTML = `₹${monthlyPrice}<span>/month</span>`;

        }

    });

});


/* ==============================
   NOVA TESTIMONIAL CAROUSEL
============================== */

const clientReviews = [

    {
        name: "Priya Sharma",
        role: "Founder, DesignHub",
        initials: "PS",
        review: "NOVA transformed our idea into a stunning website. The design, performance, and support were simply outstanding!"
    },

    {
        name: "Amit Verma",
        role: "CEO, TechCore",
        initials: "AV",
        review: "A highly professional team! They delivered our project on time with amazing quality and attention to detail."
    },

    {
        name: "Rahul Mehta",
        role: "Product Manager, Appify",
        initials: "RM",
        review: "Great experience! The team is creative, responsive, and truly understands client needs. Highly recommended!"
    },

    {
        name: "Sneha Gupta",
        role: "Marketing Head, CreativeX",
        initials: "SG",
        review: "Their creativity and technical expertise exceeded our expectations. Our online presence has improved significantly!"
    }

];

const track = document.getElementById("testimonialTrack");
const dots = document.getElementById("sliderDots");

let activeIndex = 0;

// Create testimonial cards

clientReviews.forEach((client, index) => {

    const card = document.createElement("div");

    card.className = "review-card";

    card.innerHTML = `

        <div class="quote-mark">“</div>

        <div class="review-stars">★★★★★</div>

        <p class="review-text">
            "${client.review}"
        </p>

        <div class="review-user">

            <div class="review-avatar">
                ${client.initials}
            </div>

            <div>
                <h3>${client.name}</h3>
                <p>${client.role}</p>
            </div>

        </div>

    `;

    track.appendChild(card);

    // Create dots

    const dot = document.createElement("button");

    dot.className = "dot";

    dot.setAttribute(
        "aria-label",
        `Show review ${index + 1}`
    );

    dot.addEventListener("click", () => {
        activeIndex = index;
        updateSlider();
    });

    dots.appendChild(dot);

});

// Update slider positions

function updateSlider() {

    const cards = document.querySelectorAll(".review-card");
    const allDots = document.querySelectorAll(".dot");

    cards.forEach((card, index) => {

        card.classList.remove(
            "active", "left", "right", "hidden"
        );

        const total = clientReviews.length;

        const diff = (index - activeIndex + total) % total;

        if (diff === 0) {

            card.classList.add("active");

        } else if (diff === 1) {

            card.classList.add("right");

        } else if (diff === total - 1) {

            card.classList.add("left");

        } else {

            card.classList.add("hidden");

        }

    });

    allDots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === activeIndex
        );

    });

}

// Next slide

document.getElementById("nextBtn").addEventListener("click", () => {

    activeIndex = (activeIndex + 1) % clientReviews.length;

    updateSlider();

});

// Previous slide

document.getElementById("prevBtn").addEventListener("click", () => {

    activeIndex = (
        activeIndex - 1 + clientReviews.length
    ) % clientReviews.length;

    updateSlider();

});

// Initial display

updateSlider();
