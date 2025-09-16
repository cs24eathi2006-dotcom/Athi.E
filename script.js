document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("userEmail").value;
  const message = document.getElementById("userMessage").value;

  if (email && message) {
    document.getElementById("formResponse").innerText = "Thank you! Your message has been received.";
    document.getElementById("contactForm").reset();
  } else {
    document.getElementById("formResponse").innerText = "Please fill out both fields.";
  }
});