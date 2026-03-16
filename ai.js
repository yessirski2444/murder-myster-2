function generateResponse(npc,input)
{

let normalLines = [

"I was home all night.",

"I heard something near the town square.",

"You should talk to the bartender.",

"I saw someone walking near the river.",

"Everyone seems nervous lately."

]

if(npc.id === murdererID)
{

return "Why are you asking me that?"

}

return normalLines[Math.floor(Math.random()*normalLines.length)]

}