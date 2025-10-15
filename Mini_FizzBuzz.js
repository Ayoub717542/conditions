const prompt = require("prompt-sync")();
let n = prompt("donner un nomber :")

if (n % 3 === 0){
    console.log("Fizz")
}else if (n % 5  === 0){
    console.log("Buzz")
}else if(n % 3 === 0 && n % 5 === 0){
    console.log("FizzBuzz")
}else {
    console.log("affiche le nombre lui-même")
}