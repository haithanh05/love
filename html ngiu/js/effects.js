//========================================
// SHOOTING STAR
//========================================

function shootingStar() {

    const star = document.createElement("div");

    star.className = "shootingStar";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = "-200px";

    document.body.appendChild(star);

    let x = parseFloat(star.style.left);
    let y = -200;

    const timer = setInterval(() => {

        x += 20;
        y += 14;

        star.style.left = x + "px";
        star.style.top = y + "px";

        if (y > window.innerHeight + 300) {

            clearInterval(timer);
            star.remove();

        }

    }, 16);

}

setInterval(shootingStar, 2500);

//========================================
// FLOAT HEART
//========================================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floatHeart";

    heart.innerHTML = "❤";

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    heart.style.top =
        window.innerHeight + 50 + "px";

    heart.style.fontSize =
        18 + Math.random() * 30 + "px";

    heart.style.opacity =
        .3 + Math.random() * .7;

    document.body.appendChild(heart);

    const speed =
        1 + Math.random() * 2;

    let y = window.innerHeight + 50;

    const timer = setInterval(() => {

        y -= speed;

        heart.style.top = y + "px";

        heart.style.transform =
            `translateY(${Math.sin(y / 35) * 25}px)`;

        if (y < -100) {

            clearInterval(timer);

            heart.remove();

        }

    }, 16);

}

setInterval(createHeart, 700);

//========================================
// RANDOM COLOR
//========================================

setInterval(() => {

    wordObjects.forEach(word => {

        if (Math.random() < 0.02) {

            const hue =
                Math.floor(Math.random() * 40) + 320;

            word.style.color =
                `hsl(${hue},100%,78%)`;

        }

    });

}, 400);

//========================================
// PHOTO ROTATE
//========================================

let photoAngle = 0;

function rotatePhotos() {

    requestAnimationFrame(rotatePhotos);

    photoAngle += .003;

    photos.forEach((photo, index) => {

        photo.style.rotate =
            Math.sin(photoAngle + index) * 8 + "deg";

    });

}

rotatePhotos();

//========================================
// STAR FLASH
//========================================

setInterval(() => {

    const star =
        stars[Math.floor(Math.random() * stars.length)];

    star.animate([

        {

            transform:
                star.style.transform + " scale(1)"

        },

        {

            transform:
                star.style.transform + " scale(4)"

        },

        {

            transform:
                star.style.transform + " scale(1)"

        }

    ], {

        duration: 700

    });

}, 80);

//========================================
// ENDING
//========================================

let ending = false;

function startEnding() {

    if (ending) return;

    ending = true;

    wordObjects.forEach((word, index) => {

        setTimeout(() => {

            const angle =
                index * 0.28;

            const r = 220;

            const x =
                16 * Math.pow(Math.sin(angle), 3);

            const y =
                -(13 * Math.cos(angle)
                - 5 * Math.cos(2 * angle)
                - 2 * Math.cos(3 * angle)
                - Math.cos(4 * angle));

            word.dataset.x = x * r;
            word.dataset.y = y * r;
            word.dataset.z = 600;

        }, index * 5);

    });

}

setTimeout(startEnding, 120000);

//========================================
// DOUBLE CLICK
//========================================

window.addEventListener("dblclick", () => {

    document.body.animate([

        {

            filter: "brightness(1)"

        },

        {

            filter: "brightness(2)"

        },

        {

            filter: "brightness(1)"

        }

    ], {

        duration: 600

    });

});

//========================================
// TITLE
//========================================

const title = document.createElement("div");

title.id = "loveTitle";

title.innerHTML = "LOVE";

document.body.appendChild(title);

setTimeout(() => {

    title.style.opacity = 1;

}, 1500);

//========================================
// QUOTES
//========================================

const quotes = [

"Every moment with you is special ❤️",
"Cảm ơn em đã xuất hiện",
"Anh luôn ở đây",
"Mãi bên nhau nhé",
"Love You Forever"

];

let quoteIndex = 0;

const quote = document.createElement("div");

quote.id = "quote";

document.body.appendChild(quote);

function changeQuote() {

    quote.style.opacity = 0;

    setTimeout(() => {

        quote.innerHTML = quotes[quoteIndex];

        quote.style.opacity = 1;

        quoteIndex++;

        if (quoteIndex >= quotes.length)
            quoteIndex = 0;

    }, 500);

}

changeQuote();

setInterval(changeQuote, 7000);