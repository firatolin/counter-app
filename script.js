let count = 0;

const display = document.getElementById("counter-display");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");
const timeElement = document.getElementById("time");

function updateDisplay() {
  display.textContent = count;
  decBtn.disabled = count <= 0;
}

function updateTime() {
  const now = new Date();
  timeElement.textContent = `🕒 ${now.toLocaleTimeString()}`;
}

incBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateDisplay();
  }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

// Update the time every second
setInterval(updateTime, 1000);

// Initial load
updateDisplay();
updateTime();
