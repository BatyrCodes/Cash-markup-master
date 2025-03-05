document
  .querySelector('[data-element="politic-link"]')
  .addEventListener("click", (e) => {
    e.preventDefault();
  });

document.querySelector("#submit-form").addEventListener("submit", (e) => {
  if (document.querySelector("#userChecbox").checked) return;
    
    document.querySelector('[data-element="checkbox-container"]').classList.add('not-checked')
    e.preventDefault();
});
