const timeEl = document.querySelector('.time');
const modeEl = document.querySelector('.mode');
const startBtn = document.querySelector('.start');
const pauseBtn = document.querySelector('.pause');
const resetBtn = document.querySelector('.reset');
const modeBtns = document.querySelectorAll('.mode-btn');

const pomodoroTime = 25 * 60;
const shortBreakTime = 5 * 60;
const longBreakTime = 15 * 60;

let currentTime = pomodoroTime;
let timerInterval = null;
let currentMode = "pomodoro";

modeEl.textContent = "Focus";

function updateDisplay() {
    const min = Math.floor(currentTime / 60);
    const sec = currentTime % 60;
    timeEl.textContent = `${min}:${String(sec).padStart(2, '0')}`;
}

updateDisplay();

startBtn.addEventListener("click", () => {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        currentTime--;
        updateDisplay();

        if (currentTime <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            switchMode(currentMode === "pomodoro" ? "short" : "pomodoro");
        }
    }, 1000);
});

pauseBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener("click", () => {
    switchMode(currentMode);
});

function switchMode(mode) {
    clearInterval(timerInterval);
    timerInterval = null;
    currentMode = mode;

    if (mode === "pomodoro") {
        currentTime = pomodoroTime;
        modeEl.textContent = "Focus";
    } else if (mode === "short") {
        currentTime = shortBreakTime;
        modeEl.textContent = "Short Break";
    } else {
        currentTime = longBreakTime;
        modeEl.textContent = "Long Break";
    }

    modeBtns.forEach(b => b.classList.remove("active"));
    document.querySelector(`[data-mode="${mode}"]`).classList.add("active");
    updateDisplay();
}

modeBtns.forEach(btn =>
    btn.addEventListener("click", () => switchMode(btn.dataset.mode))
);
