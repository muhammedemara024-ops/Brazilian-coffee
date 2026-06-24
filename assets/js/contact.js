document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const subject = document.getElementById("subject")?.value.trim();
    const message = document.getElementById("message")?.value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }

    try {
      const contactMessages = Storage.get(StorageKeys.CONTACT_MESSAGES) || [];
      contactMessages.push({ name, email, subject, message, date: new Date().toISOString() });
      Storage.set(StorageKeys.CONTACT_MESSAGES, contactMessages);
      showToast("Message sent successfully! We'll get back to you soon.", "success");
      form.reset();
    } catch (error) {
      console.error("Failed to save message:", error);
      showToast("Failed to send message. Please try again.", "error");
    }
  });
});