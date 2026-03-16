let scene
let camera
let renderer

let residents = []
let murdererID = null

let keys = {}

function startGame()
{

scene = new THREE.Scene()

camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

renderer = new THREE.WebGLRenderer({
canvas:document.getElementById("gameCanvas"),
antialias:true
})

renderer.setSize(window.innerWidth,window.innerHeight)

createTown()
createBuildings()
createResidents()
pickMurderer()

animate()

}

function createTown()
{

scene.background = new THREE.Color(0x87CEEB)

const sun = new THREE.DirectionalLight(0xffffff,1)
sun.position.set(10,20,10)
scene.add(sun)

const ambient = new THREE.AmbientLight(0xffffff,.4)
scene.add(ambient)

let groundGeo = new THREE.PlaneGeometry(200,200)

let groundMat = new THREE.MeshStandardMaterial({
color:0x228B22
})

let ground = new THREE.Mesh(groundGeo,groundMat)

ground.rotation.x = -Math.PI/2

scene.add(ground)

camera.position.set(0,15,20)
camera.lookAt(0,0,0)

}

function createBuildings()
{

for(let i=0;i<20;i++)
{

let geo = new THREE.BoxGeometry(4,4,4)

let mat = new THREE.MeshStandardMaterial({
color:0x8B4513
})

let building = new THREE.Mesh(geo,mat)

building.position.x = Math.random()*160-80
building.position.z = Math.random()*160-80
building.position.y = 2

scene.add(building)

}

}

function createResidents()
{

let names =
[
"John","Maria","Sara","David","Ahmed",
"Priya","Carlos","Emma","Kenji","Lucas",
"Fatima","Noah","Elena","Jacob","Liu"
]

for(let i=0;i<15;i++)
{

let npc = {}

npc.id = i
npc.name = names[i]

let geometry = new THREE.CapsuleGeometry(.5,1.2,4,8)

let material = new THREE.MeshStandardMaterial({
color:Math.random()*0xffffff
})

let mesh = new THREE.Mesh(geometry,material)

mesh.position.x = Math.random()*60-30
mesh.position.z = Math.random()*60-30
mesh.position.y = 1

scene.add(mesh)

npc.mesh = mesh

residents.push(npc)

}

}

function pickMurderer()
{

murdererID = Math.floor(Math.random()*residents.length)

}

function talkToNPC(npc)
{

let playerInput = prompt("Ask them something")

let response = generateResponse(npc,playerInput)

document.getElementById("dialogueBox").innerText =
npc.name + ": " + response

}

window.addEventListener("click",(event)=>
{

let mouse = new THREE.Vector2()

mouse.x = (event.clientX/window.innerWidth)*2-1
mouse.y = -(event.clientY/window.innerHeight)*2+1

let raycaster = new THREE.Raycaster()

raycaster.setFromCamera(mouse,camera)

let intersects = raycaster.intersectObjects(scene.children)

if(intersects.length>0)
{

let obj = intersects[0].object

let npc = residents.find(r=>r.mesh===obj)

if(npc)
{
talkToNPC(npc)
}

}

})

document.addEventListener("keydown",(e)=>{
keys[e.key]=true
})

document.addEventListener("keyup",(e)=>{
keys[e.key]=false
})

function movePlayer()
{

if(keys["w"]) camera.position.z -= .3
if(keys["s"]) camera.position.z += .3
if(keys["a"]) camera.position.x -= .3
if(keys["d"]) camera.position.x += .3

}

function animate()
{

requestAnimationFrame(animate)

movePlayer()

renderer.render(scene,camera)

}