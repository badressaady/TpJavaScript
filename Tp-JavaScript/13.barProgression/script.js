const progressBar=document.getElementById("progressionBar");
const btn = document.getElementById("startProgression");
let width=progressBar.style.width;
function progress(){
    if(width>=100){
        clearInterval(Timer);
        
    }else{
        width+=5;
        progressBar.style.width=width+"%";
    }
}
let Timer;
btn.addEventListener("click",()=>{
    width=0;
    progressBar.style.width=width+"%";
    clearInterval(Timer);
    Timer = setInterval(progress,100);
})
