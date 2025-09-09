// Typing animation for tagline
const tagline = "Student Developer | Problem Solver | Creator";
let index = 0;
function typeTagline() {
  if (index < tagline.length) {
    document.getElementById("tagline").textContent += tagline.charAt(index);
    index++;
    setTimeout(typeTagline, 100);
  }
}
window.onload = typeTagline;

// Dynamic greeting message
const greetingElement = document.getElementById("greeting");
const hour = new Date().getHours();
if (hour < 12) {
  greetingElement.textContent = "Good Morning! I create functional and responsive websites using modern technologies.";
} else if (hour < 18) {
  greetingElement.textContent = "Good Afternoon! I create functional and responsive websites using modern technologies.";
} else {
  greetingElement.textContent = "Good Evening! I create functional and responsive websites using modern technologies.";
}

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("⚠️ Please fill in all fields before submitting.");
    return;
  }

  alert("✅ Thank you " + name + "! Your message has been sent successfully.");
  document.getElementById("contactForm").reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
}); 