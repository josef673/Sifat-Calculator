
document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // PAGE SWITCHING
  // =========================

  const homePage = document.getElementById("homePage");
  const calculatorPage = document.getElementById("calculatorPage");
  const notepadPage = document.getElementById("notepadPage");

  function showPage(page) {
    document.querySelectorAll(".page").forEach(item => {
      item.classList.remove("active");
    });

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
    showPage(notepadPage);
  });

  document.getElementById("backNotepad").addEventListener("click", () => {
    showPage(homePage);
  });


  // =========================
  // CALCULATOR
  // =========================

  const display = document.querySelector(".display");
  const operatorButtons = document.querySelectorAll(".calculator-page .operator");
  const numberButtons = document.querySelectorAll(".calculator-page .number");
  const decimalButton = document.querySelector(".calculator-page .decimal");

  let expression = "";

  function updateDisplay(value) {
    display.textContent = value || "0";
  }

  numberButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (expression === "0") expression = "";

      expression += button.textContent;
      updateDisplay(expression);
    });
  });

  operatorButtons.forEach(button => {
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

    if (!expression || "+-%*/".includes(expression.slice(-1))) {
      expression += "0";
    }

    expression += ".";
    updateDisplay(expression);
  });

  document.querySelector(".equal").addEventListener("click", () => {
    if (!expression) return;

    try {
      if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
        throw new Error("Invalid expression");
      }

      const result = Function('"use strict"; return (' + expression + ')')();

      if (!Number.isFinite(result)) {
        throw new Error("Invalid result");
      }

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


  // =========================
  // NOTEPAD ELEMENTS
  // =========================

  const firstGroup = document.getElementById("firstGroup");
  const secondGroup = document.getElementById("secondGroup");
  const thirdGroup = document.getElementById("thirdGroup");

  const createButton = document.getElementById("button2");
  const openFolderButton = document.getElementById("button3");

  const noteInput = secondGroup.querySelector(".note-input");
  const editorBack = secondGroup.querySelector(".note-buttons .button3");
  const saveButton = secondGroup.querySelector(".note-buttons .button2");

  const popup = document.getElementById("filename");
  const filenameInput = document.getElementById("name");
  const submitButton = document.getElementById("submit");

  let openedFromFolder = false;
  let openedFromFolder = false

  // =========================
  // GROUP ANIMATION
  // =========================

  function changeGroup(oldGroup, newGroup) {

    oldGroup.classList.remove("active", "show-right");
    oldGroup.classList.add("hide-left");

    newGroup.style.flexDirection = "column";
    newGroup.style.display = "flex";

    newGroup.classList.remove("active", "hide-left");
    newGroup.classList.add("show-right");

    setTimeout(() => {
      oldGroup.classList.remove("hide-left");
      oldGroup.style.display = "none";

      newGroup.classList.remove("show-right");
      newGroup.classList.add("active");
      newGroup.style.display = "flex";
    }, 600);
  }

  createButton.addEventListener("click", () => {

    openedFromFolder = false;
    currentNoteId = null;
    noteInput.value = "";
    filenameInput.value = "";
    popup.classList.remove("show");

    changeGroup(firstGroup, secondGroup);
  });

  editorBack.addEventListener("click", () => {

    popup.classList.remove("show");

    if (openedFromFolder) {
      renderNotes();
      changeGroup(secondGroup, thirdGroup);
    } else {
      changeGroup(secondGroup, firstGroup);
    }
  });

  openFolderButton.addEventListener("click", () => {

    openedFromFolder = true;

    renderNotes();
    changeGroup(firstGroup, thirdGroup);
  });

  saveButton.addEventListener("click", () => {
    popup.classList.toggle("show");
  });

  function getNotes() {
    try {
      return JSON.parse(localStorage.getItem("sifatNotes")) || [];
    } catch (error) {
      return [];
    }
  }

submitButton.addEventListener("click", () => {

  const noteName = filenameInput.value.trim();
  const noteText = noteInput.value;

  if (!noteName) {
    alert("Please enter a filename!");
    filenameInput.focus();
    return;
  }

  try {
    const notes = getNotes();

    if (currentNoteId) {
      // আগের ফাইল Update
      const index = notes.findIndex(note => note.id === currentNoteId);

      if (index !== -1) {
        notes[index].name = noteName;
        notes[index].text = noteText;
      }

    } else {
      // নতুন ফাইল তৈরি
      const newNote = {
        id: Date.now().toString(),
        name: noteName,
        text: noteText
      };

      notes.push(newNote);
      currentNoteId = newNote.id;
    }

    localStorage.setItem("sifatNotes", JSON.stringify(notes));

    popup.classList.remove("show");
    filenameInput.value = "";

    alert("Note saved successfully!");

  } catch (error) {
    alert("Note could not be saved!");
  }
});

function renderNotes() {

  thirdGroup.innerHTML = "";
  thirdGroup.style.flexDirection = "column";

  const notes = getNotes();

  notes.forEach(note => {

    const noteRow = document.createElement("div");
    noteRow.style.display = "flex";
    noteRow.style.gap = "10px";
    noteRow.style.width = "100%";

    const noteButton = document.createElement("button");
    noteButton.type = "button";
    noteButton.className = "button2";
    noteButton.textContent = note.name;
    noteButton.style.flex = "1";

    noteButton.addEventListener("click", () => {
      openedFromFolder = true;
      currentNoteId = note.id;
      noteInput.value = note.text;
      filenameInput.value = note.name;

      changeGroup(thirdGroup, secondGroup);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button3";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {

      if (confirm("Are you sure you want to delete this file?")) {

        const updatedNotes = getNotes().filter(item => item.id !== note.id);

        localStorage.setItem("sifatNotes", JSON.stringify(updatedNotes));

        renderNotes();
      }
    });

    noteRow.appendChild(noteButton);
    noteRow.appendChild(deleteButton);

    thirdGroup.appendChild(noteRow);
  });
}
 if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(error => {
      console.log("Service Worker:", error);
    });
  }

});
