// const motivationalQuotes = [
//     {
//         text: "Believe you can and you're halfway there.",
//         author: "Theodore Roosevelt"
//     },
//     {
//         text: "The only way to do great work is to love what you do.",
//         author: "Steve Jobs"
//     },
//     {
//         text: "Don't watch the clock; do what it does. Keep going.",
//         author: "Sam Levenson"
//     },
//     {
//         text: "The future belongs to those who believe in the beauty of their dreams.",
//         author: "Eleanor Roosevelt"
//     },
//     {
//         text: "It always seems impossible until it's done.",
//         author: "Nelson Mandela"
//     },
//     {
//         text: "Your time is limited, don't waste it living someone else's life.",
//         author: "Steve Jobs"
//     },
//     {
//         text: "The only limit to our realization of tomorrow will be our doubts of today.",
//         author: "Franklin D. Roosevelt"
//     },
//     {
//         text: "Act as if what you do makes a difference. It does.",
//         author: "William James"
//     }
// ];

// const taskInput = document.querySelector('.add-task input');
// const addTaskBtn = document.querySelector('#addTaskBtn');
// const taskList = document.querySelector('#taskList');
// const emptyMessage = document.querySelector('.empty-message');
// const filters = document.querySelectorAll('.filter');
// const newQuoteBtn = document.querySelector('.new-quote');


// function openFeatures() {
//     const allElem = document.querySelectorAll('.elem');
//     const allfullElem = document.querySelectorAll('.fullElem');
//     const allBackBtn = document.querySelectorAll('.fullElem .back');

//     allElem.forEach((elem) => {
//         elem.addEventListener("click", () => {

//             if (elem.id === 2) {
//                 allfullElem[elem.id].style.display = "flex";

//             }

//             allfullElem[elem.id].style.display = "block";
//         })
//     })

//     allBackBtn.forEach((back) => {
//         back.addEventListener("click", () => {
//             allfullElem[back.id].style.display = "none";
//         })
//     })
// }
// openFeatures();

// addTaskBtn.addEventListener("click", () => {
//     const value = taskInput.value;

//     if (value.trim() === "") {
//         console.log("please enter somthing");
//         return;
//     }
//     console.log(value);
//     taskInput.value = "";

//     // tasks.push({
//     //     text: value,
//     //     completed: false
//     // })
//     // saveTasks();


//     let div = document.createElement('li');
//     div.classList.add('task');

//     div.innerHTML = `
//                     <span class="task-text">${value}</span>
//                     <div class="task-actions">
//                         <button class="complete">✔</button>
//                         <button class="delete">✖</button>
//                     </div>
//                 `

//     taskList.appendChild(div);
//     updateEmptyMessage();

//     const deleteBtn = div.querySelector('.delete');
//     deleteBtn.addEventListener("click", () => {
//         div.remove();
//         updateEmptyMessage()

//     })

//     const completeBtn = div.querySelector('.complete');

//     completeBtn.addEventListener("click", () => {
//         div.classList.toggle("completed");
//     });
// });

// function updateEmptyMessage() {
//     if (taskList.children.length === 0) {
//         emptyMessage.style.display = "block";
//     } else {
//         emptyMessage.style.display = "none";
//     }
// }
// updateEmptyMessage()

// filters.forEach((btn) => {
//     btn.addEventListener("click", () => {

//         filters.forEach(f => f.classList.remove('active'));
//         btn.classList.add('active');

//         let type = btn.dataset.filter;
//         // console.log(type);

//         const tasks = document.querySelectorAll('.task')

//         tasks.forEach((task) => {
//             if (type === 'all') {
//                 task.style.display = 'flex';
//             }
//             else if (type === 'completed') {
//                 if (task.classList.contains('completed')) {
//                     task.style.display = 'flex';
//                 }
//                 else {
//                     task.style.display = 'none';
//                 }
//             }
//             else if (type === 'pending') {
//                 if (!task.classList.contains('completed')) {
//                     task.style.display = 'flex';
//                 }
//                 else {
//                     task.style.display = 'none';
//                 }
//             }
//         })
//     })
// })

