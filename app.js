document.getElementById("waitlist").addEventListener("submit", async function(e) {
  e.preventDefault();

  const message = document.getElementById("message");

  const formData = {
    business: e.target.business.value,
    email: e.target.email.value
  };

  message.innerText = "Submitting...";
  message.className = "";

  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    message.innerText = data.message;
    message.className = res.ok ? "success" : "error";
  } catch (err) {
    message.innerText = "Server error. Please try again.";
    message.className = "error";
  }
});