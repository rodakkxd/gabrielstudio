// script.js
document.addEventListener("DOMContentLoaded", () => {
    // Typing Effect
    const textToType = "Gabriel studio.";
    const typewriterElement = document.getElementById("typewriter");
    let i = 0;
    
    // Randomize typing speed for a more realistic effect
    function typeWriter() {
        if (i < textToType.length) {
            typewriterElement.innerHTML += textToType.charAt(i);
            i++;
            const typingDelay = Math.floor(Math.random() * (200 - 100 + 1) + 100);
            setTimeout(typeWriter, typingDelay);
        }
    }

    // Start typing after a short delay to allow page load
    setTimeout(typeWriter, 800);

    // Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Scroll Reveal Animation
    const slideUpElements = document.querySelectorAll(".slide-up-element");

    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    slideUpElements.forEach(element => {
        observer.observe(element);
    });
});
