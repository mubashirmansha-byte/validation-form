const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const ageError = document.getElementById("ageError");

const list = document.getElementById("list");

form.addEventListener("submit", function(e) {

  e.preventDefault();

  // remove old errors
  nameError.innerHTML = "";
  emailError.innerHTML = "";
  ageError.innerHTML = "";

  let isValid = true;         // ye change hota hai isliye let

  if (nameInput.value === "") {
    nameError.innerHTML = "Name is required";
    isValid = false;
  }

  if (emailInput.value === "") {
    emailError.innerHTML = "Email is required";
    isValid = false;
  }

  if (ageInput.value === "") {
    ageError.innerHTML = "Age is required";
    isValid = false;
  }

  if (isValid) {

    const li = document.createElement("li");

    li.innerHTML =
      "Name: " + nameInput.value +
      " | Email: " + emailInput.value +
      " | Age: " + ageInput.value;

    list.appendChild(li);

    form.reset();
  }

});