// async function getMotivation() {
//     const quote = document.querySelector('.quote');
//     const author = document.querySelector('.author');
//     // const quoteBox = document.querySelector('.quote-box');

//     const randomIdx = Math.floor(Math.random() * motivationalQuotes.length);
//     const randomQuote = motivationalQuotes[randomIdx];
//     const Title = randomQuote.text;
//     const Author = randomQuote.author;

//     quote.innerHTML = Title;
//     author.innerHTML = Author;
// }
// newQuoteBtn.addEventListener('click', getMotivation);


// // pomodoro js

// const timeEl = document.querySelector('.time');
// const modeEl = document.querySelector('.mode');
// const startBtn = document.querySelector('.start');
// const pauseBtn = document.querySelector('.pause');
// const resetBtn = document.querySelector('.reset');
// const modeBtn = document.querySelectorAll('.mode-btn');

// const pomodoroTime = 25 * 60;
// const shortBreakTime = 5 * 60;
// const longBreakTime = 15 * 60;

// let currentTime = pomodoroTime;
// let timerInterval = null;
// let currentMode = "pomodoro";

// modeEl.textContent = "Focus";

// function updateDisplay() {
//     const minutes = Math.floor(currentTime / 60);
//     const seconds = currentTime % 60;
//     timeEl.textContent = `${minutes}:${String(seconds).padStart(2, '0')}`;
// }
// updateDisplay();

// /* START */
// startBtn.addEventListener("click", () => {
//     if (timerInterval) return;

//     timerInterval = setInterval(() => {
//         currentTime--;
//         updateDisplay();

//         if (currentTime <= 0) {
//             clearInterval(timerInterval);
//             timerInterval = null;

//             if (currentMode === "pomodoro") {
//                 switchMode("short");
//             }
//             else {
//                 switchMode("pomodoro");
//             }
//         }
//     }, 1000);
// });

// /* PAUSE */
// pauseBtn.addEventListener("click", () => {
//     if (!timerInterval) return;
//     clearInterval(timerInterval);
//     timerInterval = null;
// });

// /* RESET */
// resetBtn.addEventListener("click", () => {
//     clearInterval(timerInterval);
//     timerInterval = null;

//     if (currentMode === "pomodoro") currentTime = pomodoroTime;
//     else if (currentMode === "short") currentTime = shortBreakTime;
//     else if (currentMode === "long") currentTime = longBreakTime;

//     updateDisplay();
// });

// /* MODES */
// modeBtn.forEach((btn) => {
//     btn.addEventListener("click", () => {

//         switchMode(btn.dataset.mode);

//         modeBtn.forEach(b => b.classList.remove("active"));
//         btn.classList.add("active");

//         clearInterval(timerInterval);
//         timerInterval = null;

//         currentMode = btn.dataset.mode;

//         if (currentMode === "pomodoro") {
//             currentTime = pomodoroTime;
//             modeEl.textContent = "Focus";
//         }
//         else if (currentMode === "short") {
//             currentTime = shortBreakTime;
//             modeEl.textContent = "Short Break";
//         }
//         else if (currentMode === "long") {
//             currentTime = longBreakTime;
//             modeEl.textContent = "Long Break";
//         }

//         updateDisplay();
//     });
// });

// function switchMode(nextMode) {
//     clearInterval(timerInterval);
//     timerInterval = null;

//     currentMode = nextMode;

//     if (nextMode === "pomodoro") {
//         currentTime = pomodoroTime;
//         modeEl.textContent = "Focus";
//     }
//     else if (nextMode === "short") {
//         currentTime = shortBreakTime;
//         modeEl.textContent = "Short Break";
//     }
//     else if (nextMode === "long") {
//         currentTime = longBreakTime;
//         modeEl.textContent = "Long Break";
//     }

//     modeBtn.forEach(b => b.classList.remove("active"));
//     document
//         .querySelector(`.mode-btn[data-mode="${nextMode}"]`)
//         .classList.add("active");

//     updateDisplay();
// }


