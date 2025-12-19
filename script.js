const taskInput = document.querySelector('.add-task input');
const addTaskBtn = document.querySelector('#addTaskBtn');
const taskList = document.querySelector('#taskList');
const emptyMessage = document.querySelector('.empty-message');
const filters = document.querySelectorAll('.filter');

function openFeatures() {
    const allElem = document.querySelectorAll('.elem');
    const allfullElem = document.querySelectorAll('.fullElem');
    const allBackBtn = document.querySelectorAll('.fullElem .back');

    allElem.forEach((elem) => {
        elem.addEventListener("click", () => {

            allfullElem[elem.id].style.display = "block";
        })
    })

    allBackBtn.forEach((back) => {
        back.addEventListener("click", () => {
            allfullElem[back.id].style.display = "none";
        })
    })
}
openFeatures();

addTaskBtn.addEventListener("click", () => {
    const value = taskInput.value;

    if (value.trim() === "") {
        console.log("please enter somthing");
        return;
    }
    console.log(value);
    taskInput.value = "";


    let div = document.createElement('li');
    div.classList.add('task');

    div.innerHTML = `
                    <span class="task-text">${value}</span>
                    <div class="task-actions">
                        <button class="complete">✔</button>
                        <button class="delete">✖</button>
                    </div>
                `

    taskList.appendChild(div);
    updateEmptyMessage();

    const deleteBtn = div.querySelector('.delete');
    deleteBtn.addEventListener("click", () => {
        div.remove();
        updateEmptyMessage()

    })

    const completeBtn = div.querySelector('.complete');

    completeBtn.addEventListener("click", () => {
        div.classList.toggle("completed");
    });
});

function updateEmptyMessage() {
    if (taskList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}
updateEmptyMessage()

filters.forEach((btn) => {
    btn.addEventListener("click", () => {

        filters.forEach(f => f.classList.remove('active'));
        btn.classList.add('active');

        let type = btn.dataset.filter;
        // console.log(type);

        const tasks = document.querySelectorAll('.task')

        tasks.forEach((task) => {
            if (type === 'all') {
                task.style.display = 'flex';
            }
            else if (type === 'completed') {
                if (task.classList.contains('completed')) {
                    task.style.display = 'flex';
                }
                else {
                    task.style.display = 'none';
                }
            }
            else if (type === 'pending') {
                if (!task.classList.contains('completed')) {
                    task.style.display = 'flex';
                }
                else {
                    task.style.display = 'none';
                }
            }
        })
    })
})
