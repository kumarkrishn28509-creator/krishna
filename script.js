// 3D Cursor Circle Effect
const cursorCircle = document.getElementById("cursorCircle");
const cursorDot = document.getElementById("cursorDot");

let mouseX = 0;
let mouseY = 0;
let circleX = 0;
let circleY = 0;
const speed = 0.15;

document.addEventListener("mousemove", function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + "px";
  cursorDot.style.top = mouseY + "px";
});

function animateCursor() {
  circleX += (mouseX - circleX) * speed;
  circleY += (mouseY - circleY) * speed;
  cursorCircle.style.left = circleX + "px";
  cursorCircle.style.top = circleY + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
var hoverElements = document.querySelectorAll("a, button, input, textarea, .feature-card, .work-card, .tech-tag");
hoverElements.forEach(function (el) {
  el.addEventListener("mouseenter", function () {
    cursorCircle.classList.add("hover");
  });
  el.addEventListener("mouseleave", function () {
    cursorCircle.classList.remove("hover");
  });
});

// Scroll Reveal
var revealSections = document.querySelectorAll(".about-section, .works-section, .contact-section");

function checkReveal() {
  revealSections.forEach(function (section) {
    var top = section.getBoundingClientRect().top;
    var windowHeight = window.innerHeight;
    if (top < windowHeight * 0.85) {
      section.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkReveal);
window.addEventListener("load", checkReveal);

// Contact Form
var contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    contactForm.reset();
    alert("Thank you! We will get back to you soon.");
  });
}
