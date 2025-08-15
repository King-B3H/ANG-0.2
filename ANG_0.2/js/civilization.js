//Used to control civilization, its milestones, etc.
let resourceTimeout = false;
/*class Craft{
  constructor(material){
    this.material = material
  }
  get value(){
    let x = 5
    if(game.main.human >= 1000){
      x+= 500
    }
    if(hasMilestone("c", 1)){
      x += 500
    }
    return x
  }
}
let poop = new Craft("Wood")
alert(poop.value)
alert(poop.material)*/
class aBuilding{
  acquired = false;
  constructor(name, requirement){
    this.name = name
    this.requirement = requirement
  }
  buy(){
    if((craftings.wood >= this.requirement[1] && craftings.stone >= this.requirement[2] && craftings.iron >= this.requirement[3]) && this.acquired == false){
      craftings.wood -= this.requirement[1];
      craftings.stone -= this.requirement[2];
      craftings.iron -= this.requirement[3]
      this.acquired = true

    }
  }
  has(){
    return this.acquired
  }
  can(){
    if(craftings.wood >= this.requirement[1] && craftings.stone >= this.requirement[2] && craftings.iron >= this.requirement[3]){
      return true
    }else{
      return false
    }
  }
}

var breadUpgrades = {

  names: [
    0,
    "Nutrient Rich",
    "Heated",
    "Bigger Stoves",
    "Efficienct Baking",
    "Civilized Bread",
    "Enchanced Craftsmanship"
  ],
  descriptions: [
    0,
    "Double Hooman Gain",
    "Increase base heat by 1",
    "Double Flame Capacity",
    "Increase exponent of flame to bread conversion",
    "Double civilization power generation",
    "Civilization Crafts are faster"
  ],
  price: [
    0,
    15,
    35,
    75,
    50,
    200,
    600123848182384,

  ],
  formula: [
    0,
    3,
    5,
    4,
    7,
    5,
    10
  ],
  limit: [
    0,
    10,
    25,
    15,
    5,
    10,
    7,
  ],
}

bakery = new aBuilding("Bakery", [0, 50, 50, 0])
var craftings = {
  craftPower: 100,
  craftTime: [0, 10,], //In seconds
  wood: 1234,
  stone: 1234,
  iron: 1234,

  
}
function startCraft(craft, bar){
  let elem = document.getElementById(bar)
}
function collectResource(ID){
  const crafts = {
    1: craftings.wood,
    2: craftings.stone,
    3: craftings.iron,
  }
  
  if(resourceTimeout == false){
    resourceTimeout = true
    let timer = (Math.round((crafts[ID]**0.8)/craftings.craftPower))
  
      resourceTimeout = setTimeout(gainResource, Math.max(1000*timer, 1000), ID);
    document.getElementById(`craft${ID}Timer`).innerHTML = `${timer.toFixed(2)}s Cooldown`

  }
}
const aBuildingNames = [
  0,
  "The Bakery",

]
const aBuildingDescs = [
  0,
  "Start baking some bread!",

]
const resourceNames = [
  0,
  "Wood",
  "Stone",
  "Iron"
]
const milestoneDescs = [
  0,"Unlock towns, Civilization Power adds to its base gain, and every civilization milestone provides a 3x compounding multi to Hooman gain.", "Unlocks Cities and Civilization Crafts, Milestone 1's effect is raised to the 1.65. Each Milestone past this increases the base gain for Population Capacity from Houses by +4.","Expanding Horizons is now based off total hoomans and its softcap is pushed back and formula buffed, civilization power gain is multiplied by 5, and unlock new upgrades.", "Boost bread yield by 3x per milestone starting now, unlock the next two crafts, unlock countries, unlock new upgrades and bread upgrades."
]
const milestoneReq = [
  0, 300, 5000, 1e8, 1e12
]
function gainResource(resourceID){
  let gain = 10
  switch (resourceID){
    case 1:
      craftings.wood += gain
      break
    case 2:
      craftings.stone += gain
      break
    case 3:
      craftings.iron += gain
      break
  }
  document.getElementById(`craft${resourceID}Timer`).innerHTML = `Crafting Ready`
  clearTimeout(resourceTimeout)
  resourceTimeout = false
}


function displayResources(){
  let names = [
    0,
    craftings.wood,
    craftings.stone,
    craftings.iron,
  ]
  for(i=1;i<names.length;i++){
    document.getElementById(`resource${i}`).innerHTML = format(names[i])
  }
}

function constructABuilding(ID){
  const names = [
    0,
    bakery,
    packaging,
    school,
    lab,
  ]
  if(!names[ID].has()){
    if(names[ID].can()){
      names[ID].buy()
      return
    }else{
      createMessage("Not enough resources!", "red")
    }
  }else{
    createMessage("You already created this advanced building!", "green")
  }

}

function displayABuildReqs(){
  const names = [
    0,
    bakery,
  ]
  let returnReq = ``

  for(i=1;i<aBuildingNames.length;i++){
    for(j=1;j<resourceNames.length;j++){ //Try to 
      if(names[i].requirement[j] > 0){
        returnReq += `${format(names[i].requirement[j])} ${resourceNames[j]} `
      }
    }
    if(!names[i].has()) document.getElementById("aBuildReq" + i).innerHTML = `Requires: ${returnReq}`
    if(names[i].has()) document.getElementById("aBuildReq" + i).innerHTML = "Obtainaed"
    if(names[i].has()) document.getElementById("advancedBuilding" + i).style.backgroundColor = "green"

      returnReq = ``
  }
  return
}

