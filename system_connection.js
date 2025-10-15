const prompt = require("prompt-sync")();

let user = prompt("donner username :")
let password = prompt("donner password :")
if ( user ==="admin"){
    if(password === "1234"){
         console.log("bienvenue Admin")
    }else{
         console.log("Mot de passe incorrect")
    }
   
}else (
    console.log("Utilisateur introuvable")
)

