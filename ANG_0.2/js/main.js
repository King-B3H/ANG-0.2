//Code for the main functions of game including save, load, the buildings, variables, etc.
var game = {
  achievements:{},
  main:{
    populationCapacity: 20,
    human: 0,
    human_gen: 1,
    total_human: 0,
  },
  civilization: { //Variable to hold the civilization aspects of the game bar crafts and bread.
    stats:{
      cp: 0,
      cpGeneration: 1,
      widthCP: 10,
      CPMUnlocked: 0,
      cpBase: 1,
      hMulti: 1,

    },

    milestones:{
      unlocked: [0, false, false, false, false],
      effect: [0, 0, 1, 1, 1],
    },

    breadStats:{
      bread: 0,
      flameCapacity: 100,
      flames:0,
      gain:0,
      heat:1,
      flameGen:0,
      purchased: [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
      ],
    },
  },
  
    //Idea, object then list
  buildings:[
    0, //Placeholder
    0, //House
    0, //Town
    0, //City
    0, //State
    0, //Country
    0, //Continent
    0, // Planet
  ],
  totals:[
    0, //Placeholder
    0, //House
    0, //Town
    0, //City
    0, //State
    0, //Country
    0, //Continent
    0, // Planet
  ],
  bMultis:[
    0, //Placeholder
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    
  ],
  uMultis:{
    human_upgrade_multi
  },
  total_multi: 1,
  misc:{
    userName: "A Random Person",
    endgame: false,
    possibleReset: false,
    seconds: 0,
    minutes: 0,
    hours: 0,
    days: 0,
  },
  buildingRequirements:[
    0,
    20,
    20000,
    2500,
    1000,
    2500,
    6000,
    15000,
  ],
  versions:{
    lastPlayedVersion: 0.2,
    lastPlayedPlace: 1000,
    currentVersion: 0.2,
    currentPlace: 1000,
  },
}
const buildingNames = ["Hooman", "House", "Town", "City", "State", "Country", "Continent", "Planet"]

/**********************
*BUILDINGS AND MULTIS**
**********************/


function genHuman(){
  if(game.main.human < game.main.populationCapacity){
    if(game.main.human + game.main.human_gen > game.main.populationCapacity) {
      game.main.total_human += game.main.populationCapacity - game.main.human
      game.main.human = game.main.populationCapacity;
    }
    if(game.main.human + game.main.human_gen <= game.main.populationCapacity) {
      game.main.human += game.main.human_gen;
      game.main.total_human += game.main.human_gen;
    }
  }
}

function calculateGen() {
  game.main.human_gen = 1 * game.total_multi
  document.getElementById("humanGen").innerHTML = format(game.main.human_gen)
}

function giveHoomans() { //Dev tool
  var amount = Number(prompt("How many Hoomans?"));
  game.main.human += amount;
  game.main.total_human += amount;
}

function scalePopCap() { //Calculates the population capacity
  game.main.populationCapacity = 20 + ((game.buildings[1] * (5 + (4*Math.max(game.civilization.stats.CPMUnlocked-1,0)))) + (game.buildings[2] * 4) + (game.buildings[3] * 3) + (game.buildings[4] * 2 ) + (game.buildings[5] * 1) + (game.buildings[6] * 1) + (game.buildings[7] * 1)) * upgrades.effect[4]

} 

function showBuilding() { //Shows certain buildings if a certain civilization milestone is obtained.
  var unlockMilestones = [1, 2, 3, 10, 10, 10];
  var unlockOrder = [
    "town_generate",
    "city_generate",
    "state_generate",
    "country_generate",
    "continent_generate",
    "planet_generate",
  ];
  var multiUnlockOrder = [
    "town_multi",
    "city_multi",
    "state_multi",
    "country_multi",
    "continent_multi",
    "planet_multi",
  ];

  for (i = 0; i < unlockMilestones.length; i++) {
    if (hasMilestone("c", i+1)) {
      document.getElementById(multiUnlockOrder[i]).style.display = "";
      document.getElementById(unlockOrder[i]).style.display = "";
    }else{
      document.getElementById(multiUnlockOrder[i]).style.display = "none";
      document.getElementById(unlockOrder[i]).style.display = "none";
    }
  }

  if(hasMilestone("c", 1)){
    document.getElementById("civilization_multi").style.display = ""
    document.getElementById("human_civilization_multi").innerHTML = game.civilization.stats.hMulti
  }else{
    document.getElementById("civilization_multi").style.display = "none"
  }
}


