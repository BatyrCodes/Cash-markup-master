const currencyInput = document.querySelector('[data-element="currency-input"]');
const resultInput = document.querySelector('[data-element="result-input"]');
const currencySwitchBlock = document.querySelector(
  '[data-element="currency-switch-block"]'
);
const currencyElements = document.querySelectorAll('[data-element="currency"]');
const currencyList = document.querySelector('[data-element="currency-list"]');

let currentCurrency = "USD";
let presetCurrencies = [];
currencyElements.forEach((el) => presetCurrencies.push(el.dataset.currency));
let presetCurrenciesObj = {};

//Back

const requestData = () => {
  let request = new XMLHttpRequest();

  request.open(
    "GET",
    "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json",
    true
  );
  request.onload = function () {
    if (request.status == 200) {
      JSON.parse(this.response).filter((res) => {
        presetCurrencies.includes(res.cc);
        presetCurrenciesObj[res.cc] = res.rate;
      });
    }
  };
  request.send();
};

//Front
const validation = (key) => {
  return /\D/.test(key);
};
const exchangeSum = (rate, sum) => {
  resultInput.value = (sum * rate).toFixed(2);
};

currencyInput.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/[^.\d]+/g, "");
});

currencyInput.addEventListener("keyup", (e) => {
  if (!currencyInput.value) return;
  exchangeSum(presetCurrenciesObj[`${currentCurrency}`], currencyInput.value);
});

currencySwitchBlock.addEventListener("click", () => {
  currencyList.classList.toggle("hidden");
});

currencyList.addEventListener("click", (e) => {
  let element;
  if (e.target.dataset.element === "currency-list") return;
  e.target.dataset.element !== "currency"
    ? (element = e.target.closest('[data-element="currency"]'))
    : (element = e.target);

  currencySwitchBlock.className = `${element.dataset.currency.toLowerCase()}-image calculator-select__block`;

  currencySwitchBlock.querySelector('[data-element="select-head"]').innerHTML =
    element.querySelector('[data-element="select-head"]').innerHTML;

  currentCurrency = element.dataset.currency;
  if (!currencyInput.value) return;
  exchangeSum(presetCurrenciesObj[`${currentCurrency}`], currencyInput.value);
});
requestData();
