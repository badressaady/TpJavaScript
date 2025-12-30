let container = document.getElementById("container");
let bgColor = getComputedStyle(container).backgroundColor;
container.addEventListener('mouseover',()=>{
    let r=Math.floor(Math.random()*256);
    let g=Math.floor(Math.random()*256);
    let b=Math.floor(Math.random()*256);

    container.style.backgroundColor=`rgb(${r},${g},${b})`;
})
container.addEventListener('mouseout',()=>{
    container.style.backgroundColor=bgColor;
})