function condense(id) {
  let multi = 1
  let gain;
  if(id>1 && game.buildings[id-1] >= game.buildingRequirements[id]){
    if(game.totals[id] > 0){
      gain = Math.floor((game.buildings[id-1] / game.buildingRequirements[id]) * multi)
    }else{
      gain = 1
      createMessage("Cannot exceed more than 1 on first condensation. 1% has been refunded", "red")
      game.buildings[id-1] = Math.round(game.buildings[id-1]*0.01)
    }
    game.buildings[id] += gain
    game.totals[id] += gain
    game.main.human = 0
    game.buildings[id-1] = 0
    return gain
  }else if(id==1 && game.main.human >= game.buildingRequirements[1]){
    gain = Math.floor((game.main.human / game.buildingRequirements[id]) * multi)
    game.buildings[1] += gain
    game.totals[1] += gain
    game.main.human = 0
    return gain
  }
  
}

function multiUpdate() {
  let exponents = [
    0,
    0.35,
    0.3135,
    0.2925,
    0.2625,
    0.2225,
    0.1825,
    0.1325
  ]
  let hardcaps = [
    0,
    5e5,
    1e5,
    5e4,
    1e4,
    5e3,
    1e3,
    5e2,
  ]
  let bases = [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
  ]
  for(i=1;i<game.bMultis.length;i++){
    if(game.buildings[i] > 0){
      let multi = bases[i] + Math.round(game.buildings[i]**exponents[i])
      let hardcap = hardcaps[i]
      if(game.bMultis[i] < hardcap) game.bMultis[i] = multi;
      if(game.bMultis[i] >= hardcap) game.bMultis[i] = hardcap;
    }else{
      game.bMultis[i] = 1
    }
  }
}

function calculateTotalMulti() {
  game.total_multi = 1 * game.bMultis[1] * game.bMultis[2] * game.bMultis[3] * game.bMultis[4] * game.bMultis[5] * game.bMultis[6] * game.bMultis[7]
  calculateUpgradeMulti();
  calculateCivmulti();
  game.total_multi *=game.uMultis.human_upgrade_multi
  game.total_multi *=game.civilization.stats.hMulti
  calculateGen();

}
function calculateUpgradeMulti() {
  game.uMultis.human_upgrade_multi = upgrades.effect[1] * 1 * upgrades.effect[2] * upgrades.effect[3];
}
function calculateCivmulti(){
  game.civilization.stats.hMulti = 1 * (3 ** game.civilization.stats.CPMUnlocked) *( 2**game.civilization.breadStats.purchased[1])

}

/************************
*Civilization Functions**
************************/
function updateEffect() {
  if(hasMilestone("c", 1)) {
    game.civilization.milestones.effect[1] = Math.round((1 + Math.log((game.civilization.stats.cp/100) + 1)) ** game.civilization.milestones.effect[2]);
  }
  if(hasMilestone("c", 2)){
    game.civilization.milestones.effect[2] = 1.65;
  }
  if (hasMilestone("c", 3)) {
    game.civilization.milestones.effect[3] = 5;
  }
}
function addCP() {//Calculates and generates CP
  if(hasUpgrade("main", 2)){
    if(game.civilization.stats.CPMUnlocked < milestoneReq.length-1){
      game.civilization.stats.cp += Math.round(game.civilization.stats.cpGeneration);
      return
    }
    else{
      return
    }
  }
}
function checkMilestones() {
  for(i=1;i<game.civilization.milestones.effect.length;i++){
    if (game.civilization.stats.cp >= milestoneReq[i]) {
      if(game.civilization.stats.CPMUnlocked < i){
        game.civilization.stats.CPMUnlocked = i
      }
      game.civilization.milestones.unlocked[i] = true 

      if(game.civilization.milestones.unlocked[milestoneReq.length-1] == true){
        document.getElementById("cGenStopped").innerHTML = "Max Civilization Milestone, Further Generation stopped"
      }
    }
  }
  return
}

