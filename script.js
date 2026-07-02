/* ==========================================================
        Wedding Invitation
        script.js
========================================================== */

/* ===========================
   العناصر
=========================== */

const startBtn = document.getElementById("startBtn");

const startPage = document.getElementById("startPage");

const invitePage = document.getElementById("invitePage");

const music = document.getElementById("music");

const startSound = document.getElementById("startSound");

const fireSound = document.getElementById("fireSound");

const cards = document.querySelectorAll(".card");

const names = document.querySelector(".names");

const title = document.querySelector("#invitePage h2");

const buttons = document.querySelectorAll(".btn");

/* ===========================
   تشغيل مرة واحدة
=========================== */

let opened = false;

/* ===========================
   عند الضغط على زر ابدأ
=========================== */

startBtn.addEventListener("click", function () {

    if (opened) return;

    opened = true;

    /* تشغيل صوت البداية */

    startSound.play();

    /* إخفاء زر البداية */

    startBtn.disabled = true;

    startBtn.innerHTML = "✨ جاري فتح الدعوة...";

    /* بعد ثانية ونصف */

    setTimeout(function () {

        /* إخفاء الصفحة الأولى */

        startPage.style.display = "none";

        /* إظهار الدعوة */

        invitePage.style.display = "flex";

        /* تشغيل الموسيقى */

        music.volume = 0.4;
        music.play();

        /* تشغيل صوت الألعاب النارية */

        fireSound.play();

        /* تشغيل الألعاب النارية */

        startFireworks();

        /* إظهار العناصر */

        showInvitation();

    },1500);

});


/* ===========================
   الألعاب النارية
=========================== */

function startFireworks(){

    let duration = 7000;

    let end = Date.now() + duration;

    let timer = setInterval(function(){

        if(Date.now() > end){

            clearInterval(timer);

            return;

        }

        confetti({

            particleCount:8,

            spread:120,

            startVelocity:35,

            origin:{
                x:Math.random(),
                y:Math.random()-0.2
            }

        });

    },180);

}


/* ===========================
   ظهور العناصر تدريجياً
=========================== */

function showInvitation(){

    names.style.opacity = "0";
    title.style.opacity = "0";

    names.style.transform = "translateY(-40px)";
    title.style.transform = "translateY(-40px)";

    setTimeout(function(){

        names.style.transition="1s";

        names.style.opacity="1";

        names.style.transform="translateY(0)";

    },300);

    setTimeout(function(){

        title.style.transition="1s";

        title.style.opacity="1";

        title.style.transform="translateY(0)";

    },900);

    cards.forEach(function(card,index){

        card.style.opacity="0";

        card.style.transform="translateY(50px)";

        setTimeout(function(){

            card.style.transition="0.8s";

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        },1500+(index*500));

    });

    buttons.forEach(function(btn,index){

        btn.style.opacity="0";

        btn.style.transform="scale(.7)";

        setTimeout(function(){

            btn.style.transition="0.8s";

            btn.style.opacity="1";

            btn.style.transform="scale(1)";

        },3500+(index*400));

    });

}


/* ===========================
   نجوم متحركة
=========================== */

createStars();

function createStars(){

    for(let i=0;i<80;i++){

        let star=document.createElement("span");

        star.className="star";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.animationDuration=(2+Math.random()*4)+"s";

        document.body.appendChild(star);

    }

}


/* ===========================
   تأثير بسيط على الزر
=========================== */

buttons.forEach(function(btn){
    btn.addEventListener("mouseenter",function(){

        btn.style.transform="scale(1.08)";

    });

    btn.addEventListener("mouseleave",function(){

        btn.style.transform="scale(1)";

    });

});


/* ===========================
   النهاية
=========================== */

console.log("Wedding Invitation Loaded ❤️");