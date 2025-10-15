const prompt = require("prompt-sync")();
let light = prompt("donner color light :")
if (light === "rouge"){
    console.log ("Arret")
}else if (light === "jaune"){
    console.log ("Préparez-vous")
}else if (light === "vert"){
    console.log("Allez")
}
