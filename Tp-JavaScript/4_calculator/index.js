//calculate programm

const display = document.querySelector('.display');

function appendToDisplay(input){
    display.value += input;
}
function clearDisplay(){
    display.value="";
}
function Calculate(){
    display.value = eval(display.value).toFixed(2);
}