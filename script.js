const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();
  alert("Thank you! Hum aapse jaldi contact karenge.");
});
