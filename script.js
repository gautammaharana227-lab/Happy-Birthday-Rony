// ==========================
// LOADER
// ==========================

let percent = 0;

const fill = document.getElementById("loadingFill");
const text = document.getElementById("loadingText");
const loader = document.getElementById("loader");

const loading = setInterval(() => {

    percent++;

    fill.style.width = percent + "%";

    text.innerHTML = percent + "%";

    if (percent >= 100) {

        clearInterval(loading);

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.pointerEvents = "none";

            setTimeout(() => {

                loader.style.display = "none";

            },700);

        },500);

    }

},30);


// ==========================
// MUSIC
// ==========================

const music=document.getElementById("birthdayMusic");
const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=()=>{

    if(!playing){

        music.play();

        musicBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

        playing=true;

    }

    else{

        music.pause();

        musicBtn.innerHTML='<i class="fa-solid fa-music"></i>';

        playing=false;

    }

};


// ==========================
// START BUTTON
// ==========================

document.getElementById("startBtn").onclick=()=>{

    window.scrollTo({

        top:window.innerHeight,

        behavior:"smooth"

    });

};


// ==========================
// AGE COUNTER
// ==========================

const birth=new Date("August 4, 2005 00:00:00");

function updateAge(){

    const now=new Date();

    let diff=now-birth;

    let seconds=Math.floor(diff/1000);

    let minutes=Math.floor(seconds/60);

    let hours=Math.floor(minutes/60);

    let days=Math.floor(hours/24);

    let years=Math.floor(days/365.25);

    let months=Math.floor((days%365.25)/30);

    document.getElementById("years").innerHTML=years;

    document.getElementById("months").innerHTML=months;

    document.getElementById("days").innerHTML=days;

    document.getElementById("hours").innerHTML=hours%24;

    document.getElementById("minutes").innerHTML=minutes%60;

    document.getElementById("seconds").innerHTML=seconds%60;

}

updateAge();

setInterval(updateAge,1000);


// ==========================
// TYPING EFFECT
// ==========================

const message=`Happy Birthday Rony ❤️

May your smile always shine brighter than gold.

May every dream become reality.

Thank you for being such an amazing person.

Stay blessed.

Stay happy.

Enjoy your special day.

Happy Birthday Once Again ❤️`;

let i=0;

function typing(){

    if(i<message.length){

        document.getElementById("typingText").innerHTML+=message.charAt(i);

        i++;

        setTimeout(typing,45);

    }

}

typing();
// ==========================
// FLOATING HEARTS
// ==========================

const heartContainer = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (18 + Math.random()*25) + "px";

    heart.style.animationDuration = (5 + Math.random()*4) + "s";

    heart.style.opacity = Math.random();

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,350);


// ==========================
// SCROLL ANIMATION
// ==========================

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:.2});

sections.forEach(sec=>{

    sec.classList.add("fadeUp");

    observer.observe(sec);

});


// ==========================
// GALLERY EFFECT
// ==========================

const images=document.querySelectorAll(".gallery img");

images.forEach(img=>{

    img.addEventListener("click",()=>{

        img.classList.toggle("active");

    });

});


// ==========================
// FIREWORK EFFECT
// ==========================

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

let particles=[];

function random(min,max){

    return Math.random()*(max-min)+min;

}

function firework(){

    for(let i=0;i<70;i++){

        particles.push({

            x:canvas.width/2,

            y:canvas.height/2,

            dx:random(-6,6),

            dy:random(-6,6),

            size:random(2,5),

            alpha:1,

            color:`hsl(${Math.random()*360},100%,60%)`

        });

    }

}

function animateFirework(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.x+=p.dx;

        p.y+=p.dy;

        p.alpha-=0.01;

        ctx.globalAlpha=p.alpha;

        ctx.fillStyle=p.color;

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);

        ctx.fill();

        if(p.alpha<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(animateFirework);

}

animateFirework();

setInterval(firework,2500);


// ==========================
// WINDOW RESIZE
// ==========================

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

});


// ==========================
// AUTO MUSIC
// ==========================

window.addEventListener("click",()=>{

    if(!playing){

        music.play();

        playing=true;

        musicBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

    }

},{once:true});


console.log("🎉 Happy Birthday Rony Website Loaded Successfully ❤️");