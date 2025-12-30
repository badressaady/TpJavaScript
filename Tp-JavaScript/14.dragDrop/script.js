let lists = document.querySelectorAll(".list");
let rightBox=document.getElementById("right");
let leftBox=document.getElementById("left");

lists.forEach( (list)=>{
    list.addEventListener("dragstart",(e)=>{
        let selected = e.target;

        rightBox.addEventListener("dragover",(e)=>{
            e.preventDefault();
        })
        rightBox.addEventListener("drop",(e)=>{
            rightBox.appendChild(selected);
            selected=null;
        })

    })

})