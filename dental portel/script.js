
// ===================================
// 1. VISITOR COUNTER
// ===================================

let visitors = localStorage.getItem("dentalVisitors");

if (visitors === null) {
    visitors = 1;
} else {
    visitors = Number(visitors) + 1;
}

localStorage.setItem("dentalVisitors", visitors);

document.getElementById("visitorCount").textContent = visitors;


// ===================================
// 2. MOBILE MENU
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function() {
    navbar.classList.toggle("show");
});


// ===================================
// 3. NAVIGATION ACTIVE COLOR
// ===================================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

        navbar.classList.remove("show");
    });

});


// ===================================
// 4. PRODUCT FILTER
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.getAttribute("data-filter");

        products.forEach(function(product) {

            const productCategory = product.getAttribute("data-category");

            if (category === "all" || category === productCategory) {
                product.classList.remove("hidden");
            } else {
                product.classList.add("hidden");
            }

        });

    });

});


// ===================================
// 5. PRODUCT STAR RATING
// ===================================

const ratingStars = document.querySelectorAll(".stars");

ratingStars.forEach(function(starBox) {

    const productId = starBox.getAttribute("data-product");
    const savedRating = localStorage.getItem("rating_" + productId);

    function displayRating(rating) {

        starBox.innerHTML = "";

        for (let i = 1; i <= 5; i++) {

            const star = document.createElement("span");

            star.textContent = "★";

            if (i <= rating) {
                star.style.color = "#f5a623";
            } else {
                star.style.color = "#ccc";
            }

            star.addEventListener("click", function() {

                localStorage.setItem("rating_" + productId, i);

                displayRating(i);

                alert("Thank you! Your rating is " + i + " stars.");

            });

            starBox.appendChild(star);
        }
    }

    displayRating(Number(savedRating) || 0);

});


// ===================================
// 6. CONTACT FORM
// ===================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    if (name && email && subject && message) {

        alert("Thank you " + name + "! Your message has been received in this demo.");

        contactForm.reset();

    } else {

        alert("Please fill all fields.");

    }

});


// ===================================
// 7. DATE AND TIME TICKER
// ===================================

function updateTicker() {

    const now = new Date();

    const date = now.toLocaleDateString();

    const time = now.toLocaleTimeString();

    document.getElementById("tickerText").textContent =
        "Welcome to Belleville Dental | Date: " +
        date +
        " | Time: " +
        time +
        " | Location: " + currentLocation +
        " | Keep Smiling, Stay Healthy!";

}

let currentLocation = "Location not available";


// ===================================
// 8. HTML5 GEOLOCATION
// ===================================

if ("geolocation" in navigator) {

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude.toFixed(2);
            const longitude = position.coords.longitude.toFixed(2);

            currentLocation =
                "Latitude: " + latitude +
                ", Longitude: " + longitude;

            updateTicker();

        },

        function() {

            currentLocation = "Location permission not granted";

            updateTicker();

        }

    );

} else {

    currentLocation = "Geolocation not supported";

}


// ===================================
// 9. UPDATE CLOCK EVERY SECOND
// ===================================

updateTicker();

setInterval(updateTicker, 1000);


// ===================================
// 10. PROFESSIONAL EDUCATION BUTTONS
// ===================================

function showMessage(section) {

    alert("Welcome to " + section + "! More educational content will be added soon.");

}


// ===================================
// 11. CONSOLE MESSAGE
// ===================================

console.log("Belleville Dental Website Loaded Successfully!");
