// Welcome Message
window.onload = function () {
    console.log("Landing Page Loaded Successfully!");
};

// Get Started Button
const button = document.querySelector(".btn");

button.addEventListener("click", function (e) {
    e.preventDefault();
    alert("Welcome! Let's Get Started.");
});

// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");

        if (targetId !== "#") {
            document.querySelector(targetId).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
// Welcome Message
window.onload = function () {
    console.log("Landing Page Loaded Successfully!");
};

const button = document.querySelector(".btn");

button.addEventListener("click", function (e) {
    e.preventDefault();
    alert("Welcome! Let's Get Started.");
});

// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const targetId = this.getAttribute("href");

        if (targetId !== "#") {

            document.querySelector(targetId).scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});