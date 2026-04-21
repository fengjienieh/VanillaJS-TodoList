let todoListArray = JSON.parse(localStorage.getItem("todos")) || []

function render(){
    const container = document.getElementById('displayArea');
    container.innerHTML = "";
    
    for(let i = 0; i < todoListArray.length; i++){
        let creatDiv = document.createElement("div") 
        creatDiv.classList.add("outDiv");

        let pStyle = todoListArray[i].ifDone ? 'style="text-decoration: line-through"' : ''

        creatDiv.innerHTML = `
        <p ${pStyle} class="taskP">${todoListArray[i].task}</p>
        <button class="TaskBtn" onclick="doneFunc(${i})">Done</button>
        <button class="TaskBtn" onclick="deleteFunc(${i})">Delete</button>
        `
        container.appendChild(creatDiv);
    }   
}

document.getElementById('newTaskBtn').addEventListener('click', pushTaskIn)

function pushTaskIn(){
    const input = document.getElementById("newTaskInput").value
    if (!input.trim()) return
    todoListArray.push({task: input, ifDone: false})
    document.getElementById("newTaskInput").value = ""

    saveTodos()
    render()
}

function doneFunc(num){
    todoListArray[num].ifDone = !todoListArray[num].ifDone

    saveTodos()
    render()
}

function deleteFunc(num){
    todoListArray.splice(num, 1)

    saveTodos()
    render()
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todoListArray))
}

render()