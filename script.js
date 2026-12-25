const form = document.querySelector(".form");
const initialState = document.querySelector(".initialState");
const numbers = document.querySelectorAll('input[name="numbers"]');
const thankYouState = document.querySelector(".thankYouState");
const numberMessage = document.querySelector("#numberMessage");
//! Event Lissner on  Form
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const numbersArray = Array.from(numbers);
  const checkedNumbers = numbersArray.find((number) => {
    return number.checked;
  });
  if (checkedNumbers) {
    initialState.hidden = true;
    thankYouState.hidden = false;
    numberMessage.textContent = checkedNumbers.value;
  } else {
    initialState.hidden = false;
    thankYouState.hidden = true;
  }
});
