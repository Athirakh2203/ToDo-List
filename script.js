function addtask(){
    let todo=document.getElementById('tododata').value
    console.log(todo)
    li=document.createElement('li')
   li.innerHTML = `
      <div class="flex item-center justify-around mt-4">
        <img src="" width="20px">
        <span class="task-text">${todo}</span>
        <i onclick="edittask(this)" class="fa-solid fa-pen"></i>
        <i onclick="this.closest('li').remove()" class="fa-solid fa-trash"></i>
      </div>
    `;

    document.getElementById('todolist').appendChild(li);
    
}
// function edittask(emt){
//  console.log(emt);
//  console.log(emt.parentNode);
//  li=emt.parentNode
//  let oldtxt=li.textContent
//  console.log(oldtxt)


//  let newtxt=prompt('Enter Task',oldtxt)
//  console.log(newtxt);
//  if(newtxt){
//     console.log(li.childNodes[2]);
//     li.childNodes[2].textContent=newtxt
//  }
// else{
//     li.childNodes[2].textContent = oldtxt;
// }
// }
function edittask(emt) {
  const tasktext = emt.parentNode;
  const taskSpan = tasktext.querySelector('.task-text');

  const oldtxt = taskSpan.textContent;
  const newtxt = prompt('Enter Task', oldtxt);

  if (newtxt !== null && newtxt !== '') {
    taskSpan.textContent = newtxt;
  } else {
    taskSpan.textContent = oldtxt;
  }
}