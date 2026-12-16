
// Mobile Navigation Toggle

const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Close Navigation After Clicking a Link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// Contact Form Validation

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty fields
    if (name === "" || email === "" || phone === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "red";

        return;

    }


    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";

        formMessage.style.color = "red";

        return;

    }


    // Check phone number
    const phonePattern = /^[0-9+\-\s]{7,15}$/;

    if (!phonePattern.test(phone)) {

        formMessage.textContent = "Please enter a valid phone number.";

        formMessage.style.color = "red";

        return;

    }


    // Display success message using DOM manipulation
    formMessage.textContent = "Thank you, " + name +
        "! Your message has been received.";

    formMessage.style.color = "green";


    // Clear form fields
    contactForm.reset();

});
