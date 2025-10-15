const prompt = require("prompt-sync")();

let N = parseInt(prompt("donner le number :"))
if (N % 2 === 0){
    console.log("le nomber : "+N+" est pair")
}else {
    console.log("le nomber : "+N+" est unpair")
}

