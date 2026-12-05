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

