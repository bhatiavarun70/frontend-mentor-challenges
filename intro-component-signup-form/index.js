const formData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};
const errors = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};
const inputEls = document.querySelectorAll("#intro-form input");
const errorIcons = document.getElementsByClassName("error-icon");
const formEl = document.querySelector("#intro-form");
const formBtn = document.getElementsByClassName("form-submit-btn")[0];

const handleChange = (event) => {
  const fieldName = event.target.name;
  const value = event.target.value;
  const errorIcon = event.target.parentElement.querySelector(".error-icon");
  const errorText =
    event.target.parentElement.querySelector(".input-error-text");
  formData[fieldName] = event.target.value;
  if (value.trim() === "") {
    errors[fieldName] = `${fieldName} cannot be empty`;
    event.target.classList.add("error");
    if (errorIcon) errorIcon.style.display = "flex";
    if (errorText) errorText.setHTMLUnsafe(errors[fieldName]);
  } else {
    errors[fieldName] = "";
    event.target.classList.remove("error");
    if (errorIcon) errorIcon.style.display = "none";
    if (errorText) errorText.setHTMLUnsafe("");
  }
};
const handleSubmit = (event) => {
  event.preventDefault();
  let hasErrors = false;
  inputEls.forEach((inputField) => {
    const name = inputField.name;
    const errorIcon = inputField.parentElement.querySelector(".error-icon");
    const errorText =
      inputField.parentElement.querySelector(".input-error-text");
    if (formData[name].trim() === "") {
      errors[name] = `${name} cannot be empty`;
      inputField.classList.add("error");
      if (errorIcon) errorIcon.style.display = "flex";
      if (errorText) errorText.setHTMLUnsafe(errors[name]);
      hasErrors = true;
    } else {
      errors[name] = "";
      inputField.classList.remove("error");
      if (errorIcon) errorIcon.style.display = "none";
      if (errorText) errorText.setHTMLUnsafe("");
    }
  });
};
formEl.addEventListener("submit", (event) => handleSubmit(event));
inputEls.forEach((inputField) => {
  inputField.addEventListener("input", (event) => handleChange(event));
});
formBtn.addEventListener("click", (event) => handleSubmit(event));
