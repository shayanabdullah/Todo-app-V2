const addTaskBtn = document.querySelector(".add-task");
const taskModal = document.querySelector(".task-modal");
const taskOverlay = document.querySelector(".task-overlay");
const inputMain = document.querySelector("#input");
const closeBtn = document.querySelector(".close");
const submitBtn = document.querySelector(".submit");
const taskWrapper = document.querySelector(".task-wrapper");
const taskLength = document.querySelector(".task-length");
const noTask = document.querySelector(".no-task");
const noTaskp = document.querySelector(".no-task-p");
const error = document.querySelector(".error");
const nameInput = document.querySelector(".name-input");
const nextBtn = document.querySelector(".next-btn");
const userName = document.querySelector(".user-name");
const taskScreen = document.querySelector(".task-screen");
const nameScreen = document.querySelector(".name-screen");
const menu = document.querySelector(".menu");
const logBox = document.querySelector(".log-box");

function modalOpen() {
  taskModal.classList.add("active");
}

function modalClose() {
  taskModal.classList.remove("active");
}

addTaskBtn.addEventListener("click", modalOpen);

taskOverlay.addEventListener("click", modalClose);

closeBtn.addEventListener("click", modalClose);

const savedName = localStorage.getItem("name");

if (savedName) {
  taskScreen.classList.add("active");
  userName.innerHTML = `Hello  ${savedName}`;
} else {
  nameScreen.style.display = "flex";
  taskScreen.style.display = "none";
  taskScreen.classList.remove("active");
}

nextBtn.addEventListener("click", function () {
  const value = nameInput.value.trim();

  if (!value) return;

  localStorage.setItem("name", value);
  userName.innerHTML = value;

  taskScreen.style.display = "block";
  taskScreen.classList.add("active");
});

menu.addEventListener("click", function () {
  logBox.classList.toggle("active");
});

logBox.addEventListener("click", function () {
  localStorage.removeItem("name");
  nameScreen.style.display = "flex";
  taskScreen.classList.remove("active");
  nameInput.value = "";
  logBox.classList.remove("active");

});

const tasksList = JSON.parse(localStorage.getItem("tasks")) || [];

display();

let uIndex;
let isEditing = false;

if (tasksList.length >= 1) {
  taskLength.innerHTML = `Today you have ${tasksList.length} task`;
} else {
  taskLength.innerHTML = `Your task list is empty for today.`;
}

submitBtn.addEventListener("click", function () {
  const value = inputMain.value.trim();
  if (!value) {
    error.innerHTML = "task can't be empty";
    error.style.display = "block";
    return;
  }else {
     error.style.display = "none";
  }

  if (isEditing) {
    tasksList[uIndex] = value;
    localStorage.setItem("tasks", JSON.stringify(tasksList));
    isEditing = false;
    submitBtn.innerHTML = "Update";
  } else {
    tasksList.push(value);
    localStorage.setItem("tasks", JSON.stringify(tasksList));
    submitBtn.innerHTML = "Submit";
  }

  inputMain.value = "";
  modalClose();
  display();
});

function display() {
  taskWrapper.innerHTML = "";

  if (tasksList.length === 0) {
    taskLength.innerHTML = `Your task list is empty for today.`;
    noTaskp.innerHTML = `Nothing on your list today`;
    taskWrapper.appendChild(noTask);
    return;
  }

  taskLength.innerHTML = `Today you have ${tasksList.length} task`;

  tasksList.map((task, index) => {
    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
      <div class="task-right">
        <input type="checkbox" id="task-${index}" />
        <label for="task-${index}">${task}</label>
      </div>
<div class="task-left">
              <button class="edit">
                <i>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="edit-icon lucide lucide-square-pen-icon lucide-square-pen"
                  >
                    <path
                      d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                    />
                    <path
                      d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
                    />
                  </svg>
                </i>
              </button>
              <button class="delete-btn">
                <i>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff0000"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-trash-icon lucide-trash"
                  >
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M3 6h18" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </i>
              </button>
            </div>
    `;
    taskWrapper.appendChild(div);
  });

  const deleteBtn = document.querySelectorAll(".delete-btn");
  const deleteArr = Array.from(deleteBtn);

  const editBtn = document.querySelectorAll(".edit");
  const editArr = Array.from(editBtn);

  deleteArr.map((dltBtn, index) => {
    dltBtn.addEventListener("click", function () {
      tasksList.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasksList));
      display();
    });
  });

  editArr.map((editBtn, index) => {
    editBtn.addEventListener("click", function () {
      modalOpen();
      inputMain.value = tasksList[index];
      uIndex = index;
      isEditing = true;
    });
  });
}