function calculateCPBase () {  
  let len = Math.floor(Math.log10(game.main.total_human))
  let base = 1+Math.max(len-2,0) + game.civilization.milestones.effect[1]
  let value = Math.floor(base) * game.civilization.milestones.effect[3] * upgrades.effect[7] * Math.max(1, 2*game.civilization.breadStats.purchased[5])
  game.civilization.stats.cpBase = value
  game.civilization.stats.cpGeneration = game.civilization.stats.cpBase * upgrades.effect[4];

  }
function calculateCPWidth () {
    return (game.civilization.stats.widthCP = Math.round((game.civilization.stats.cp /game.civilization.milestones.requirement[game.civilization.stats.CPMUnlocked+1]) * 100)); //Calculates width based on cp
  }
function displayCP() {
    document.getElementById("cp").innerHTML = `${format(game.civilization.stats.cp)} Civilization Power`;
    document.getElementById("cpMilestone").innerHTML = format(game.civilization.stats.CPMUnlocked);
    document.getElementById("cpGeneration").innerHTML = `You are generating ${format(game.civilization.stats.cpGeneration)} civilization power every second.`;
  }


/*******************
*GENERAL FUNCTIONS**
*******************/
function hasUpgrade(type, id){
  return upgrades.bought[id]
}
function hasMilestone(type, id){
  return game.civilization.milestones.unlocked[id]
}


/*********************
*UI + DESIGN ASPECTS**
*********************/

function showSubtabButtons(){
  if(bakery.has()){
    document.getElementById("breadSubtabButton").hidden = false;
  }else{
    document.getElementById("breadSubtabButton").hidden = true;
  }
  if(!hasMilestone("c", 2)){
    document.getElementById("civilizationCraftsSubtabButton").hidden = true;
  }else{
    document.getElementById("civilizationCraftsSubtabButton").hidden = false;
  }
}


function getUserName() {
  let userName = prompt("What will be your username?")


  if (userName.length > 20) {
    while (userName.length > 20){
      alert("Username too long.");
      userName = ""
      userName = prompt("What will be your username? MAKE IT SHORTER THEN YOU PREVIOUSLY DID!!");
    }
    game.misc.userName = userName
    document.getElementById("userName").innerHTML = userName
  }else{

    if(userName.toUpperCase() == "LARRY"){
      window.open("Images/Goofy Images/Larry.jpeg")
    }
    game.misc.userName = userName
    document.getElementById("userName").innerHTML = userName
  }
}



function changeTab(newTab) {
  var tabNames = [
    "mainTab",
    "civilizationTab",
    "upgradesTab",
    "settingsTab",
    "infoTab",
    "achievementTab"
  ];

  for (i = 0; i < tabNames.length; i++) {
    if (tabNames[i] !== newTab) {
      document.getElementById("" + tabNames[i]).style.visibility = "hidden";
    }
    if (tabNames[i] == newTab) {
      document.getElementById("" + tabNames[i]).style.visibility = "visible";
    }
  }

}

function changeSubTab(newTab) {
  var subTabNames = [0, "breadSubtab", "cpMilestonesSubtab", "civilizationCraftsSubtab"];

  for (i = 1; i < subTabNames.length; i++) {
    if (subTabNames[i] !== newTab) {
      document.getElementById(subTabNames[i]).style.display = "none";
    }
    if (subTabNames[i] == newTab) {
      if(subTabNames[i] != "civilizationCraftsSubtab")document.getElementById(subTabNames[i]).style.display = "block";
      if(subTabNames[i] == "civilizationCraftsSubtab")document.getElementById(subTabNames[i]).style.display = "flex";
    }
  }
}

function resetGame() {
  if (confirm("Are you positive you wish to reset?")) {
    possibleReset = true
    let gameSave = {
      lastPlayedVersion: game.misc.currentVersion,
      lastPlayedPlace: game.misc.currentPlace,
    }
    localStorage.setItem("testGameSave1", JSON.stringify(gameSave))
    return location.reload();
  }
}

