let targetX = 0;
let targetY = 0;

let currentX = 0;
let currentY = 0;

let cameraSpeed = 0.05;

let autoMove = true;

let autoAngle = 0;

//======================================

document.addEventListener("mousemove", e => {

    autoMove = false;

    targetX =
        (e.clientX - window.innerWidth / 2) * 0.5;

    targetY =
        (e.clientY - window.innerHeight / 2) * 0.5;

});

//======================================

document.addEventListener("mouseleave", () => {

    autoMove = true;

});

//======================================

function updateCamera() {

    requestAnimationFrame(updateCamera);

    if (autoMove) {

        autoAngle += 0.002;

        targetX = Math.cos(autoAngle) * 180;

        targetY = Math.sin(autoAngle * 0.7) * 120;

    }

    currentX += (targetX - currentX) * cameraSpeed;

    currentY += (targetY - currentY) * cameraSpeed;

    scene.style.transform =

        `
        perspective(1800px)

        rotateX(${-currentY * 0.04}deg)

        rotateY(${currentX * 0.04}deg)

        translateZ(0px)
        `;

}

updateCamera();

//======================================
// CAMERA ZOOM
//======================================

let zoom = 1;

let targetZoom = 1;

window.addEventListener("wheel", e => {

    if (e.deltaY > 0)
        targetZoom -= 0.08;
    else
        targetZoom += 0.08;

    if (targetZoom < 0.7)
        targetZoom = 0.7;

    if (targetZoom > 1.8)
        targetZoom = 1.8;

});

function updateZoom() {

    requestAnimationFrame(updateZoom);

    zoom += (targetZoom - zoom) * 0.08;

    scene.style.scale = zoom;

}

updateZoom();

//======================================
// INTRO CAMERA
//======================================

let intro = 3200;

function introFly() {

    if (intro <= 0)
        return;

    intro -= 20;

    scene.style.filter =
        `blur(${intro / 1000}px)`;

    scene.style.transform +=
        ` translateZ(${intro}px)`;

    requestAnimationFrame(introFly);

}

introFly();

//======================================
// SHAKE
//======================================

function cameraShake(power = 10) {

    let count = 18;

    function shake() {

        if (count <= 0)
            return;

        count--;

        scene.style.marginLeft =
            (Math.random() - 0.5) * power + "px";

        scene.style.marginTop =
            (Math.random() - 0.5) * power + "px";

        requestAnimationFrame(shake);

    }

    shake();

    setTimeout(() => {

        scene.style.marginLeft = "0";

        scene.style.marginTop = "0";

    }, 300);

}

//======================================
// DOUBLE CLICK
//======================================

window.addEventListener("dblclick", () => {

    cameraShake(18);

});

//======================================
// PARALLAX
//======================================

const overlay = document.getElementById("overlay");

window.addEventListener("mousemove", e => {

    const x =
        (e.clientX / window.innerWidth - 0.5) * 20;

    const y =
        (e.clientY / window.innerHeight - 0.5) * 20;

    overlay.style.transform =
        `translate(${x}px,${y}px)`;

});

//======================================
// FPS LIMIT
//======================================

let fps = 60;

let then = performance.now();

let interval = 1000 / fps;

function fpsLimiter(now) {

    requestAnimationFrame(fpsLimiter);

    const delta = now - then;

    if (delta > interval) {

        then = now - (delta % interval);

    }

}

fpsLimiter(performance.now());