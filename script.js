// ==========================
// العناصر
// ==========================

const intro = document.querySelector(".intro");
const question = document.querySelector(".question");
const gallery = document.querySelector(".gallery");
const letter = document.querySelector(".letter");

const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const nextBtn = document.getElementById("next");

const memoryText = document.getElementById("memoryText");
const photo = document.getElementById("photo");

const slides = document.querySelectorAll(".slide");

// ==========================
// الكتابة
// ==========================

const first =
"Dear Aboud... ❤️";

const second =
"Tonight is a little different... Because today is the birthday of my favorite person.";

let i = 0;

function type1(){

if(i<first.length){

document.getElementById("typing").innerHTML += first.charAt(i);

i++;

setTimeout(type1,70);

}else{

type2();

}

}

let j=0;

function type2(){

if(j<second.length){

document.getElementById("typing2").innerHTML += second.charAt(j);

j++;

setTimeout(type2,35);

}

}

type1();

// ==========================
// الصور
// ==========================

const images=[

"https://i.postimg.cc/gLwFdj29/c4c50ea60638ea43c5344784882731ee-0.jpg",

"https://i.postimg.cc/DmmK1jdS/IMG-20260401-WA0158.jpg",

"https://i.postimg.cc/PNNk13zN/IMG-20260401-WA0160.jpg",

"https://i.postimg.cc/0rrq7WdQ/IMG-20260401-WA0167.jpg",

"https://i.postimg.cc/HjjCbZ4L/IMG-20260403-WA0037.jpg",

"https://i.postimg.cc/sGBdyxgC/IMG-20260404-WA0161.jpg",

"https://i.postimg.cc/kRV39Ggd/IMG-20260405-WA0000.jpg",

"https://i.postimg.cc/n9sbZrhb/IMG-20260405-WA0018.jpg"

];

// ==========================
// الرسائل
// ==========================

const messages=[

"كل سنة وأنت أجمل حاجة حصلتلي 🤍",

"وجودك في حياتي نعمة كبيرة.",

"كل صورة معاك ليها حكاية.",

"أنت أماني وسندي.",

"أتمنى السنة دي تحقق كل أحلامك.",

"بحبك أكتر من أي كلام ❤️"

];
// ==========================
// بدء الموقع
// ==========================

let msgIndex = 0;
let imgIndex = 0;

startBtn.addEventListener("click", () => {

    intro.classList.add("hidden");
    question.classList.remove("hidden");

    memoryText.innerHTML = messages[msgIndex];
    photo.src = images[imgIndex];

    setInterval(() => {

        imgIndex++;

        if(imgIndex >= images.length){
            imgIndex = 0;
        }

        msgIndex++;

        if(msgIndex >= messages.length){
            msgIndex = 0;
        }

        photo.style.opacity = 0;

        setTimeout(() => {

            photo.src = images[imgIndex];
            memoryText.innerHTML = messages[msgIndex];

            photo.style.opacity = 1;

        },300);

    },3500);

});


// ==========================
// زر No يهرب 😂
// ==========================

function moveButton(){

    const x = Math.random() * (window.innerWidth - 120);

    const y = Math.random() * (window.innerHeight - 70);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

}

noBtn.addEventListener("mouseover",moveButton);

noBtn.addEventListener("click",moveButton);


// ==========================
// زر Yes
// ==========================

yesBtn.addEventListener("click",()=>{

    question.classList.add("hidden");

    gallery.classList.remove("hidden");

});
// ==========================
// معرض الصور
// ==========================

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

showSlide(currentSlide);

nextBtn.addEventListener("click",()=>{

    currentSlide++;

    if(currentSlide < slides.length){

        showSlide(currentSlide);

    }else{

        gallery.classList.add("hidden");

        letter.classList.remove("hidden");

        createHearts();

    }

});
// ==========================
// القلوب
// ==========================

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

document.getElementById("hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

},300);

}
// ==========================
// موسيقى (اختياري)
// ==========================

const song = document.getElementById("song");

startBtn.addEventListener("click",()=>{

song.play().catch(()=>{});

});


// ==========================
// رسالة النهاية
// ==========================

console.log("From Dida to her Abodi ❤️");
