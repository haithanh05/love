const scene = document.getElementById("scene");

let cameraX = 0;
let cameraY = 0;

const stars = [];
const words = [];
const photos = [];

// =========================
// STAR FIELD
// =========================

for (let i = 0; i < 3000; i++) {

    const star = document.createElement("div");

    star.className = "star";

    const x = (Math.random() - 0.5) * 9000;
    const y = (Math.random() - 0.5) * 9000;
    const z = Math.random() * 5000;

    star.dataset.x = x;
    star.dataset.y = y;
    star.dataset.z = z;

    star.style.animationDuration =
        (1 + Math.random() * 4) + "s";

    scene.appendChild(star);

    stars.push(star);

}

// =========================
// PHOTOS
// =========================

const imageList = [

"img/avatar1.jpg",
"img/avatar2.jpg",
"img/avatar3.jpg",
"img/avatar4.jpg"

];

for(let i=0;i<40;i++){

    const photo=document.createElement("div");

    photo.className="photo";

    photo.innerHTML=
    `<img src="${imageList[i%imageList.length]}">`;

    photo.dataset.x=
    (Math.random()-0.5)*5000;

    photo.dataset.y=
    (Math.random()-0.5)*3500;

    photo.dataset.z=
    Math.random()*4500;

    scene.appendChild(photo);

    photos.push(photo);

}

// =========================
// CAMERA
// =========================

document.addEventListener("mousemove",e=>{

    cameraX=
    (e.clientX-window.innerWidth/2)*0.06;

    cameraY=
    (e.clientY-window.innerHeight/2)*0.06;

});

// =========================
// UPDATE
// =========================

function updateObjects(){

    requestAnimationFrame(updateObjects);

    updateStars();

    updatePhotos();

}

updateObjects();

// =========================

function updateStars(){

    stars.forEach(star=>{

        let z=
        Number(star.dataset.z);

        z-=6;

        if(z<1){

            z=5000;

        }

        star.dataset.z=z;

        const scale=
        900/(900+z);

        const x=
        (Number(star.dataset.x)-cameraX)*scale;

        const y=
        (Number(star.dataset.y)-cameraY)*scale;

        star.style.transform=`

translate3d(

${x+window.innerWidth/2}px,

${y+window.innerHeight/2}px,

0)

scale(${scale*2})

`;

        star.style.opacity=
        Math.min(scale*2,1);

    });

}

// =========================

function updatePhotos(){

    photos.forEach(photo=>{

        let z=
        Number(photo.dataset.z);

        z-=2;

        if(z<1){

            photo.dataset.x=
            (Math.random()-0.5)*5000;

            photo.dataset.y=
            (Math.random()-0.5)*3500;

            z=5000;

        }

        photo.dataset.z=z;

        const scale=
        800/(800+z);

        const x=
        (Number(photo.dataset.x)-cameraX)*scale;

        const y=
        (Number(photo.dataset.y)-cameraY)*scale;

        photo.style.transform=`

translate3d(

${x+window.innerWidth/2}px,

${y+window.innerHeight/2}px,

0)

scale(${scale})

`;

        photo.style.opacity=
        Math.min(scale*2,1);

    });

}

// =========================
// LOADING
// =========================

window.onload=()=>{

    const loading=
    document.getElementById("loading");

    loading.style.opacity="0";

    setTimeout(()=>{

        loading.remove();

    },1000);

}