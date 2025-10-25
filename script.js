// Calculator functionality
const display = document.getElementById("display");
const allButtons = document.querySelectorAll(".btn");

// Add click event listeners to all buttons
allButtons.forEach((button) => {
  button.addEventListener("click", function() {
    const action = this.getAttribute("data-action");
    const value = this.getAttribute("data-value");

    if (action === "clear") {
      clearDisplay();
    } else if (action === "backspace") {
      backspace();
    } else if (action === "calculate") {
      calculate();
    } else if (value) {
      append(value);
    }
  });
});

function append(value) {
  if (display) {
    display.value += value;
  }
}

function clearDisplay() {
  if (display) {
    display.value = "";
  }
}

function backspace() {
  if (display) {
    display.value = display.value.slice(0, -1);
  }
}

function calculate() {
  if (!display) return;
  
  try {
    let expression = display.value.replace(/(\d+)%/g, '($1/100)');
    display.value = eval(expression);
    
    const calcBox = document.querySelector(".calculator");
    if (calcBox) {
      calcBox.classList.add("pulse");
      setTimeout(() => calcBox.classList.remove("pulse"), 300);
    }
  } catch {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", e => {
  if (!display) return;
  if ((e.key >= "0" && e.key <= "9") || "+-*/.%".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    backspace();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});