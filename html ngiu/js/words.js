const messages = [

"Anh thích em ❤️",
"Chúc em luôn vui",
"Mong em hạnh phúc",
"Em cười đẹp lắm",
"Forever",
"Always With You",
"Good Night",
"Good Morning",
"Miss You",
"Take Care",
"Anh nhớ em",
"Be Happy",
"Love",
"❤️",
"Em là điều đặc biệt",
"Hy vọng em luôn bình an",
"Cảm ơn em",
"Smile",
"Dream",
"Believe"

];

const wordObjects=[];

//==================================

for(let i=0;i<500;i++){

    const word=document.createElement("div");

    word.className="word";

    word.innerHTML=
    messages[Math.floor(Math.random()*messages.length)];

    word.dataset.x=
    (Math.random()-0.5)*6000;

    word.dataset.y=
    (Math.random()-0.5)*4000;

    word.dataset.z=
    Math.random()*5000;

    word.dataset.rotate=
    Math.random()*360;

    word.style.fontSize=
    (16+Math.random()*28)+"px";

    word.style.opacity=
    .3+Math.random()*.7;

    word.style.color=
    randomColor();

    scene.appendChild(word);

    wordObjects.push(word);

}

//==================================

function randomColor(){

    const colors=[

        "#ff8ac2",
        "#ffb0da",
        "#ffc2e6",
        "#ffd7ef",
        "#ff69b4",
        "#ff9de2",
        "#ffffff"

    ];

    return colors[
    Math.floor(Math.random()*colors.length)
    ];

}

//==================================

function updateWords(){

    requestAnimationFrame(updateWords);

    wordObjects.forEach(word=>{

        let z=
        Number(word.dataset.z);

        z-=3;

        if(z<10){

            word.dataset.x=
            (Math.random()-0.5)*6000;

            word.dataset.y=
            (Math.random()-0.5)*4000;

            z=5000;

        }

        word.dataset.z=z;

        const scale=
        900/(900+z);

        const x=
        (Number(word.dataset.x)-cameraX)*scale;

        const y=
        (Number(word.dataset.y)-cameraY)*scale;

        const rotate=
        Number(word.dataset.rotate)+
        performance.now()*0.002;

        word.style.transform=`

translate3d(

${x+window.innerWidth/2}px,

${y+window.innerHeight/2}px,

0)

scale(${scale})

rotate(${rotate}deg)

`;

        word.style.opacity=
        Math.min(scale*2,1);

    });

}

updateWords();

//==================================
// HEARTS
//==================================

for(let i=0;i<80;i++){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.dataset.x=
    (Math.random()-0.5)*5000;

    heart.dataset.y=
    (Math.random()-0.5)*3500;

    heart.dataset.z=
    Math.random()*5000;

    heart.style.fontSize=
    (18+Math.random()*35)+"px";

    scene.appendChild(heart);

    wordObjects.push(heart);

}

//==================================
// RANDOM FLASH
//==================================

setInterval(()=>{

    const w=
    wordObjects[
    Math.floor(Math.random()*wordObjects.length)
    ];

    w.animate([

        {

            filter:
            "brightness(1)",

            textShadow:
            "0 0 15px #ff69b4"

        },

        {

            filter:
            "brightness(2)",

            textShadow:
            "0 0 35px white,0 0 70px hotpink"

        },

        {

            filter:
            "brightness(1)",

            textShadow:
            "0 0 15px #ff69b4"

        }

    ],{

        duration:1200

    });

},180);

//==================================
// FLOAT EFFECT
//==================================

let wave=0;

setInterval(()=>{

    wave+=0.02;

    wordObjects.forEach((w,index)=>{

        const offset=
        Math.sin(wave+index*0.3)*6;

        w.style.marginTop=
        offset+"px";

    });

},16);