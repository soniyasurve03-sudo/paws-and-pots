/* ==========================================
        STICKY NAVBAR
========================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* ==========================================
        SCROLL TO TOP BUTTON
========================================== */

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollBtn.style.display = "flex";

    } else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* ==========================================
        SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* ==========================================
        COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = parseInt(counter.innerText);

            let count = 0;

            const speed = target / 120;

            const updateCounter = () => {

                if (count < target) {

                    count += speed;

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target;

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* ==========================================
        FADE IN ANIMATION
========================================== */

const hiddenElements = document.querySelectorAll(
    ".service-card,.care-card,.feature-card,.testimonial-card,.gallery-item,.about-box"
);

const fadeObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(el => {

    el.classList.add("hidden");

    fadeObserver.observe(el);

});


/* ==========================================
        MOBILE MENU CLOSE
========================================== */

const navLinks = document.querySelectorAll(".nav-link");

const navCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navCollapse.classList.contains("show")) {

            new bootstrap.Collapse(navCollapse).hide();

        }

    });

});

const scriptURL = "https://script.google.com/macros/s/AKfycbwCS9dNUkaIn7zb-6XPVz0vwRArlh5ZeGe32qlweXWEEnZ_mvRK0MmmBdOAhmqkh8JT/exec";

const form = document.getElementById("contactForm");

const serviceSelect = document.getElementById("service");

const petFields = document.getElementById("petFields");
const plantFields = document.getElementById("plantFields");

serviceSelect.addEventListener("change", function () {

    const service = this.value;

    if (
        service === "Pet Grooming" ||
        service === "Pet Boarding" ||
        service === "Pet Day Care"
    ) {

        petFields.style.display = "block";
        plantFields.style.display = "none";

    } else if (
        service === "Plant Care" ||
        service === "Plant Styling" ||
        service === "Music Therapy for Plants"
    ) {

        petFields.style.display = "none";
        plantFields.style.display = "block";

    } else {

        petFields.style.display = "none";
        plantFields.style.display = "none";

    }

});
const submitBtn = form.querySelector("button[type='submit']");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Submitting...
    `;

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form)
    })
    .then(response => response.text())
    .then(data => {

        alert("✅ Thank you! Your enquiry has been submitted successfully.");

        form.reset();

    })
    .catch(error => {

        console.error(error);

        alert("❌ Something went wrong. Please try again.");

    })
    .finally(() => {

        submitBtn.disabled = false;
        submitBtn.innerHTML = "Book Appointment";

    });

});