const topics = ["Saturday availability", "Borrowing kit", "Activities"];
const topicSelect = document.querySelector("#enquiry-topic");

for (const topic of topics) {
  topicSelect.add(new Option(topic, topic));
}

const form = document.querySelector("#enquiry-form");
const message = document.querySelector("#enquiry-message");
const reply = document.querySelector("#enquiry-reply");
const email = document.querySelector("#enquiry-email");
const result = document.querySelector("#enquiry-result");
const preview = document.querySelector("#enquiry-preview");
const previewText = document.querySelector("#enquiry-preview-text");

function showError(text, field) {
  result.textContent = text;
  result.classList.add("is-error");
  field.setAttribute("aria-invalid", "true");
  field.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = "";
  preview.hidden = true;
  previewText.textContent = "";
  result.classList.remove("is-error");

  for (const field of [topicSelect, message, email]) {
    field.removeAttribute("aria-invalid");
  }

  if (!topicSelect.value) {
    showError("Choose a topic.", topicSelect);
    return;
  }

  if (!message.value.trim()) {
    showError("Enter a message.", message);
    return;
  }

  if (reply.checked && !email.value.trim()) {
    showError("Enter your email address for a reply.", email);
    return;
  }

  if (email.validity.typeMismatch) {
    showError("Enter a valid email address.", email);
    return;
  }

  result.textContent = "Your enquiry passes the practice check.";
  const first80 = message.value.trim().slice(0, 80);
  const ending = message.value.trim().length > 80 ? "…" : "";
  previewText.textContent = first80 + ending;
  preview.hidden = false;
});
