// ================================
// Frosty Scoop JavaScript
// ================================

// Welcome Message
window.addEventListener("load", function () {
    setTimeout(function () {
        alert("🍦 Welcome to Frosty Scoop!\nEnjoy our delicious ice creams!");
    }, 500);
});

// Order Now Button
const orderBtn = document.querySelector(".hero button");

if (orderBtn) {
    orderBtn.addEventListener("click", function () {
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Today's Special Button
const specialBtn = document.querySelector(".special button");

if (specialBtn) {
    specialBtn.addEventListener("click", function () {
        alert("🎉 Congratulations!\nToday's Offer:\nBuy 2 Scoops & Get 1 FREE!");
    });
}

// Contact Form
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Thank you for contacting Frosty Scoop!\nWe will get back to you soon.");

        form.reset();

    });
}

// Card Hover Effect
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.05)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0px) scale(1)";
    });

});

// Navbar Scroll Effect
window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#FFC1DD";
        header.style.transition = "0.3s";
    } else {
        header.style.background = "#FFD6E8";
    }

});

// Console Message
console.log("🍦 Frosty Scoop Website Loaded Successfully!");