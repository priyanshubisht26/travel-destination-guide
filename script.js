// Remove optional referral tracking from the visible URL without reloading.
const cleanUrl = new URL(window.location.href);
if (cleanUrl.searchParams.has("utm_source")) {
  cleanUrl.searchParams.delete("utm_source");
  window.history.replaceState(null, "", cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
}

// Handle the enquiry form. HTML checks required fields and the email type first.
const enquiryForm = document.getElementById("enquiryForm");
if (enquiryForm) {
  const message = document.getElementById("formMessage");

  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Do not reload the page.
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const place = document.getElementById("destination").value;
    const enquiry = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !place || !enquiry) {
      message.textContent = "Please fill in all required fields.";
      message.className = "error";
      return;
    }
    if (!emailPattern.test(email)) {
      message.textContent = "Please enter a valid email address.";
      message.className = "error";
      return;
    }

    // For this classroom project, store the demo enquiry on this device only.
    try {
      localStorage.setItem("travelDemoEnquiry", JSON.stringify({name, email, place, enquiry}));
      message.textContent = "Thank you, " + name + "! Your demo enquiry has been saved on this device. No email was sent.";
      message.className = "success";
      enquiryForm.reset();
    } catch (error) {
      message.textContent = "Your details are valid, but this browser could not save the demo enquiry.";
      message.className = "error";
    }
  });
  document.getElementById("clearEnquiry").addEventListener("click", function () {
    try {
      localStorage.removeItem("travelDemoEnquiry");
      message.textContent = "Saved demo enquiry cleared.";
      message.className = "success";
    } catch (error) {
      message.textContent = "Browser storage is unavailable.";
      message.className = "error";
    }
  });
}
// Close the destination dropdown when clicking outside it.
document.addEventListener("click", function (event) {
  const menu = document.querySelector("nav details");
  if (menu && !menu.contains(event.target)) menu.removeAttribute("open");
});
