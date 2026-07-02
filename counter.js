const display = document.querySelector("#display")
const btnInc = document.querySelector("#btnInc")
const btnDec = document.querySelector("#btnDec")


let count = 0;
btnInc.addEventListener('click', function() {

    count++;

    display.textContent = count;


})


btnDec.addEventListener('click', function() {
if (count > 0)
    count--;

    display.textContent = count;


})

const btnRes = document.querySelector("#reset")

btnRes.addEventListener('click', function() {

    count = 0;

    display.textContent = count;


})