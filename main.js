// ======================
// ====== Elements ======
// ======================
    // Status
const containerStatus = document.querySelector(".status");
    // Status To Do
const countToDo = document.getElementById("countToDo");
const inputToDo = document.getElementById("inputToDo");
const btnToDo = document.getElementById("btnToDo");
const containerToDo = document.querySelector(".status .to-do .drag-drop");
    // Status Inprogress
const countInprogress = document.getElementById("countInprogress");    
const inputInprogress = document.getElementById("inputInprogress");
const btnInprogress = document.getElementById("btnInprogress");
const containerInprogress = document.querySelector(".status .in-progress .drag-drop");
    // Status Done
const countDone = document.getElementById("countDone");
const inputDone = document.getElementById("inputDone");
const btnDone = document.getElementById("btnDone");
const containerDone = document.querySelector(".status .done .drag-drop");

const inputCard = document.getElementById("inputCard");
const btnNewCard = document.getElementById("btnNewCard");
// ======================
// ======= States =======
// ======================
    // Initializ tasksKanban
let tasksKanban = JSON.parse(localStorage.getItem("tasksKanban")) ?? [];
if(localStorage.getItem("tasksKanban")) displayTasks(tasksKanban);

// ======================
// ======= Events =======
// ======================
    // Add New Task in ToDo
btnToDo.addEventListener("click",(e)=>{
    e.preventDefault();
    const title = inputToDo.value.trim();

    // Get Current Index
    let indexToDo = Number(localStorage.getItem("indexTodo")) ?? 0;

    if(title === "") return;

    addTask(title,"Todo",indexToDo);
    inputToDo.value = "";

    displayTasks(tasksKanban);

    indexToDo += 1;
    // Save index
    saveIndex(indexToDo,"indexTodo");
});
btnNewCard.addEventListener("click",(e)=>{
    e.preventDefault();
    const title = inputCard.value.trim();

    // Get Current Index
    let indexToDo = Number(localStorage.getItem("indexTodo")) ?? 0;

    if(title === "") return;

    addTask(title,"Todo",indexToDo);
    inputCard.value = "";

    displayTasks(tasksKanban);

    indexToDo += 1;
    // Save index
    saveIndex(indexToDo,"indexTodo");
});
    // Add New Task in Inprogress
btnInprogress.addEventListener("click",(e)=>{
    e.preventDefault();
    const title = inputInprogress.value.trim();

    // Get Current Index
    let indexInprogress = Number(localStorage.getItem("indexInprogress")) ?? 0;

    if(title === "") return;

    addTask(title,"Inprogress",indexInprogress);
    inputInprogress.value = "";

    displayTasks(tasksKanban);

    indexInprogress += 1;
    // Save index
    saveIndex(indexInprogress,"indexInprogress");
});
    // Add New Task in Done
btnDone.addEventListener("click",(e)=>{
    e.preventDefault();
    const title = inputDone.value.trim();

    // Get Current Index
    let indexDone = Number(localStorage.getItem("indexDone")) ?? 0;

    if(title === "") return;

    addTask(title, "Done",indexDone);
    inputDone.value = "";

    displayTasks(tasksKanban);

    indexDone += 1;
    // Save index
    saveIndex(indexDone,"indexDone");
});
    // Button Delete task
containerStatus.addEventListener("click",(e)=>{
    const action = e.target.closest(".delete");

    if(!action) return;

    const columnStatus = e.target.closest(".border-drag").dataset.status;
    const cardId = action.dataset.id;
    tasksKanban = tasksKanban.filter(task=> task.id !== cardId);

    // update Index in this Status is deleted the task 
    let index = 0;
    tasksKanban = tasksKanban.map(task =>{
        if(task.status === columnStatus) return{...task, index: index++};
        return task;
    });
    // Update indexes
    handelIndex(columnStatus, "");

    // Save Tasks
    saveTasks();

    // Display after delete
    displayTasks(tasksKanban);
});
    // Start Dragging
containerStatus.addEventListener("dragstart", (e) => {
    const dragElement = e.target.closest(".card");
    const column = e.target.closest(".border-drag");

    if (!dragElement) return;

    // Store dragged card ID
    e.dataTransfer.setData("cardId", dragElement.dataset.id);
    e.dataTransfer.setData("status", column.dataset.status);
});
    // Allow Dropping
containerStatus.addEventListener("dragover", (e) => {
    const column = e.target.closest(".border-drag");

    if (!column) return;

    // Allow drop operation
    e.preventDefault();

    // Highlight target column
    column.classList.add("drag-over");
});
    // Remove Highlight When Leaving Column
containerStatus.addEventListener("dragleave", (e) => {
    const column = e.target.closest(".border-drag");

    if (!column) return;

    // Ignore movement between children inside the same column
    if (column.contains(e.relatedTarget)) return;

    column.classList.remove("drag-over");
});
    // Drop Card
