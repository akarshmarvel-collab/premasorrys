// TYPEWRITER

const text = "Dear Prema, I'm Sorry ❤️";
const typing = document.getElementById("typing");

let i = 0;

function typeWriter(){

if(i < text.length){

typing.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,100);
}
}

typeWriter();


// FLOATING HEARTS

function createHeart(){

const heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤️";

heart.style.left = Math.random()*100+"vw";

heart.style.bottom = "-20px";

heart.style.fontSize =
(Math.random()*20+15)+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);
}

setInterval(createHeart,500);


// FORGIVENESS METER

let progress = 0;

const bar =
document.getElementById("progress");

const meterText =
document.getElementById("meterText");

document
.getElementById("forgiveBtn")
.addEventListener("click",()=>{

if(progress < 100){

progress += 20;

bar.style.width =
progress + "%";

meterText.innerHTML =
"Forgiveness Level: " +
progress + "%";
}

if(progress >= 100){

meterText.innerHTML =
"🎉 Best Friend Status Restored ❤️";

confetti();
}
});


// SIMPLE CONFETTI

function confetti(){

for(let i=0;i<100;i++){

let c =
document.createElement("div");

c.style.position="fixed";

c.style.left=
Math.random()*100+"vw";

c.style.top="-20px";

c.style.width="10px";

c.style.height="10px";

c.style.background=
`hsl(${Math.random()*360},
100%,50%)`;

c.style.borderRadius="50%";

c.style.zIndex="9999";

document.body.appendChild(c);

let fall =
Math.random()*5+3;

c.animate(
[
{transform:'translateY(0)'},
{transform:`translateY(${window.innerHeight}px)`}
],
{
duration:fall*1000
}
);

setTimeout(()=>{
c.remove();
},fall*1000);

}
}


// SCROLL REVEAL

const reveals =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");
}
});

});

reveals.forEach(item=>{
observer.observe(item);
});


// CURSOR GLOW

const glow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left = e.clientX+"px";

glow.style.top = e.clientY+"px";

});