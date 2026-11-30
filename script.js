// =========================================
// Portfolio - script.js
// =========================================

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Open or close the menu when the button is clicked
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Close the menu after a link is clicked
const navLinks = document.querySelectorAll(".nav-list a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});


// ---------- Contact form ----------
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nReply to: " + email);

  // Opens the visitor's email app with everything filled in
  window.location.href =
    "mailto:maria.santos@example.com?subject=" + subject + "&body=" + body;
});
