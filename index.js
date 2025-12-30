//
const display =document.getElementById("display");

function appendToDisplay(input){
 display.value += input;
}
function ClearDisplay(input){
 display.value ="";
}
function Calculate(input){
    try{
    display.value=eval(display.value);
}
catch(error){
    display.value="error";
}
}





