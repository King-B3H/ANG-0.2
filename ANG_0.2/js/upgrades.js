//Code for the upgrades of the game

/*Buyable
var upgrades = {
    name:[
    "Growing Residents",
    "Expanding Horizons"
    ],
    bought:[0,0,0,0,0],
    cost:[
    10,
    100,
    ],
    
    purchase: function(index){
      if (humans >= this.cost[index]){
        humans -= this.cost[index]
        this.bought[index]++;
        this.cost[index] = Math.ceil(this.cost[index] * 1.13)
      }
    }
  }*/
//Regular upgrade
var upgrades = {
  bought:[0,false,false,false,false,false,false,false, false],
  
  effect:[
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
  ],
  /*cooldown:[ //In Milliseconds
    1000, //Upgrade 2's Cooldown
  ],*/

  //purchase function
  purchase: function(index, buildingID, isHuman = false){
  if(buildingID != 0){
    if (game.buildings[buildingID] >= mainUpgs.cost[index] && !hasUpgrade("main", index)){
      removeCurrency(buildingID, mainUpgs.cost[index])
      createMessage("Upgrade Bought.", "green")
      upgrades.bought[index] = true
      return
    }
    if(game.buildings[buildingID] < mainUpgs.cost[index] && !hasUpgrade("main", index)){
      createMessage("Not enough currency.", "red")
      return
    }
    if(upgrades.bought[index] == true){ 
      createMessage("Already Bought.", "gray")
    }
  }else{
    if (game.main.human >= mainUpgs.cost[index] && !hasUpgrade("main", index)){
      game.main.human -= mainUpgs.cost[index]
      createMessage("Upgrade Bought.", "green")
      upgrades.bought[index] = true
      return
    }
    if(game.main.human < mainUpgs.cost[index] && !hasUpgrade("main", index)){
      createMessage("Not enough currency.", "red")
      return
    }
    if(upgrades.bought[index] == 1){
      createMessage("Already Bought.", "gray")
      
    }
  }
},
  //function to update effects, checks if owned or not then can insert equation
  updateEffects: function(){
    if(hasUpgrade("main", 1)){
      upgrades.effect[1] = 2
    }
    if(hasUpgrade("main", 2)){
      document.getElementById("civilizationTabButton").hidden = false
      upgrades.effect[2] = 3
    }
    if(hasUpgrade("main", 3)){
      hasMilestone("c", 3) ? upgrades.effect[3] = Math.round(1 + Math.log2(game.main.total_human**0.9)):  upgrades.effect[3] = Math.round(1 + Math.log((game.main.human+1)**0.8))
    }
    if(hasUpgrade("main", 4)){
      upgrades.effect[4] = Math.round(1 + Math.round(Math.log((game.main.human+1)/(Math.max(1, Math.log2(game.main.human**2)))))**1.3)
    }
    if(hasUpgrade("main", 5)){
      upgrades.effect[5] = Math.max(1, Math.round((Math.log2(game.main.human)**1.15)))
    }
    if(hasUpgrade("main", 6)){
      upgrades.effect[6] = 5
    }
    if(hasUpgrade("main", 7)){
      upgrades.effect[7] = 100
    }
  },
  
}
const mainUpgs = {
name:[
  0,
"Simple Multi 1",
"Growing Residents",
"Expanding Horizons",
"Overflow",
"Unity",
"Simple Multi 2",
"Civilized"
],
description:[
  0,
  "What a nice bonus",
  "Summoned with magic",
  "Here's some inflation!",
  "To combat inflation",
  "To help expansion!",
  "Another simple multi!",
  "So civilized."

],
effectDescription:[
  0,
  "Multiply Hooman gain by 2",
  "Multiple Hoomans by 3 and unlock civilization",
  "Hoomans multiply Hoomans",
  "Hoomans now expand population capacity.",
  "Hoomans boost civilization power gain again!",
  "Multiplies Base Heat by 5",
  "Multiplies Civilization Power by 100",
],
cost:[
  0,
  50,
  150,
  100,
  100,
  1,
  1000,
  1e18
],
currCost: [0, 0, 0, 1, 2, 3, 3, 0],

}
/*function updateCooldown(){
  if(civilizationMilestones.unlocked[1] == 1){
    upgrades.cooldown[0] = 500
  }
}*/

//this is to remove a specific currency on purchase
function removeCurrency(currencyID, cost){
if(currencyID != 0){
  game.buildings[currencyID] -= cost
}else{
  game.main.human -= cost
}
}

//To check if an upgrade should be visible. if it is visible and purchased, then it will become green
function upgradeVisible(index, alwaysShow){
if(index == 1){ //Could add an array of upgrades to be always shown.
    document.getElementById("upgrade" + index).style.display = ""

if (hasUpgrade("main", index) && settings.enabled[1] == 0){
    document.getElementById("upgrade" + index).style.display = "block"
    document.getElementById("upgrade" + index).hidden = "false"
    document.getElementById("upgrade" + index).style.backgroundColor = "green"
}
if (hasUpgrade("main", index) && settings.enabled[1] == 1){
  document.getElementById("upgrade" + index).hidden = "true"
  document.getElementById("upgrade" + index).style.display = "none"
}
}else{
  if(hasUpgrade("main", Math.max(0, index-1)) && !hasUpgrade("main", index) ){
      document.getElementById("upgrade" + index).style.display = ""
  }
  if(!hasUpgrade("main", Math.max(0, index-1))){
    document.getElementById("upgrade" + index).style.display = "none"
  } 

  if (hasUpgrade("main", index) && settings.enabled[1] == 0){
      document.getElementById("upgrade" + index).style.display = "block"
      document.getElementById("upgrade" + index).hidden = "false"
      document.getElementById("upgrade" + index).style.backgroundColor = "rgb(70, 182, 18)"
  }
  if (hasUpgrade("main", index) && settings.enabled[1] == 1){
    document.getElementById("upgrade" + index).hidden = "true"
    document.getElementById("upgrade" + index).style.display = "none"
  }
}

  
}

//Checks if Hooman Generation is bought, if so then it generates hoomans. It makes sure to not overflow the population capacity


setInterval(function(){
upgrades.updateEffects()
}, 100)
