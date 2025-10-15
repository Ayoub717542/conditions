const prompt = require("prompt-sync")();

let note = prompt("donner la note :")

switch(true){
    case note >= 90:
        console.log("A")
        break
        case note >=80:
            console.log("B")
            break
            case note >=70:
                console.log("C")
            break
             case note >=60 :
                console.log("D")
            break
             case note < 60:
                console.log("F")
            break
            
}
