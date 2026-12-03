
// ===============================
// 1. MOBILE NAVIGATION
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});


// ===============================
// 2. CLOSE MENU AFTER CLICKING
// ===============================

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


// ===============================
// 3. AUTOMATIC COPYRIGHT YEAR
// ===============================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ===============================
// 4. CONSOLE WELCOME MESSAGE
// ===============================

console.log(
    "%cWelcome to AteizaTech!",
    "color: #00d9ff; font-size: 20px; font-weight: bold;"
);

console.log(
    "Technology. Innovation. Problem Solving."
);


// =================================
// 5. SCROLL REVEAL ANIMATIONS
// =================================

const animatedElements = document.querySelectorAll(
    ".hero-content, .hero-visual, .section-heading, " +
    ".about-content, .expertise-card, .project-card, " +
    ".journey-item, .contact-box"
);

animatedElements.forEach(function(element) {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    animatedElements.forEach(function(element) {
        observer.observe(element);
    });

} else {

    animatedElements.forEach(function(element) {
        element.classList.add("visible");
    });

}


// =================================
// 6. PROJECT CATEGORY FILTER
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active state from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.dataset.filter;

        // Show matching projects
        projectCards.forEach(function(card) {

            const projectCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});
