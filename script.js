
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const contactForm = document.getElementById("contactForm");
const interestField = document.getElementById("interest");
const formMessage = document.getElementById("formMessage");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after choosing a section
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Membership buttons preselect the relevant enquiry option
document.querySelectorAll(".plan-button").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    interestField.value = `${plan} Membership`;

    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });

    document.getElementById("name").focus({
      preventScroll: true
    });
  });
});

// Update the copyright year automatically
document.getElementById("year").textContent =
  new Date().getFullYear();

// Demo form: validates input but does not transmit or save it
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const name = document.getElementById("name").value.trim();

  formMessage.textContent =
    `Thanks, ${name}! The demo form passed validation. ` +
    "No enquiry was sent or saved.";

  contactForm.reset();
});
