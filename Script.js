// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Typing effect
const text = [
    "Aspiring Product Manager",
    "Marketing Enthusiast",
    "Information Science Student"
];

let index = 0;
let charIndex = 0;
const heading = document.querySelector(".hero h2");

function typeText() {
    if (!heading) return;

    if (charIndex < text[index].length) {
        heading.textContent += text[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 100);
    } else {
        setTimeout(eraseText, 1500);
    }
}

function eraseText() {
    if (charIndex > 0) {
        heading.textContent = text[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseText, 50);
    } else {
        index = (index + 1) % text.length;
        setTimeout(typeText, 500);
    }
}

window.onload = function() {
    if (heading) {
        heading.textContent = "";
        typeText();
    }
};

// Fade-in animation on scroll
const sections = document.querySelectorAll("section");

function revealSections() {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// Current year in footer (optional)
const footer = document.querySelector("footer p");
if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Shreelatha Belmanchi | All Rights Reserved`;
}

console.log("Portfolio Loaded Successfully!"); 
