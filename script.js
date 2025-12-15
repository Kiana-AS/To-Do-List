const todoInput = document.querySelector(".todo-input");
const addButton = document.querySelector(".add");
const todoList = document.querySelector(".todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all"; // حالت پیش‌فرض فیلتر

//---------------- SAVE ----------------//
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

//---------------- RENDER ----------------//
function renderTodos() {
    todoList.innerHTML = "";

    // فیلتر کردن آرایه قبل از نمایش
    let filteredTodos = todos;
    if (currentFilter === "active") {
        filteredTodos = todos.filter(t => !t.done);
    } else if (currentFilter === "completed") {
        filteredTodos = todos.filter(t => t.done);
    }

    filteredTodos.forEach(task => {
        const li = document.createElement("li");
        li.classList.add("todo-item");
        li.dataset.id = task.id;

        if (task.done) li.classList.add("completed");

        // --- متن قابل ویرایش ---
        const span = document.createElement("span");
        span.textContent = task.text;

        span.addEventListener("dblclick", () => {
            const newText = prompt("Edit task:", task.text);
            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                renderTodos();
            }
        });

        // --- دکمه Done/Undo ---
        const switchBtn = document.createElement("button");
        switchBtn.textContent = task.done ? "Undo" : "Done";
        switchBtn.classList.add("switchbtn");

        // --- دکمه حذف ---
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.classList.add("delete");

        li.appendChild(span);
        li.appendChild(switchBtn);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });

    saveTodos();
}

//---------------- ADD TODO ----------------//
function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return alert("add something ...");

    todos.push({
        id: Date.now(),
        text,
        done: false
    });

    todoInput.value = "";
    todoInput.focus();

    renderTodos();
}

addButton.addEventListener("click", addTodo);
todoInput.addEventListener("keyup", e => {
    if (e.key === "Enter") addTodo();
});

//---------------- EVENT DELEGATION ----------------//
todoList.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    // delete
    if (e.target.classList.contains("delete")) {
        todos = todos.filter(t => t.id !== id);
        renderTodos();
    }

    // Done/Undo
    if (e.target.classList.contains("switchbtn")) {
        const task = todos.find(t => t.id === id);
        task.done = !task.done;
        renderTodos();
    }
});

//---------------- FILTER BUTTONS ----------------//
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentFilter = btn.dataset.filter; 
        renderTodos();
    });
});


renderTodos();
