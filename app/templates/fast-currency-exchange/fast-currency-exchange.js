const inputs = document.querySelectorAll("[data-element='color-radio']");
const imageBlockImage = document.querySelector('[data-element="automat-image"');

document
  .querySelector("[data-element='radio-buttons-block']")
  .addEventListener("click", () => {
    for (let input of inputs) {
      if (input.checked) {
        imageBlockImage.src = `${object_name.templateUrl}/assets/images/${input.value}.png`;
      }
    }
  });
