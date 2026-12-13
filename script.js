const homePage = document.getElementById("homePage");
const calculatorPage = document.getElementById("calculatorPage");

function showPage(page) {
  document.querySelectorAll(".page").forEach((item) => item.classList.remove("active"));
  page.classList.add("active");
  window.scrollTo(0, 0);
}

document.getElementById("openCalculator").addEventListener("click", () => {
  showPage(calculatorPage);
});

document.getElementById("backHome").addEventListener("click", () => {
  showPage(homePage);
});

document.getElementById("openNotepad").addEventListener("click", () => {
  alert("Notepad page-er HTML/JS code ekhono deya hoyni. Code dile eta-o add kore debo.");
});

// Calculator logic
const display = document.querySelector(".display");
const operatorButtons = document.querySelectorAll(".calculator-page .operator");
const numberButtons = document.querySelectorAll(".calculator-page .number");
const decimalButton = document.querySelector(".calculator-page .decimal");
let expression = "";

function updateDisplay(value) {
  display.textContent = value || "0";
}

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (expression === "0") expression = "";
    expression += button.textContent;
    updateDisplay(expression);
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const last = expression.slice(-1);
    if (!expression || "+-%*/".includes(last)) return;
    expression += button.textContent;
    updateDisplay(expression);
  });
});

decimalButton.addEventListener("click", () => {
  const currentNumber = expression.split(/[+%*/-]/).pop();
  if (currentNumber.includes(".")) return;
  if (!expression || "+-%*/".includes(expression.slice(-1))) expression += "0";
  expression += ".";
  updateDisplay(expression);
});

document.querySelector(".equal").addEventListener("click", () => {
  if (!expression) return;
  try {
    // Only allow calculator characters before evaluating.
    if (!/^[0-9+\-*/%.() ]+$/.test(expression)) throw new Error("Invalid expression");
    const result = Function('"use strict"; return (' + expression + ')')();
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    expression = String(Number(result.toFixed(10)));
    updateDisplay(expression);
  } catch {
    expression = "";
    updateDisplay("Error");
  }
});

document.getElementById("clear").addEventListener("click", () => {
  expression = "";
  updateDisplay("0");
});

document.getElementById("del").addEventListener("click", () => {
  expression = expression.slice(0, -1);
  updateDisplay(expression);
});
