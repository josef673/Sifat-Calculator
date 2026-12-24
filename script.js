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
// Open Notepad Page
document.getElementById("openNotepad").addEventListener("click", function () {
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    document.getElementById("notepadPage").classList.add("active");
    window.scrollTo(0, 0);
});
// Back to Home
document.getElementById("backNotepad").addEventListener("click", function () {
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    document.getElementById("homePage").classList.add("active");
    window.scrollTo(0, 0);
});
const button2 = document.getElementById("button2");

const firstGroup = document.getElementById("firstGroup");
const secondGroup = document.getElementById("secondGroup");

const button3 = secondGroup.querySelector(".button3");

button2.addEventListener("click", function () {

  firstGroup.classList.remove("active");
  firstGroup.classList.add("hide-left");

  secondGroup.classList.add("show-right");

});
button3.addEventListener("click", function () {

  secondGroup.classList.remove("show-right");
  secondGroup.classList.add("hide-left");

  firstGroup.classList.remove("hide-left");
  firstGroup.classList.add("active");
  firstGroup.style.animation = "moveRight 0.6s forwards";

  setTimeout(() => {
    secondGroup.classList.remove("hide-left");
    firstGroup.style.animation = "";
  }, 600);

});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
const filenamePopup = document.getElementById("filename");
const saveBtn = document.querySelector("#secondGroup .button2");

// Popup-কে body-এর সরাসরি child করা
document.body.appendChild(filenamePopup);

saveBtn.addEventListener("click", function () {
  filenamePopup.classList.toggle("show");
});
