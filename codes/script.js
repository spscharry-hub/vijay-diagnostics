// =====================================
// Vijay Gastro & Liver Clinic
// script.js
// =====================================

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Demo
const contactForm = document.querySelector("form");

if (
    contactForm &&
    !document.getElementById("appointmentForm")
) {
    contactForm.addEventListener(
        "submit",
        function (e) {
            e.preventDefault();

            alert(
                "Thank you! Your message has been sent successfully."
            );

            contactForm.reset();
        }
    );
}

// Welcome Message
window.addEventListener("load", () => {
    console.log(
        "Welcome to Vijay Gastro & Liver Clinic"
    );
});

// Back to Top Button
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#0a8f5a";
topBtn.style.color = "#fff";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Simple Fade Animation
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {

        const cardTop =
            card.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (cardTop < windowHeight - 100) {
            card.style.opacity = "1";
            card.style.transform =
                "translateY(0)";
        }
    });
});

// Initial Card Styles
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform =
        "translateY(30px)";
    card.style.transition =
        "all 0.6s ease";
});
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if(menuToggle){
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
// ==============================
// GALLERY IMAGE LIGHTBOX
// ==============================

const galleryImages = document.querySelectorAll(".gallery-item img");
const imageLightbox = document.getElementById("image-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");

if (imageLightbox && lightboxImage && lightboxClose) {

    galleryImages.forEach((image) => {

        image.addEventListener("click", () => {

            lightboxImage.src = image.src;

            lightboxImage.alt = image.alt;

            imageLightbox.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });


    lightboxClose.addEventListener("click", () => {

        closeLightbox();

    });


    imageLightbox.addEventListener("click", (event) => {

        if (event.target === imageLightbox) {

            closeLightbox();

        }

    });


    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeLightbox();

        }

    });


    function closeLightbox() {

        imageLightbox.classList.remove("active");

        document.body.style.overflow = "";

    }

}