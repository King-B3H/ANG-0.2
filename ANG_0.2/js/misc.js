//Used for miscellanious variables, functions, etc.

var saveTimeout = 0
var helpTexts = [
    0,
    "This part is boring. Yada yada wait for hooman, get house, if you're playing this version you should know the gist. Grind for 150 hoomans",
    "Upgrades help u 2nd one unlocks civilization",
    "Sigma settings",
    "Civilization points, get milestones, it gets better at crafts and bread",
    "This is where I stop the testing. Bread, I wanted to gauge to see how ppl would handle the game. Thanks for feedback and I hope to get the game out to you soon",
    "Sigma",
    "Sigma",
    "Sigma",
    "Sigma",
    "Sigma",
]


function changeText(index){ //Change Text. index-1 is so you can just send
    
    if(document.getElementById("helpText").innerHTML == helpTexts[index] ){ //Checks if its a repeat and if so then displays a default text.
        document.getElementById("helpText").innerHTML = ":)" 
    }else{
        document.getElementById("helpText").innerHTML = helpTexts[index];  
    }
}

function createMessage(message, color){
   
    x = document.getElementById("gameMessageText")
    x.innerHTML = message
    x.style.backgroundColor = color
    x.style.animation = "msgSlideIn 0.8s" 
    x.style.opacity = 1
    if (saveTimeout == 0) {
        saveTimeout = 1
        setTimeout(fadeText, 2000);
      }
}
function fadeText(){
    x = document.getElementById("gameMessageText")
    x.style.animation = "messageAlert 0.6s"
    x.style.opacity = 0
    saveTimeout = 0

}