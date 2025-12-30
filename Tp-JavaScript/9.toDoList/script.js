const input = document.getElementById("input");
const addBtn =document.getElementById("AddBtn");
let taskList = document.getElementById("taskList");
addBtn.addEventListener('click',addTask);

input.addEventListener('keydown',(e)=>{
    if(e.key=='Enter'){
        addTask();
    }
});
function addTask(){
    if(input.value==""){  
        alert("You mus write Something !");
    }else {
        let li=document.createElement('li');
        li.innerHTML=input.value;
        let span=document.createElement('span');
        span.innerHTML='<i class="fa-solid fa-trash"></i>';
        li.appendChild(span);
        taskList.appendChild(li);
    }
    input.value="";
    saveData(); 
}
function saveData(){
    localStorage.setItem("data",taskList.innerHTML);
}
taskList.addEventListener("click",(e)=>{
    if(e.target.tagName.toUpperCase() ==='LI'){
        e.target.classList.toggle("checked");
        saveData();
    }else if(e.target.tagName.toUpperCase()==='I'){
        e.target.closest("LI").remove();
        saveData();
    }
});
taskList.innerHTML=localStorage.getItem("data");