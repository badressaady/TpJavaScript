let toggleBtn = document.getElementById("toggleBtn");
let body=document.querySelector('body');
toggleBtn.addEventListener("click",()=>{
    toggleBtn.classList.toggle("bi-moon");
    if(toggleBtn.classList.contains("bi-moon")){
        body.style.backgroundColor="black";
        body.style.color="white";
        toggleBtn.style.color="white";
        body.style.transition="2s";
    }else{
         body.style.backgroundColor="white";
         body.style.color="black";
         toggleBtn.style.color="black";
         body.style.transition="2s";
    }
})