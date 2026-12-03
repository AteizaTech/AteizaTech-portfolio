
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
