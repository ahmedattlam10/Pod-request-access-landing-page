import "./style.css";

const form = document.querySelector("form");
const input = document.querySelector("#email-address");
const errorMsg = document.querySelector("#error-msg");

form.noValidate = true;

function errorState(element, hasError) {
  element.ariaInvalid = String(hasError);
  if (!hasError) errorMsg.textContent = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const isEmpty = input.value.trim() === "";
  const isInvalid = input.validity.typeMismatch;
  const hasError = isEmpty || isInvalid;
  if (isEmpty) {
    errorMsg.textContent = "Oops! Please add your email";
  } else if (isInvalid) {
    errorMsg.textContent = "Oops! Please check your email";
  }
  errorState(input, hasError);
});

input.addEventListener("input", () => {
  if (input.value.trim() !== "" && !input.validity.typeMismatch) {
    errorState(input, false);
  }
});
