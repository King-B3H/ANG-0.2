//Achievements
var achievements = {
    names: [
        "Starting out",
        "Starting out2",
        "Starting out3",
    ],
    descriptions: [
        "Get a human!",
        "Get a human!",
        "True!",
    ],
    icons: [
     "Images/Goofy Images/Aditya.png" ,  
     "Images/Goofy Images/Aditya.png" ,  
     "Images/Goofy Images/Aditya.png" ,  
    ],
}
function createAchievements(id, name, ){
    tbl = document.getElementById("achievementList")
    const tr = document.getElementById("achListRow1")
    
    const td = tr.insertCell()
    const upgrade = document.createElement("button");
    upgrade.setAttribute('class', 'achievement')
    upgrade.setAttribute('id', `achievement${id}`)


    td.appendChild(upgrade);
    upgrade.style.backgroundImage = `url('Images/Achievements/Achievement${id}.png')`
    upgrade.style.backgroundSize = 'cover'
}
function renderTooltip(){

}

function createUpgrades(){
    let upgTable = document.getElementById("upgradesTable")
    for(j=1;j<3;j++){
        let row = `<tr>`
        for(i=1;i<mainUpgs.description.length;i++){
            row += `<td><button onclick="return upgrades.purchase(${i},${mainUpgs.currCost[i]})" id="upgrade${i}" class = "upgrade"><b>${mainUpgs.name[i]}:</b> <br>${mainUpgs.effectDescription[i]}</i></b><br>
                                <br><i style="font-size:12px;" id="">${mainUpgs.description[i]}</i><br><br><span id="upgrade${i}Text" style="font-weight:bold;"></span></button></td>`
        }
        row += `</tr>`
        upgTable.innerHTML = row
    }
    upgTable = document.getElementById("breadShop")
    for(j=1;j<3;j++){
        let row = `<tr>`
        for(i=1;i<game.civilization.breadStats.purchased.length;i++){
            row += `<td>
            <button class="breadBuyable" onclick="breadBuy(${i})">
            <span id="bb${i}Text"></span>
            <h4><span id="bread${i}Cost"></h4>
            </button>
            </td>`
            if(i==4){
                row+= `</tr>`
            }
        }
        row += `</tr>`
        upgTable.innerHTML = row
    }
        
}

function createMilestones(){
    let milestoneTable = document.getElementById("cMilestoneTable")
    for(j=1;j<3;j++){
        let row = `<tr>`
        for(i=1;i<milestoneDescs.length;i++){
            row += `<td><div id="cpMilestone${i}" class="cpMilestone">
                        <h2><span id="cpMilestone${i}Req"></span> Civilization Power</h2>
                
                        <p>${milestoneDescs[i]}</p>
                        <br>
                        <span id="milestone${i}Effect"></span>
                    </div></td>`
        }
        row += `</tr>`
        milestoneTable.innerHTML = row
    }
}

function createBuildings(){
    let table = document.getElementById("generationTable")
    let buildingDescs = [0, "Where they go is a mystery...", "Just a small town.", "A city on a hill.", "The conversion is real", "This is real.", "This is just absurd.", "You faced the grind!"]

        let row = ""
        for(i=1;i<game.buildingRequirements.length;i++){
            row += `<table class="building" id="${buildingNames[i].toLowerCase()}_generate" onclick="condense(${i})">
                            <td>
                                <image src="Images/Buildings/${buildingNames[i]}.png" style="width:px;height:100px;" id="${(buildingNames[i])}_image"></image>
                            </td>
                            <td>
                                <h4 style="font-size:16px;">${buildingNames[i]}</h4>
                                <p style="font-size:15px;"><span id="bRequirement${i}"> </span> ${buildingNames[i-1]} -><br> 1 ${buildingNames[i]}</p>
                                <i style="font-size:12px;">${buildingDescs[i]}</i>
                            </td>
                            <td>
                                <b style="font-size:13px;"><span id="building${i}"> </span><br> ${buildingNames[i]}s</b>
                            </td>
                        </table>`
        }
        table.innerHTML = row

}
function createResources(){
    
    let column = document.getElementById("resourceColumn")
    for(j=1;j<3;j++){ //Make the resources
        let row = `<h2>Resources</h2><tr>`
        for(i=1;i<resourceNames.length;i++){
            row +=     `<div class="resource" onclick="collectResource(${i})">
            <h4>${resourceNames[i]} <image src="Images/Icons/${resourceNames[i]}.png" style="width:px;height:20px;"></image> <br></h4>
            <b><span id="craft${i}Timer">Crafting Ready</span></b>
            <br>
            <b><span id="resource${i}">0</span> ${resourceNames[i]}</b>
        </div>
        <br>`        }
        row += `</tr>`
        column.innerHTML = row
    }
    row = ``
    let column2 = document.getElementById("aBuildingsColumn")
    for(j=1;j<3;j++){ //Make the advanced buildings
        let row = `<h2>Advanced Buildings</h2><tr>`
        for(i=1;i<aBuildingNames.length;i++){
            row += `<td><button id="advancedBuilding${i}" class="advancedBuilding" onclick="constructABuilding(${i})">
            <h3>${aBuildingNames[i]}</h3>
            <h4>${aBuildingDescs[i]}</h4>
            <h4><span id="aBuildReq${i}"></span></h4>
        </button></td>`
            if(i==2){
                row+= `</tr>`
            }
        }
        row += `</tr>`
        column2.innerHTML = row
    }

}
window.onload = function(){
    createAchievements(1, "hi")
    createAchievements(2, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(3, "hi")
    createAchievements(4, "hi")
    tbl = document.getElementById("achievementList")
    const tr = document.getElementById("achListRow2")
    
    const td = tr.insertCell()
    const upgrade = document.createElement("button");
    upgrade.setAttribute('class', 'achievement')
    upgrade.setAttribute('id', `achievement1`)


    td.appendChild(upgrade);
    upgrade.style.backgroundImage = `url('Images/Achievements/Achievement1.png')`
    upgrade.style.backgroundSize = 'cover'
    loadGame()
    
}
createUpgrades()
createMilestones()
createBuildings()
createResources()
setTimeout(updatePrices, 200)