function forceReset() {
  possibleReset = true;
  var gameSave = {
    achievements:{},
  main:{
    populationCapacity: 20,
    human: 0,
    human_gen: 1,
    total_human: 0,
  },
  civilization: { //Variable to hold the civilization aspects of the game bar crafts and bread.
    stats:{
      cp: 0,
      cpGeneration: 1,
      widthCP: 10,
      CPMUnlocked: 0,
      cpBase: 1,
      hMulti: 1,

    },

    milestones:{
      unlocked: [0, false, false, false, false],
      effect: [0, 0, 1, 1, 1],
    },

    breadStats:{
      bread: 0,
      flameCapacity: 100,
      flames:0,
      gain:0,
      heat:1,
      flameGen:0,
      purchased: [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
      ],
    },
  },
  
    //Idea, object then list
  buildings:[
    0, //Placeholder
    0, //House
    0, //Town
    0, //City
    0, //State
    0, //Country
    0, //Continent
    0, // Planet
  ],
  totals:[
    0, //Placeholder
    0, //House
    0, //Town
    0, //City
    0, //State
    0, //Country
    0, //Continent
    0, // Planet
  ],
  bMultis:[
    0, //Placeholder
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    
  ],
  uMultis:{
    human_upgrade_multi
  },
  total_multi: 1,
  misc:{
    userName: "A Random Person",
    endgame: false,
    possibleReset: false,
    seconds: 0,
    minutes: 0,
    hours: 0,
    days: 0,
  },
  buildingRequirements:[
    0,
    20,
    20000,
    2500,
    1000,
    2500,
    6000,
    15000,
  ],
  versions:{
    lastPlayedVersion: 0.2,
    lastPlayedPlace: 1000,
    currentVersion: 0.2,
    currentPlace: 1000,
  },
  }
  localStorage.setItem("testGameSave1", JSON.stringify(gameSave));

  return location.reload();
}
function startGame(){
  document.getElementById("gameScreen").style.visibility = "visible"
  document.getElementById("loadScreen").style.visibility = "hidden"
}

setInterval(function () {
  genHuman();
  calculateCPBase();
  addCP();
  timeTick();
}, 1000); //Counts time
setInterval(function () {
  saveGame();
}, 45000);

setInterval(function() {
  gameTick();
}, 100)
function gameTick(){
  showBuilding();
  showSubtabButtons();
  calculateTotalMulti();

  displayUpgrades();

  //CIVILIZATION FUNCTIONS
  checkMilestones();
  displayCP();
  updateEffect();
  displayBread();
  updateMilestoneEffectCounter();
  updateCPMilestones();
  displayABuildReqs();
  scalePopCap();
  frameTick()
  displayResources();
  
  multiUpdate();


  document.getElementById("popCap").innerHTML = format(game.main.populationCapacity);
  document.getElementById("humanCounter").innerHTML = format(game.main.human);
  document.getElementById("totalMulti").innerHTML = format(game.total_multi);
  document.getElementById("human_upgrade_multi").innerHTML = format(game.uMultis.human_upgrade_multi);
}
function shrekClicked() {
  var photos = [
    "Images/favicon.ico",
    "Images/Goofy Images/Captcha_Panda.png",
    "Images/Goofy Images/chip.gif",
    "Images/Goofy Images/Cap_Schoology.png",
    "Images/Goofy Images/Yes.png",
  ];
  const minCeiled = 0;
  const maxFloored = Math.floor(photos.length);
  var i = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
  document.getElementById("shrek").style.backgroundImage = `url("${photos[i]}")`;
}

document.addEventListener('keydown', (event)=> {
  let tabListAlt = [0, 'mainTab', 'upgradesTab', 'settingsTab', 'infoTab', 'achievementTab']    
  let tabListMain = [0, 'mainTab', 'upgradesTab', 'civilizationTab', 'settingsTab', 'infoTab', 'achievementTab'] 
  let keyList = ["1", "2", "3", "4", "5", "6", "7"] 
  if(event.key in keyList){
    changeTab(tabListMain[event.key])

    if(hasUpgrade("main", 2)){
      changeTab(tabListMain[event.key])
    }else{
      changeTab(tabListAlt[event.key])
    }
  }

  if(event.key == "s"){
    saveGame()
  }
  if(event.key == "q"){
    giveHoomans()
  }
  if(event.key == "r"){
    resetGame()
  }
});
//Counts time
function timeTick() {
  game.misc.seconds += 1;

  if (game.misc.seconds >= 60) {
    game.misc.seconds -= 60;
    game.misc.minutes += 1;
  }
  if (game.misc.minutes >= 60) {
    game.misc.minutes -= 60;
    game.misc.hours += 1;
  }
  if (game.misc.hours >= 24) {
    game.misc.hours -= 24;
    game.misc.days += 1;
  }
}


