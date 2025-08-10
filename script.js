document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");
  const nameInput = document.getElementById("name");
  const surnameInput = document.getElementById("surname");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const repeatPasswordInput = document.getElementById("repeatPassword");

  function showError(input, message) {
    input.classList.add("error");
    const errorSpan = input.parentNode.querySelector(".error-message");
    if (errorSpan) {
      errorSpan.textContent = message;
      errorSpan.style.display = "block";
    }
  }

  function hideError(input) {
    input.classList.remove("error");
    const errorSpan = input.parentNode.querySelector(".error-message");
    if (errorSpan) {
      errorSpan.style.display = "none";
    }
  }

  function validateName() {
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Please enter name");
      return false;
    } else {
      hideError(nameInput);
      return true;
    }
  }

  function validateSurname() {
    if (surnameInput.value.trim() === "") {
      showError(surnameInput, "Please enter surname");
      return false;
    } else {
      hideError(surnameInput);
      return true;
    }
  }

  function validatePhone() {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    if (phoneInput.value.trim() === "") {
      showError(phoneInput, "Please enter phone number");
      return false;
    } else if (!phoneRegex.test(phoneInput.value.trim())) {
      showError(phoneInput, "Please enter valid phone number");
      return false;
    } else {
      hideError(phoneInput);
      return true;
    }
  }

  function validateEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
      showError(emailInput, "Please enter email");
      return false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter valid email");
      return false;
    } else {
      hideError(emailInput);
      return true;
    }
  }

  function validatePassword() {
    if (passwordInput.value.trim() === "") {
      showError(passwordInput, "Please enter password");
      return false;
    } else if (passwordInput.value.length < 6) {
      showError(passwordInput, "Password must be at least 6 characters");
      return false;
    } else {
      hideError(passwordInput);
      return true;
    }
  }

  function validateRepeatPassword() {
    if (repeatPasswordInput.value.trim() === "") {
      showError(repeatPasswordInput, "Please repeat password");
      return false;
    } else if (repeatPasswordInput.value !== passwordInput.value) {
      showError(repeatPasswordInput, "Passwords do not match");
      return false;
    } else {
      hideError(repeatPasswordInput);
      return true;
    }
  }

  nameInput.addEventListener("blur", validateName);
  surnameInput.addEventListener("blur", validateSurname);
  phoneInput.addEventListener("blur", validatePhone);
  emailInput.addEventListener("blur", validateEmail);
  passwordInput.addEventListener("blur", validatePassword);
  repeatPasswordInput.addEventListener("blur", validateRepeatPassword);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const isNameValid = validateName();
    const isSurnameValid = validateSurname();
    const isPhoneValid = validatePhone();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isRepeatPasswordValid = validateRepeatPassword();

    if (
      isNameValid &&
      isSurnameValid &&
      isPhoneValid &&
      isEmailValid &&
      isPasswordValid &&
      isRepeatPasswordValid
    ) {
      alert("Registration successful!");
      form.reset();

      [
        nameInput,
        surnameInput,
        phoneInput,
        emailInput,
        passwordInput,
        repeatPasswordInput,
      ].forEach((input) => {
        hideError(input);
      });
    }
  });
});
