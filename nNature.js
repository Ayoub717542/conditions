const prompt = require("prompt-sync")();
let N = prompt("donner le number :")
if (N < 0 ){
    console.log("le nomber est negatife.")
} else if( N > 0 ){
        console.log("le nomber est positive.")
} else{
    console.log("le nomber est Null.")
}