const button = document.getElementById("b");
const label = document.getElementById("lb");
const min = 1;
const max = 6;
let randomnum;
b.onclick = function(){
    randomnum = Math.floor(Math.random()*max)+min;
    label.textContent = randomnum;

} 