setInterval(function () {
  for(i=1;i<game.buildings.length;i++){
    document.getElementById(`building${i}`).innerHTML = format(game.buildings[i])
    document.getElementById(`bRequirement${i}`).innerHTML = format(game.buildingRequirements[i])
    document.getElementById(`bMulti${i}`).innerHTML = format(game.bMultis[i])
  }
}, 100);

setInterval(function () {
}, 100);

function displayTime() {
  document.getElementById("secondDisplay").innerHTML = game.misc.seconds > 0 ? `${game.misc.seconds} Seconds` : "";
  document.getElementById("minuteDisplay").innerHTML = game.misc.minutes > 0 ? `${game.misc.minutes} Minutes` : "";
  document.getElementById("hourDisplay").innerHTML = game.misc.hours > 0 ? `${game.misc.hours} Hours` : "";
  document.getElementById("dayDisplay").innerHTML = game.misc.days > 0 ? `${game.misc.days} Days` : "";
}

setInterval(function () {
  displayTime();
}, 100);
setInterval(function () {
  updateUpgradeTexts();
}, 100);
//Upgrade Stuff

function displayUpgrades() {
  upgradeVisible(1, true);
  upgradeVisible(2, false);
  upgradeVisible(3, false);
  upgradeVisible(4, false);
  upgradeVisible(5, false);
  upgradeVisible(6, false);
  upgradeVisible(7, false);
}

function updateUpgradeTexts() {
  for(i=1;i<upgrades.bought.length;i++){
    if(upgrades.effect[i] == 1) document.getElementById(`upgrade${i}Text`).innerHTML = !hasUpgrade("main", i) ? `Costs: ${format(mainUpgs.cost[i])} ${buildingNames[mainUpgs.currCost[i]]}s ` : "Bought";
    if(upgrades.effect[i] != 1) document.getElementById(`upgrade${i}Text`).innerHTML = !hasUpgrade("main", i) ? `Costs: ${format(mainUpgs.cost[i])} ${buildingNames[mainUpgs.currCost[i]]}s ` : `Currently: ${format(upgrades.effect[i])}`;

  }
  //document.getElementById("upgrade2Text").innerHTML = !hasUpgrade("main", 2) ? `Costs: ${format(upgrades.cost[2])} Hoomans` : "Bought";

}
window.addEventListener("load", (event) => {
  document.getElementById("gameScreen").hidden = true;
  document.getElementById("loadScreen").hidden = false;
  document.getElementById("loadScreen").style.zIndex = 2;
  setTimeout(titleScreen, 5000);
});

function titleScreen() {
  document.getElementById("gameScreen").hidden = false;

  x = document.getElementById("loadScreen");
  const fadeTimer = setTimeout(fadeLoad, 200);
}

function fadeLoad() {
  const load = 0;
  load += 0.1;
  if (load == 1) {
    clearTimeout(fadeTimer);
  }
}

function saveGame() {
 var gameSave = (JSON.stringify(game))
 var upgsSave = (JSON.stringify(upgrades.bought))
 var settingsSave = (JSON.stringify(settings.enabled))
  
  localStorage.setItem("testGameSave1", JSON.stringify(gameSave));
  localStorage.setItem("testUpgradeSave1", JSON.stringify(upgsSave));
  localStorage.setItem("testSettingsSave1", JSON.stringify(settingsSave));
  createMessage("Game Saved!", "green")
}

function loadGame() {
    var savedGame = JSON.parse(localStorage.getItem("testGameSave1"));
    var savedUpgs = JSON.parse(localStorage.getItem("testUpgradeSave1"))
    var savedSettings = JSON.parse(localStorage.getItem("testSettingsSave1"))
    game =JSON.parse((savedGame))
    upgrades.bought = JSON.parse(savedUpgs)
    settings.enabled = JSON.parse(savedSettings)
    settings.enabled[4] = 0
    createMessage("Game Loaded", )
    document.getElementById("userName").innerHTML = game.misc.userName
    
    /*
    let values = (Object.keys(game.civilization.stats)); //Iterating through the values of a certain object
    for(i=0;i<5;i++){
      game.civilization.stats[values[i]] = 1//Iterates through cilization stats and sets things to 0
    }*/

}