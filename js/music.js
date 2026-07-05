const audio = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

let playing = false;

//========================================

musicButton.onclick = () => {

    if (playing) {

        fadeOut();

    } else {

        audio.play();

        playing = true;

        musicButton.innerHTML = "❚❚";

        musicButton.classList.add("playing");

    }

};

//========================================

document.body.addEventListener("click", () => {

    if (playing) return;

    audio.play().catch(() => {});

    playing = true;

    musicButton.innerHTML = "❚❚";

    musicButton.classList.add("playing");

}, { once: true });

//========================================

audio.volume = 0.35;

//========================================

function fadeOut() {

    let v = audio.volume;

    const timer = setInterval(() => {

        v -= 0.02;

        audio.volume = v;

        if (v <= 0) {

            clearInterval(timer);

            audio.pause();

            audio.currentTime = 0;

            audio.volume = 0.35;

            playing = false;

            musicButton.innerHTML = "♫";

            musicButton.classList.remove("playing");

        }

    }, 50);

}

//========================================

const AudioContextClass =
window.AudioContext ||
window.webkitAudioContext;

let analyser;

let source;

let context;

let dataArray;

let initialized = false;

//========================================

function initVisualizer(){

    if(initialized) return;

    initialized = true;

    context = new AudioContextClass();

    analyser = context.createAnalyser();

    analyser.fftSize = 256;

    source =
    context.createMediaElementSource(audio);

    source.connect(analyser);

    analyser.connect(context.destination);

    dataArray =
    new Uint8Array(analyser.frequencyBinCount);

    animateVisualizer();

}

audio.addEventListener("play", initVisualizer);

//========================================

function animateVisualizer(){

    requestAnimationFrame(animateVisualizer);

    if(!analyser) return;

    analyser.getByteFrequencyData(dataArray);

    let sum = 0;

    for(let i=0;i<dataArray.length;i++){

        sum += dataArray[i];

    }

    let avg = sum / dataArray.length;

    document.documentElement.style.setProperty(

        "--musicGlow",

        avg

    );

    pulseWords(avg);

    pulsePhotos(avg);

    pulseStars(avg);

}

//========================================

function pulseWords(power){

    wordObjects.forEach(w=>{

        const glow =

        8 + power * 0.25;

        w.style.textShadow =

        `0 0 ${glow}px #ff6db7,

         0 0 ${glow*2}px #ff6db7,

         0 0 ${glow*4}px white`;

    });

}

//========================================

function pulsePhotos(power){

    photos.forEach(photo=>{

        const glow =

        10 + power * 0.35;

        photo.style.boxShadow=

        `0 0 ${glow}px white,

        0 0 ${glow*2}px hotpink`;

    });

}

//========================================

function pulseStars(power){

    stars.forEach(star=>{

        star.style.boxShadow=

        `0 0 ${1+power/18}px white`;

    });

}

//========================================

setInterval(()=>{

    if(!playing) return;

    musicButton.animate([

        {

            transform:"scale(1)"

        },

        {

            transform:"scale(1.15)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:500

    });

},600);

//========================================

window.addEventListener("keydown",e=>{

    if(e.code!="Space") return;

    e.preventDefault();

    musicButton.click();

});

//========================================

audio.addEventListener("ended",()=>{

    playing=false;

    musicButton.innerHTML="♫";

    musicButton.classList.remove("playing");

});

//========================================

const style=document.createElement("style");

style.innerHTML=`

.playing{

animation:spinMusic 5s linear infinite;

}

@keyframes spinMusic{

0%{

transform:rotate(0deg);

}

100%{

transform:rotate(360deg);

}

}

`;

document.head.appendChild(style);