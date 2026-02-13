function startStory(){
document.getElementById("story").classList.remove("hidden");
}

let noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{
noBtn.style.position="absolute";
noBtn.style.left=Math.random()*500+"px";
noBtn.style.top=Math.random()*400+"px";
});

function showForm(){
document.getElementById("formSection").classList.remove("hidden");
}

document.getElementById("loveForm").addEventListener("submit",function(e){
e.preventDefault();

let inputs=document.querySelectorAll("input,textarea");

let message="Love Form Reply ❤️%0A";

inputs.forEach(i=>{
message+=i.value+"%0A";
});

window.open("https://wa.me/918448504517?text="+message);

document.getElementById("formSection").classList.add("hidden");
document.getElementById("finalMsg").classList.remove("hidden");
});


// FIREWORKS

let canvas=document.getElementById("fireworks");
let ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

function createFirework(){
for(let i=0;i<50;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
vx:(Math.random()-0.5)*5,
vy:(Math.random()-0.5)*5,
life:100
});
}
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{
p.x+=p.vx;
p.y+=p.vy;
p.life--;

ctx.fillStyle="white";
ctx.fillRect(p.x,p.y,3,3);

if(p.life<=0) particles.splice(index,1);
});

requestAnimationFrame(animate);
}

setInterval(createFirework,1500);
animate();