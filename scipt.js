const myForm = document.querySelector("form");
const required = [
  "first-name",
  "last-name",
  "email-address",
  "textarea",
  "radio-group",
  "checkbox",
];

// Toast function
function showToast(message, success = true) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.style.backgroundColor = success ? "#4CAF50" : "#f44336"; // green for success, red for error
  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000); // disappear after 3 seconds
}

myForm.addEventListener("submit", validation);

function validation(e) {
  e.preventDefault();

  // Hide all errors first
  document
    .querySelectorAll(".error")
    .forEach((item) => item.classList.add("hide"));

  let error = false;
  let data = {};

  required.forEach(function (fieldId) {
    switch (fieldId) {
      case "first-name":
        let firstName = document.getElementById("first-name").value.trim();
        data.firstName = firstName;
        if (firstName === "") {
          error = true;
          document.getElementById("error-first-name").classList.remove("hide");
        }
        break;

      case "last-name":
        let lastName = document.getElementById("last-name").value.trim();
        data.lastName = lastName;
        if (lastName === "") {
          error = true;
          document.getElementById("error-last-name").classList.remove("hide");
        }
        break;

      case "email-address":
        let email = document.getElementById("email-address").value.trim();
        data.email = email;
        if (email === "") {
          error = true;
          document.getElementById("error-email").classList.remove("hide");
        } else if (!/\S+@\S+\.\S+/.test(email)) {
          error = true;
          document.getElementById("error-email").classList.remove("hide");
        }
        break;

      case "textarea":
        let message = document.getElementById("textarea").value.trim();
        data.message = message;
        if (message === "") {
          error = true;
          document.getElementById("error-message").classList.remove("hide");
        }
        break;

      case "radio-group":
        let selectedQuery = document.querySelector(
          "input[name='query']:checked"
        );
        if (!selectedQuery) {
          error = true;
          document.getElementById("error-query").classList.remove("hide");
        } else {
          data.queryType = selectedQuery.value;
        }
        break;

      case "checkbox":
        let consentBox = document.querySelector("input[name='consent']");
        if (!consentBox.checked) {
          error = true;
          document.getElementById("error-consent").classList.remove("hide");
        } else {
          data.consent = true;
        }
        break;
    }
  });

  // Handle results
  if (error) {
    showToast("Please fix the errors before submitting.", false);
  } else {
    showToast(
      "Message Sent! Thanks for completing the form. We'll be in touch soon! 🎉",
      true
    );
    console.log("Form data:", data);

    // Optional: Reset form after successful submission
    setTimeout(() => {
      myForm.reset();
    }, 1000); // Reset after 1 second so user can see the success state
  }
}
