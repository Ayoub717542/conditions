const prompt = require("prompt-sync")();
let age = prompt("donner le age :");
if (age >= 18){
    console.log("Éligibldeux eau vote")
}else{
    console.log("Non éligible")
}