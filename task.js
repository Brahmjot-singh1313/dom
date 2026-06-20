// Dom Task
let carateTask = document.querySelector("#create-task");
let cancilOverlay = document.querySelector(".ios-btn-text");
let overlay = document.querySelector(".ios-backdrop");
let form = document.querySelector(".ios-form");
let addTaskArea = document.querySelector(".show-task-area");
let formBtn = document.querySelector(".ios-btn-primary");
let taskTitle = document.querySelector(".task-title");

let taskArr = [];
let updateTaskIndexUpdation = null;

let task = () => {
  addTaskArea.innerHTML = "";

  taskArr.forEach((i, index) => {
    addTaskArea.innerHTML += `
        <div class="mac-window">
        <!-- Window Header / Titlebar -->
        <div class="window-titlebar">
          <div class="traffic-lights">
            <span class="dot dot-close"></span>
            <span class="dot dot-minimize"></span>
            <span class="dot dot-expand"></span>
          </div>
          <div class="window-title">Task Inspector</div>
          <div class="titlebar-spacer"></div>
        </div>

        <!-- Window Content Body -->
        <div class="window-body">
          <div class="task-meta">
            <span class="task-type">${i.catigory}</span>
          </div>

          <h2 class="task-title">${i.title}</h2>

          <p class="task-description">${i.nots}</p>

          <!-- Window Footer / Action Row -->
          <div class="window-footer">
            <div class="primary-actions">
              <button onClick="editTask('${i.title}')" class="btn btn-secondary">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                  ></path>
                  <path
                    d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                  ></path>
                </svg>
                Edit
              </button>
              <button onClick="taskCompleted('${i.title}')" class="btn btn-primary">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Complete
              </button>
            </div>

            <button onClick="deleteTask(${i.index})" class="btn-icon" aria-label="Delete Task">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="3 6 5 6 21 6"></polyline>
                <path
                  d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
        `;
  });
};

carateTask.addEventListener("click", () => {
  overlay.style.display = "flex";
});

cancilOverlay.addEventListener("click", () => {
  overlay.style.display = "none";
});

form.addEventListener("submit", (i) => {
  i.preventDefault();

  let title = i.target[0].value;
  let nots = i.target[1].value;
  let catigory = i.target[2].value;

  if (title.trim() === "" || nots.trim() === "" || catigory.trim() === "") {
    return;
  }

  let obj = {
    title,
    nots,
    catigory,
    completed: false,
  };

  if (updateTaskIndexUpdation != null) {
    taskArr[updateTaskIndexUpdation] = obj;
    updateTaskIndexUpdation = null;
  } else {
    taskArr.push(obj);
    console.log(taskArr);
  }

  formBtn.textContent = "Create Task";

  form.reset();

  task();

  overlay.style.display = "none";
});

const editTask = (titleName) => {
  overlay.style.display = "flex";

  let taskObj = taskArr.find((i) => i.title === titleName);

  form[0].value = taskObj.title;
  form[1].value = taskObj.nots;
  form[2].value = taskObj.catigory;

  updateTaskIndexUpdation = taskArr.findIndex((i) => i.title === titleName);

  formBtn.textContent = "Update Task";
};

const deleteTask = (index) => {
  taskArr.splice(index, 1);
  task();
};