function displayBread() {
  document.getElementById("bread").innerHTML = format(game.civilization.breadStats.bread);
  document.getElementById("flameGen").innerHTML = format(game.civilization.breadStats.flameGen);
  document.getElementById("heat").innerHTML = format(game.civilization.breadStats.heat);

  for(i=1; i < breadUpgrades.names.length; i++){
    document.getElementById("bb" + (i) +"Text").innerHTML = `<h3>${breadUpgrades.names[i]}    <br>${format(game.civilization.breadStats.purchased[i])} / ${format(breadUpgrades.limit[i])}<br><br>${breadUpgrades.descriptions[i]}</h3>`
  
    if(game.civilization.breadStats.purchased[i] == breadUpgrades.limit[i]){
      document.getElementById("bread" + (i) + "Cost").style.color = "rgb(119, 255, 95)"
      document.getElementById("bread" + (i) + "Cost").innerHTML = "Maxed"
    }else{
      document.getElementById("bread" + (i) + "Cost").innerHTML = `${format(breadUpgrades.price[i])} Bread <image src="Images/Icons/Bread.png" width="30px" height="auto"/>`
    }

  }


}

function frameTick() {
  let elem = document.getElementById("heatProgress");
  let height = Math.round((game.civilization.breadStats.flames /game.civilization.breadStats.flameCapacity) * 100);
  elem.style.height = height + "%";
  document.getElementById("heatProgText").innerHTML = `${(game.civilization.breadStats.flames)}/${format(game.civilization.breadStats.flameCapacity)}<br>Flame Capacity`
}
function heatTick(){
  game.civilization.breadStats.heat = (1 + (game.civilization.breadStats.purchased[2])) * upgrades.effect[6]
  game.civilization.breadStats.flameGen = Math.round(((game.civilization.breadStats.heat)*2)**1.05)
  game.civilization.breadStats.flameCapacity = 500*(2**(game.civilization.breadStats.purchased[3]))
  let gen = game.civilization.breadStats.flameGen
  if(game.civilization.breadStats.flames + gen > game.civilization.breadStats.flameCapacity){
    game.civilization.breadStats.flames = game.civilization.breadStats.flameCapacity
  }else{
    game.civilization.breadStats.flames +=  gen
  }
}
function heater(){ //Another dev tool
  game.civilization.breadStats.heat += 0.5

}
function createBread(){
  let x = game.civilization.breadStats.flames
  let gain = Math.round(Math.max(0, (x/10)**0.9+(0.05*(game.civilization.breadStats.purchased[4]))))*(Math.log10(Math.max(1,x))*10)
  if(game.civilization.stats.CPMUnlocked==4) gain  *= 3*(Math.max(1, game.civilization.stats.CPMUnlocked-3))
  game.civilization.breadStats.bread += Math.round(gain)
  game.civilization.breadStats.flames = 0
}
function breadBuy(breadUpgrade){
  if(game.civilization.breadStats.bread >= breadUpgrades.price[breadUpgrade] && game.civilization.breadStats.purchased[breadUpgrade] != breadUpgrades.limit[breadUpgrade]){
    game.civilization.breadStats.bread -= breadUpgrades.price[breadUpgrade]
    breadUpgrades.price[breadUpgrade] *= Math.round(breadUpgrades.formula[breadUpgrade])
    game.civilization.breadStats.purchased[breadUpgrade]++

  }
}
function updatePrices(){
  for(j=1;j<breadUpgrades.descriptions.length;j++){
    breadUpgrades.price[j] = breadUpgrades.price[j] * (breadUpgrades.formula[j]**game.civilization.breadStats.purchased[j])
  }
  
}
function updateCPMilestones() {
  for (i = 1; i < milestoneDescs.length; i++) {
    document.getElementById("cpMilestone" + i + "Req").innerHTML = format(milestoneReq[i]);
    
    if (settings.enabled[2] == 1 && hasMilestone("c", i)) {
      document.getElementById("cpMilestone" + i).hidden = "true";
      document.getElementById("cpMilestone" + i).style.display = "none"; 
    }

    if (settings.enabled[2] == 0) {
      if(hasMilestone("c", i)){
        document.getElementById("cpMilestone" + i).style.display = "block"; 
        document.getElementById("cpMilestone" + i).classList.add('unlocked')
        document.getElementById("cpMilestone" + (Math.min(i+1, game.civilization.milestones.effect.length-1))).style.display = "block"; 
        document.getElementById("cpMilestone" + (Math.min(i+1, game.civilization.milestones.effect.length-1))).hidden = "false";
      }else if(!hasMilestone("c", Math.max(2,i)) && !hasMilestone("c", i-1)){
        document.getElementById("cpMilestone" + Math.max(2,i)).hidden = "true";
      }
      document.getElementById("cpMilestone" + 1).style.display = "block";

      /*if (!hasMilestone("c", Math.max(2, i-1))) {
        document.getElementById("cpMilestone" + i).hidden = "true";
      }
      if (hasMilestone("c", Math.max(2, i-1))) {
        document.getElementById("cpMilestone" + i).hidden = "false";
      }*/
    }
  }
}

function updateMilestoneEffectCounter() {
  if(hasMilestone("c", 1)){
    document.getElementById("milestone" + 1 + "Effect").innerHTML = `Currently: +${format(game.civilization.milestones.effect[1])}`;
  }
}
setInterval(function(){
  heatTick()
},1000)
setInterval(function(){
}, 100)