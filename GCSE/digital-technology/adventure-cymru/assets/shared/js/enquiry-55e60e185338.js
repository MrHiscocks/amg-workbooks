const form = document.querySelector("#enquiry-form");
const message = document.querySelector("#enquiry-message");
const reply = document.querySelector("#enquiry-reply");
const email = document.querySelector("#enquiry-email");
const result = document.querySelector("#enquiry-result");
const preview = document.querySelector("#enquiry-preview");
const previewText = document.querySelector("#enquiry-preview-text");

// An email address is required when the reply box is ticked.
email.required = reply.checked;
form.addEventListener("input", () => {
  email.required = reply.checked;
  result.textContent = "";
  preview.hidden = true;
});

// The browser checks required fields and email format before submit.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = message.value.trim();
  if (!text) {
    result.textContent = "Enter a message.";
    message.focus();
    return;
  }
  result.textContent = "Your enquiry passes the practice check.";
  previewText.textContent = text;
  preview.hidden = false;
});
