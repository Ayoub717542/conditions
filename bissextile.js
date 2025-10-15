const prompt= require("prompt-sync")()

let annee = prompt("donner un anneé : ");
if (annee % 4 === 0 && annee % 100 != 0 ||
    annee  % 400 === 0)
    {
        console.log("c'est anneé est bissextile")
    }else{
        console.log("c'est anneé pas bissextile")
    };