containerStatus.addEventListener("drop", (e) => {
    const column = e.target.closest(".border-drag");

    if (!column) return;

    e.preventDefault();

    // Get dragged card ID and original status
    const cardId = e.dataTransfer.getData("cardId");
    const forStatus = e.dataTransfer.getData("status");

    // Get destination status
    const newStatus = column.dataset.status;

    // Find dragged task
    const task = tasksKanban.find(task => task.id === cardId);

    if (!task) return;

    // Prevent unnecessary updates when dropping
    // inside the same column
    if (forStatus === newStatus) return;

    // Get destination index
    const newIndex = Number(
        localStorage.getItem(`index${newStatus}`) ?? 0
    );

    // Update task
    task.status = newStatus;
    task.index = newIndex;

    // Update indexes
    handelIndex(forStatus, newStatus);

    // Save updated data
    saveTasks();

    // Display updated cards
    displayTasks(tasksKanban);

    // Remove highlights
    document.querySelectorAll(".border-drag").forEach(column => {
        column.classList.remove("drag-over");
    });
});
    // Drag End
containerStatus.addEventListener("dragend",()=>{
    // Remove highlights
    document.querySelectorAll(".border-drag").forEach(column => {
        column.classList.remove("drag-over");
    });
});
// ======================
// ======= Render =======
// ======================
    // Increase and Decrease Index
function handelIndex(forStatus,toStatus){
    // Decrease Index forStatus
    if(forStatus === "Todo"){
        let indexToDo = Number(localStorage.getItem("indexTodo")) ?? 0;
        indexToDo -= 1;
        saveIndex(indexToDo,"indexTodo");
    } else if(forStatus === "Inprogress"){
        let indexInprogress = Number(localStorage.getItem("indexInprogress")) ?? 0;
        indexInprogress -= 1;
        saveIndex(indexInprogress,"indexInprogress")
    } else if(forStatus === "Done"){
        let indexDone = Number(localStorage.getItem("indexDone")) ?? 0;
        indexDone -= 1;
        saveIndex(indexDone,"indexDone")
    }

    // Increase Index toStatus
    if(toStatus === "Todo"){
        let indexToDo = Number(localStorage.getItem("indexTodo")) ?? 0;
        indexToDo += 1;
        saveIndex(indexToDo,"indexTodo")
    } else if(toStatus === "Inprogress"){
        let indexInprogress = Number(localStorage.getItem("indexInprogress")) ?? 0;
        indexInprogress += 1;
        saveIndex(indexInprogress,"indexInprogress")
    } else if(toStatus === "Done"){
        let indexDone = Number(localStorage.getItem("indexDone")) ?? 0;
        indexDone += 1;
        saveIndex(indexDone,"indexDone")
    }
}
    // Generate Random IDs
function generateId() {
    let id;

    do {
        id = Array.from(
            { length: 4 },
            () => Math.random().toString(36)[2]
        ).join("");
    } while (tasksKanban.some(task => task.id === id));

    return id;
};
    // Add New Task
function addTask(title,status,index){

    tasksKanban.push({
        id: generateId(), 
        index: index,
        title: title,
        status: status
    });
    // Save Task
    saveTasks();
};
    // Save Tasks
function saveTasks() {
    localStorage.setItem("tasksKanban", JSON.stringify(tasksKanban));
};
    // Save index
function saveIndex(index,nameIndex) {
    localStorage.setItem(`${nameIndex}`,index);
};
    // Return Task Card
function createTaskCard(task) {
    // Initializ Div
    const div = document.createElement("div");
    div.classList.add("card", "position-relative", "mb-2");
    div.draggable = true;
    div.dataset.id = task.id;
    // Initializ span
    const span = document.createElement("span");
    span.textContent = task.title;
    // Initializ Button
    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("delete", "position-absolute");
    button.dataset.id = task.id;
    button.innerHTML = `<i class="fa-solid fa-xmark"></i>`;

    div.append(span, button);

    return div;
};
    // Display all Tasks
function displayTasks(tasksKanban){
    // Initializ Number of Cards
    let toDoCounter = 0;
    let inprogressCounter = 0;
    let doneCounter = 0;

    // Reset All container Drag and Drop
    containerToDo.innerHTML = "";
    containerInprogress.innerHTML = "";
    containerDone.innerHTML = "";

    // Reset All Counters
    countToDo.textContent = toDoCounter;
    countInprogress.textContent = inprogressCounter;
    countDone.textContent = doneCounter;

    tasksKanban.sort((a,b)=> a.index - b.index);
    tasksKanban.forEach(task=>{
        if(task.status === "Todo"){
            toDoCounter += 1;
            countToDo.textContent = toDoCounter;

            containerToDo.append(createTaskCard(task));
        } else if(task.status === "Inprogress"){
            inprogressCounter += 1;
            countInprogress.textContent = inprogressCounter;

            containerInprogress.append(createTaskCard(task));
        } else if(task.status === "Done"){
            doneCounter += 1;
            countDone.textContent = doneCounter;

            containerDone.append(createTaskCard(task));
        };
    });
};
