const display = document.querySelector("#display");
const keys = document.querySelector(".keys");

const state = {
  currentValue: "0",
  storedValue: null,
  operator: null,
  shouldResetDisplay: false,
};

const operations = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => (b === 0 ? null : a / b),
};

function updateDisplay(value = state.currentValue) {
  display.textContent = value;
}

function formatResult(value) {
  if (value === null || Number.isNaN(value) || !Number.isFinite(value)) {
    return "Error";
  }

  return Number.parseFloat(value.toFixed(10)).toString();
}

function enterNumber(number) {
  if (state.shouldResetDisplay || state.currentValue === "Error") {
    state.currentValue = number;
    state.shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  state.currentValue = state.currentValue === "0" ? number : state.currentValue + number;
  updateDisplay();
}

function enterDecimal() {
  if (state.shouldResetDisplay || state.currentValue === "Error") {
    state.currentValue = "0.";
    state.shouldResetDisplay = false;
  } else if (!state.currentValue.includes(".")) {
    state.currentValue += ".";
  }

  updateDisplay();
}

function clearCalculator() {
  state.currentValue = "0";
  state.storedValue = null;
  state.operator = null;
  state.shouldResetDisplay = false;
  updateDisplay();
}

function deleteLastDigit() {
  if (state.shouldResetDisplay || state.currentValue === "Error") {
    clearCalculator();
    return;
  }

  state.currentValue = state.currentValue.length > 1 ? state.currentValue.slice(0, -1) : "0";
  updateDisplay();
}

function applyPercent() {
  if (state.currentValue === "Error") {
    clearCalculator();
    return;
  }

  state.currentValue = formatResult(Number(state.currentValue) / 100);
  updateDisplay();
}

function calculate() {
  if (!state.operator || state.storedValue === null) {
    return;
  }

  const left = Number(state.storedValue);
  const right = Number(state.currentValue);
  const result = operations[state.operator](left, right);

  state.currentValue = formatResult(result);
  state.storedValue = null;
  state.operator = null;
  state.shouldResetDisplay = true;
  updateDisplay();
}

function chooseOperator(operator) {
  if (state.currentValue === "Error") {
    clearCalculator();
    return;
  }

  if (state.operator && !state.shouldResetDisplay) {
    calculate();
  }

  state.storedValue = state.currentValue;
  state.operator = operator;
  state.shouldResetDisplay = true;
}

function handleButtonClick(event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.number) {
    enterNumber(button.dataset.number);
    return;
  }

  if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
    return;
  }

  const actions = {
    clear: clearCalculator,
    delete: deleteLastDigit,
    decimal: enterDecimal,
    equals: calculate,
    percent: applyPercent,
  };

  actions[button.dataset.action]?.();
}

function handleKeyboardInput(event) {
  if (/^\d$/.test(event.key)) {
    enterNumber(event.key);
    return;
  }

  if (event.key in operations) {
    chooseOperator(event.key);
    return;
  }

  if (event.key === "." || event.key === ",") {
    enterDecimal();
    return;
  }

  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
    return;
  }

  if (event.key === "Backspace") {
    deleteLastDigit();
    return;
  }

  if (event.key === "Escape") {
    clearCalculator();
  }
}

keys.addEventListener("click", handleButtonClick);
window.addEventListener("keydown", handleKeyboardInput);
