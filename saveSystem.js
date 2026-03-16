let currentSaveSlot = null

function newGame()
{

currentSaveSlot = 1

document.getElementById("menu").style.display="none"
document.getElementById("gameUI").style.display="block"

startGame()

}

function saveGame()
{

let saveData =
{
residents: residents,
murderer: murdererID
}

localStorage.setItem("save_"+currentSaveSlot,JSON.stringify(saveData))

}

function loadGame(slot)
{

let save = localStorage.getItem("save_"+slot)

if(save)
{

let data = JSON.parse(save)

residents = data.residents
murdererID = data.murderer

}

currentSaveSlot = slot

document.getElementById("menu").style.display="none"
document.getElementById("gameUI").style.display="block"

startGame()

}