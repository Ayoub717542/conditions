const prompt = require("prompt-sync")();
let password =prompt("donner un mot de passe :")
if (password.length < 6){
    console.log("le password est faible ")

}else if (password.length >= 6 && /\d/.test(password)){
     console.log("le password est moyenne ")
} else if (password.length >= 8 && /[!@#$%^&*(),.?":{}|<>]d/.test(password) ){
     console.log("le password est Fort")
}