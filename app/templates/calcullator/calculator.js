const sum = document.querySelector("#sum-range");
const days = document.querySelector("#days-range");
const moneyInput = document.querySelector('[data-element="money-input"]');
const daysInput = document.querySelector('[data-element="days-input"]');
const realAnnualInterestRate = document.querySelector('[data-element="real-annual-interest-rate"]');
const returnWithPercent = document.querySelector(
  '[data-element="return-with-percent"]'
);
const form = document.querySelector('[data-element="form-calculator"]');

const shortTerm = 0.4;
const middleTerm = 0.44;
const longTerm = 0.49;
const maxLoan = 7000;

const setActualTotalSumAndRealRate = () => {
  
  const totalAmount = (
    Number(moneyInput.value) * (1 + getAnnualInterestRate(daysInput.value) * daysInput.value / 365)
  )
  
  realAnnualInterestRate.textContent = `${(((totalAmount / moneyInput.value) ** (365 / daysInput.value ) - 1) *100).toFixed(2)}%`;
  
  returnWithPercent.textContent = `${totalAmount.toFixed(2)}₴`;
};

const validateNumbers = (val, input) => {
    input.value = val.replace(/[^.\d]+/g, "");
}

const validateMaxAndMinValue = (val, input, maxNumber, minNumber) => {
  val = val >= maxNumber ? maxNumber : val <= minNumber ? minNumber : val;
  input.value = val;
  setFormattedDate();
};

const getWeekDay = (date) => {
  return ["вс", "пн", "вт", "ср", "чт", "пт", "сб"][date.getDay()];
};

const setFormattedDate = () => {
  let countDaysDate = new Date(Date.now() + daysInput.value * 24 * 60 * 60 * 1000)
  document.querySelector(
    '[data-element="return-date"]'
  ).textContent = `${getWeekDay(countDaysDate)}, 
  ${countDaysDate.toLocaleDateString("sv").split("-").reverse().join(".")}`;
};


const getAnnualInterestRate = (term) => {
  return term <= 7 ? shortTerm : term >= 8 && term <= 20 ? middleTerm : longTerm;
}

setFormattedDate();
setActualTotalSumAndRealRate();

form.addEventListener("input", ({ target}) => {
  const {value} = target
  switch (target) {
    case sum:
      moneyInput.value = Math.round(sum.value / 100) * 100 === 0 ? 1 : Math.round(sum.value / 100) * 100;
      break;
    case days:
      daysInput.value = days.value;
      break;
    case moneyInput:
      validateNumbers(value, moneyInput);
      break;
    case daysInput:
      validateNumbers(value, daysInput)
    default:
      return;
  }
});


form.addEventListener("change", ({ target}) => {
  const {value} = target
  switch (target) {
    case moneyInput:
      validateMaxAndMinValue(value, moneyInput, maxLoan, 1);
      document.querySelector(
        '[data-element="sum"]'
      ).innerHTML = `${moneyInput.value}₴`;
      
      sum.value = moneyInput.value;
      setActualTotalSumAndRealRate();
      break;
    case sum:
      document.querySelector(
        '[data-element="sum"]'
      ).innerHTML = `${moneyInput.value}₴`;
      setActualTotalSumAndRealRate();
      break;
    case daysInput:
      validateMaxAndMinValue(value, daysInput, 30, 1);
      days.value = daysInput.value;
      setActualTotalSumAndRealRate();
      break;
    case days:
      setActualTotalSumAndRealRate();
      setFormattedDate();
      break;
    default:
      return;
  }
});
