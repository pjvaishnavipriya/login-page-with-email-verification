const step0 = document.querySelector(".step0"),
  step1 = document.querySelector(".step1"),
  step2 = document.querySelector(".step2"),
  step3 = document.querySelector(".step3"),
  userName = document.getElementById("userName"),
  userMobile = document.getElementById("userMobile"),
  userEmail = document.getElementById("userEmail"),
  emailAddress = document.getElementById("emailAddress"),
  verifyEmail = document.getElementById("verifyEmail"),
  inputs = document.querySelectorAll(".otp-group input"),
  startVerificationButton = document.querySelector(".startVerificationButton"),
  nextButton = document.querySelector(".nextButton"),
  verifyButton = document.querySelector(".verifyButton");

let OTP = "";

// ✅ On page load
window.addEventListener("load", () => {
  emailjs.init("EhjGUzN6V2hCPG84r"); // Use your own public key
  step0.style.display = "block";
  step1.style.display = "none";
  step2.style.display = "none";
  step3.style.display = "none";
  nextButton.classList.add("disable");
  verifyButton.classList.add("disable");
  startVerificationButton.classList.add("disable");
});

// ✅ Email validation only
const validateEmail = (email) => {
  const re = /\S+@\S+\.\S+/;
  if (re.test(email)) {
    nextButton.classList.remove("disable");
  } else {
    nextButton.classList.add("disable");
  }
};

// ✅ Form validation (Name, Mobile, Email)
const validateForm = () => {
  const nameValid = userName.value.trim().length > 0;
  const mobileValid = /^\d{10}$/.test(userMobile.value.trim());
  const emailValid = /\S+@\S+\.\S+/.test(userEmail.value.trim());

  if (nameValid && mobileValid && emailValid) {
    startVerificationButton.classList.remove("disable");
  } else {
    startVerificationButton.classList.add("disable");
  }
};

// ✅ Proceed to email verification step
startVerificationButton.addEventListener("click", () => {
  step0.style.display = "none";
  step1.style.display = "block";
  step2.style.display = "none";
  step3.style.display = "none";

  emailAddress.value = userEmail.value;
  validateEmail(userEmail.value);
});

// ✅ OTP generator
const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

// ✅ Check if all OTP inputs are filled
const checkOTPInputs = () => {
  let allFilled = Array.from(inputs).every((input) => input.value.trim() !== "");
  if (allFilled) {
    verifyButton.classList.remove("disable");
  } else {
    verifyButton.classList.add("disable");
  }
};

// ✅ OTP Input Listeners
inputs.forEach((input, index) => {
  input.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").charAt(0); // digits only, 1 char

    if (this.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }

    checkOTPInputs();
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Backspace" && this.value === "" && index > 0) {
      inputs[index - 1].focus();
    }
  });

  input.addEventListener("paste", function (e) {
    const data = e.clipboardData.getData("text").trim();
    if (/^\d{4}$/.test(data)) {
      inputs.forEach((inp, i) => {
        inp.value = data[i];
      });
      inputs[3].focus();
      checkOTPInputs();
    }
    e.preventDefault();
  });
});

// ✅ EmailJS config
const serviceID = "service_ip8srzk";
const templateID = "template_a3fifvg";

// ✅ Send OTP
nextButton.addEventListener("click", () => {
  nextButton.innerHTML = "⚡ Sending...";
  nextButton.classList.add("disable");

  OTP = generateOTP(); // Store for later comparison

  let templateParameter = {
    email: emailAddress.value,
    passcode: OTP,
    name: userName.value,
    mobile: userMobile.value,
    time: new Date().toLocaleTimeString(),
  };

  emailjs.send(serviceID, templateID, templateParameter).then(
    (res) => {
      console.log("SUCCESS", res);

      step1.style.display = "none";
      step2.style.display = "block";
      step3.style.display = "none";

      verifyEmail.textContent = emailAddress.value;
      nextButton.innerHTML = "Next";

      // Clear OTP fields
      inputs.forEach((input) => (input.value = ""));
      verifyButton.classList.add("disable");
    },
    (err) => {
      console.log("FAILED", err);
      nextButton.innerHTML = "Next";
      nextButton.classList.remove("disable");
      alert("Failed to send OTP. Please try again.");
    }
  );
});

// ✅ Verify OTP
verifyButton.addEventListener("click", () => {
  let enteredOTP = "";
  inputs.forEach((input) => {
    enteredOTP += input.value;
  });

  if (enteredOTP === OTP) {
    // Correct OTP
    step1.style.display = "none";
    step2.style.display = "none";
    step3.style.display = "block";
  } else {
    // Incorrect OTP
    verifyButton.classList.add("error-shake");
    setTimeout(() => {
      verifyButton.classList.remove("error-shake");
    }, 500);
  }
});

// ✅ Restart process
function changeMyEmail() {
  step0.style.display = "block";
  step1.style.display = "none";
  step2.style.display = "none";
  step3.style.display = "none";

  // Reset values
  emailAddress.value = "";
  userName.value = "";
  userEmail.value = "";
  userMobile.value = "";
  inputs.forEach((input) => (input.value = ""));
  verifyButton.classList.add("disable");
}
