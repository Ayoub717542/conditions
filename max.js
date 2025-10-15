const prompt = require("prompt-sync")();

let a =prompt("donner le nomber 1 : ")
let b =prompt("donner le nomber 2 : ")
let max=0
    if (a > b){
         max = a;
    } else {
        max = b
    }

console.log("le max est : ", max)
