let input = document.querySelector(`#inputTask`)
let btn = document.querySelector(`#addbtn`)
let list = document.querySelector(`#taskList`)

let tarefas = JSON.parse(localStorage.getItem(`tarefas`))


function salvarLocalStorage() {
    localStorage.setItem(`tarefas`, JSON.stringify(tarefas))
}

function renderizar() {
   list.innerHTML = ``

   tarefas.array.forEach((tarefa, index) =>{
     const li = document.createElement(`span`)
     span.textContent = tarefa.texto
      
     if(tarefa.concluida) {
        span.classList.add(`completed`)
        
     }
   });
}
