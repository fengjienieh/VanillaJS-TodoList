let state = {
    todos: JSON.parse(localStorage.getItem("todos")) || [],
    hideDone: localStorage.getItem('filterDone') === 'true'
}

function render(){
    const filterCheckbox = document.getElementById('filterDone');
    filterCheckbox.checked = state.hideDone;

    const container = document.getElementById('displayArea');
    container.innerHTML = ""

    const hideDone = state.hideDone

    state.todos.forEach((item, i) => {
        if (hideDone && item.ifDone) return
        let creatDiv = document.createElement("div") 
        creatDiv.classList.add("outDiv");

        let pStyle = item.ifDone ? 'style="text-decoration: line-through"' : ''

        creatDiv.innerHTML = `
        <p ${pStyle} class="taskP">${item.task}</p>
        <button class="TaskBtn" onclick="doneFunc(${i})">Done</button>
        <button class="TaskBtn" onclick="deleteFunc(${i})">Delete</button>
        `
        container.appendChild(creatDiv);
    })
}

document.getElementById('filterDone').addEventListener('change', function(e){
    state.hideDone = e.target.checked
    saveTodos()
    render()
})


document.getElementById('sortBtn').addEventListener('click', function(){
    state.todos.sort((a, b) => {
        return a.ifDone - b.ifDone
    })
    saveTodos()
    render()
})


document.getElementById('newTaskBtn').addEventListener('click', pushTaskIn)
function pushTaskIn(){
    const input = document.getElementById("newTaskInput").value
    if (!input.trim()) return
    state.todos.push({task: input, ifDone: false})
    document.getElementById("newTaskInput").value = ""

    saveTodos()
    render()
}

document.getElementById('newTaskInput').addEventListener('keydown', function (event){
    if (event.key === "Enter") {
        pushTaskIn()
    }
})

function doneFunc(num){
    state.todos[num].ifDone = !state.todos[num].ifDone

    saveTodos()
    render()
}

function deleteFunc(num){
    state.todos.splice(num, 1)

    saveTodos()
    render()
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(state.todos))
    localStorage.setItem('filterDone', state.hideDone);
}

render()