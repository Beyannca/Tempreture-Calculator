const textBox = document.getElementById("textBox");
const toFahrenhiet = document.getElementById("toFahrenhiet");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;

function convert(){


    if(toFahrenhiet.Checked){
        temp = Number(textbox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(1) + "F";
    }
    else if(toCelsius.Checked){
        temp = Number(textbox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + "C";
    }
    else{
        result.textContent = "Select a unit";
    }
}