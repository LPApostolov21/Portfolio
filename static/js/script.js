const typingText = document.getElementById("typingText");
const phrases = [
    "AI Developer",
    "Python Builder",
    "Flask Developer",
    "Problem Solver"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
    if (!typingText) return;

    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {
        typingText.textContent = currentPhrase.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentPhrase.length) {
            deleting = true;
            setTimeout(typeLoop, 1000);
            return;
        }
    } else {
        typingText.textContent = currentPhrase.slice(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
    }

    setTimeout(typeLoop, deleting ? 45 : 75);
}

typeLoop();

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.15 });

reveals.forEach((el) => revealObserver.observe(el));

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        if (navLinks) {
            navLinks.classList.remove("open");
        }
    });
});