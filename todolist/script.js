let button=document.getElementById('add')
let todolist=document.getElementById('todo')
let input=document.getElementById('input')

let todoItem=[];

window.onload=()=>{
   todoItem= JSON.parse(localStorage.getItem('todoItem')) || []
   todoItem.forEach(todo =>addtodo(todo))
}



button.addEventListener('click',()=>{
    // console.log("button clicked")
    todoItem.push(input.value)
    //local storage  method
    localStorage.setItem('todoItem',JSON.stringify(todoItem))
//
    addtodo(input.value)
    input.value=""
})

function addtodo(list){
    let para=document.createElement("p")
    para.innerText=list
    todolist.appendChild(para)

    //remove the item from the list
    para.addEventListener('click',()=>{
        para.style.textDecoration='line-through'
        para.style.color="grey"
        remove(list)
    })

    //remove the item from the list
    para.addEventListener('dblclick',()=>{
        todolist.removeChild(para)
         remove(list)
    })
}

function remove(list){
    let index=todoItem.indexOf(list)
    if(index>-1){
        todoItem.splice(index,1)
    }

    // to replace the item in local storage
        localStorage.setItem('todoItem',JSON.stringify(todoItem))

}