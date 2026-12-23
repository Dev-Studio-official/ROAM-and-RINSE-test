document.addEventListener("DOMContentLoaded", () => {
  const packageSelect = document.getElementById("package-select");
  const bookingForm = document.getElementById("booking-form");
  const submitBtn = document.getElementById("submit-btn");
  const statusMsg = document.getElementById("form-status");

  // 1. Auto-select package if user clicked a package card on index.html
  if (packageSelect) {
    const params = new URLSearchParams(window.location.search);
    const chosenPkg = params.get("pkg");
    if (chosenPkg) {
      packageSelect.value = chosenPkg;
    }
  }

  // 2. Submit Appointment Form via Web3Forms
  if (bookingForm) {
    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Request...";
      statusMsg.textContent = "";

      const formData = new FormData(bookingForm);

      try {
        const response = await fetch("https://web3forms.com", {
          method: "POST",
          body: formData
        });
        const result = await response.json();

        if (result.success) {
          statusMsg.style.color = "#22c55e";
          statusMsg.textContent = "✓ Request Sent! We'll text or email you shortly to confirm.";
          bookingForm.reset();
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (error) {
        statusMsg.style.color = "#ef4444";
        statusMsg.textContent = "Something went wrong. Please call or text us directly to book.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Request My Detail";
      }
    });
  }
});
