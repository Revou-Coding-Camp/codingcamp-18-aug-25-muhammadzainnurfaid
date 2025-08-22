document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filter = document.getElementById("filter");

  // Add To-Do
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (todoInput.value === "" || dateInput.value === "") {
      alert("Please fill in both task and date!");
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `${todoInput.value} - ${dateInput.value} <button class="delete">X</button>`;
    todoList.appendChild(li);

    // Clear input
    todoInput.value = "";
    dateInput.value = "";
  });

  // Delete To-Do
  todoList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete")) {
      e.target.parentElement.remove();
    }
  });

  // Filter To-Do
  filter.addEventListener("keyup", function (e) {
    const text = e.target.value.toLowerCase();
    document.querySelectorAll("#todo-list li").forEach(function (item) {
      const task = item.textContent.toLowerCase();
      if (task.includes(text)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});
