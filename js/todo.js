const taskInput = document.querySelector('.add-task input');
const addTaskBtn = document.querySelector('#addTaskBtn');
const taskList = document.querySelector('#taskList');
const emptyMessage = document.querySelector('.empty-message');
const filters = document.querySelectorAll('.filter');

addTaskBtn.addEventListener("click", () => {
    const value = taskInput.value.trim();
    if (!value) return;

    taskInput.value = "";

    const div = document.createElement('li');
    div.classList.add('task');
    div.innerHTML = `
        <span class="task-text">${value}</span>
        <div class="task-actions">
            <button class="complete">✔</button>
            <button class="delete">✖</button>
        </div>
    `;

    taskList.appendChild(div);
    updateEmptyMessage();

    div.querySelector('.delete').addEventListener("click", () => {
        div.remove();
        updateEmptyMessage();
    });

    div.querySelector('.complete').addEventListener("click", () => {
        div.classList.toggle("completed");
    });
});

function updateEmptyMessage() {
    emptyMessage.style.display =
        taskList.children.length === 0 ? "block" : "none";
}

updateEmptyMessage();
