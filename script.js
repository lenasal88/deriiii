/* ============================================
   ELEMENTS
============================================ */

const yesBtn =
    document.getElementById("yesBtn");

const noBtn =
    document.getElementById("noBtn");

const loveCard =
    document.getElementById("loveCard");

const loveLetter =
    document.getElementById("loveLetter");

const question =
    document.getElementById("question");

const subText =
    document.getElementById("subText");

const againBtn =
    document.getElementById("againBtn");

const confettiContainer =
    document.getElementById(
        "confetti-container"
    );

const cursorHearts =
    document.getElementById(
        "cursor-hearts"
    );


/* ============================================
   THE IMPOSSIBLE NO BUTTON 😭
============================================ */

let noAttempts = 0;


const noMessages = [

    "no 🥺",

    "too slow! 💨",

    "hehe nope 😭",

    "catch me! 🐱",

    "not today 💗",

    "are you sure??",

    "nice try 👀",

    "NO ESCAPE 💕",

    "hehehehe",

    "just say YES 😭",

    "the cat said no 😼",

    "okay... YES? 💗"

];


/*
   Make the NO button run away.
*/

function escapeNoButton() {

    noAttempts++;


    /* ----------------------------------------
       CHANGE BUTTON TEXT
    ---------------------------------------- */

    const messageIndex =
        Math.min(
            noAttempts,
            noMessages.length - 1
        );


    noBtn.innerHTML =
        noMessages[messageIndex];


    /* ----------------------------------------
       AFTER 10 ATTEMPTS:
       NO GIVES UP 😂
    ---------------------------------------- */

    if (noAttempts >= 10) {

        noBtn.innerHTML =
            "okay FINE... YES 💗";


        noBtn.classList.add(
            "fake-yes"
        );


        /*
           Clicking it now acts
           exactly like clicking YES.
        */

        noBtn.onclick =
            function() {

                yesBtn.click();

            };


        return;
    }


    /* ----------------------------------------
       MAKE BUTTON FLOAT AROUND SCREEN
    ---------------------------------------- */

    noBtn.style.position =
        "fixed";

    noBtn.style.zIndex =
        "999";


    /* ----------------------------------------
       BUTTON SIZE
    ---------------------------------------- */

    const buttonWidth =
        noBtn.offsetWidth;

    const buttonHeight =
        noBtn.offsetHeight;


    /* ----------------------------------------
       SCREEN BOUNDARIES
    ---------------------------------------- */

    const padding = 25;


    const maxX =
        window.innerWidth -
        buttonWidth -
        padding;


    const maxY =
        window.innerHeight -
        buttonHeight -
        padding;


    /* ----------------------------------------
       RANDOM POSITION
    ---------------------------------------- */

    const randomX =
        padding +
        Math.random() *
        maxX;


    const randomY =
        padding +
        Math.random() *
        maxY;


    /* ----------------------------------------
       MOVE BUTTON
    ---------------------------------------- */

    noBtn.style.left =
        `${randomX}px`;


    noBtn.style.top =
        `${randomY}px`;


    /* ----------------------------------------
       FUNNY WIGGLE
    ---------------------------------------- */

    noBtn.animate(

        [

            {
                transform:
                    "translate(0, 0) rotate(0deg) scale(1)"
            },

            {
                transform:
                    "translate(-8px, -5px) rotate(-10deg) scale(1.1)"
            },

            {
                transform:
                    "translate(8px, 4px) rotate(10deg) scale(1.1)"
            },

            {
                transform:
                    "translate(-4px, 2px) rotate(-5deg) scale(1.05)"
            },

            {
                transform:
                    "translate(0, 0) rotate(0deg) scale(1)"
            }

        ],

        {

            duration: 450,

            easing: "ease-out"

        }

    );


    /* ----------------------------------------
       LITTLE HEART EXPLOSION
    ---------------------------------------- */

    createTinyHeartBurst(

        randomX +
        buttonWidth / 2,

        randomY +
        buttonHeight / 2

    );

}


/* ============================================
   DESKTOP
   RUN AWAY WHEN MOUSE GETS CLOSE
============================================ */

noBtn.addEventListener(

    "mouseenter",

    escapeNoButton

);


/* ============================================
   MOBILE
   RUN AWAY WHEN FINGER GETS CLOSE
============================================ */

noBtn.addEventListener(

    "touchstart",

    function(event) {

        event.preventDefault();

        escapeNoButton();

    },

    {
        passive: false
    }

);


/* ============================================
   PREVENT REAL NO CLICK
============================================ */

noBtn.addEventListener(

    "click",

    function(event) {

        /*
           Until attempt #10,
           NO doesn't actually work.
        */

        if (noAttempts < 10) {

            event.preventDefault();

            escapeNoButton();

        }

    }

);


/* ============================================
   YES BUTTON
============================================ */

yesBtn.addEventListener(

    "click",

    function() {


        /* -------------------------------------
           REMOVE NO BUTTON
        ------------------------------------- */

        noBtn.style.display =
            "none";


        /* -------------------------------------
           CHANGE QUESTION
        ------------------------------------- */

        question.innerHTML =
            "I LOVE YOU TOO!!! 💗";


        subText.innerHTML =
            "You just made this cat very happy. 🐱💕";


        /* -------------------------------------
           CHANGE YES BUTTON
        ------------------------------------- */

        yesBtn.innerHTML =
            "YAAAAAY ♥";


        /* -------------------------------------
           YES BUTTON CELEBRATION
        ------------------------------------- */

        yesBtn.animate(

            [

                {
                    transform:
                        "scale(1)"
                },

                {
                    transform:
                        "scale(1.25) rotate(-4deg)"
                },

                {
                    transform:
                        "scale(1.1) rotate(4deg)"
                },

                {
                    transform:
                        "scale(1)"
                }

            ],

            {

                duration: 700,

                easing:
                    "cubic-bezier(.17,.67,.38,1.4)"

            }

        );


        /* -------------------------------------
           HEART EXPLOSION
        ------------------------------------- */

        createHeartExplosion();


        /* -------------------------------------
           SHOW LOVE LETTER
        ------------------------------------- */

        setTimeout(

            function() {

                loveCard.style.display =
                    "none";


                loveLetter.classList.remove(
                    "hidden"
                );


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            },

            1200

        );

    }

);


/* ============================================
   HEART EXPLOSION
============================================ */

function createHeartExplosion() {

    const hearts = [

        "♥",
        "♡",
        "💗",
        "💖",
        "💕",
        "💘",
        "💝",
        "✦",
        "✧",
        "✨"

    ];


    for (
        let i = 0;
        i < 70;
        i++
    ) {


        const heart =
            document.createElement(
                "div"
            );


        heart.className =
            "confetti";


        heart.innerHTML =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        /* Random horizontal position */

        heart.style.left =
            `${Math.random() * 100}vw`;


        /* Random colors */

        const colors = [

            "#ff5f96",
            "#ff87b3",
            "#d889ff",
            "#ffb0ca",
            "#a77bff",
            "#ffcfdf"

        ];


        heart.style.color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        /* Random size */

        heart.style.fontSize =
            `${12 + Math.random() * 25}px`;


        /* Random fall speed */

        heart.style.setProperty(

            "--duration",

            `${2 + Math.random() * 3}s`

        );


        /* Random sideways movement */

        heart.style.setProperty(

            "--drift",

            `${-150 + Math.random() * 300}px`

        );


        /* Random animation delay */

        heart.style.animationDelay =
            `${Math.random() * .5}s`;


        confettiContainer.appendChild(
            heart
        );


        /* Remove later */

        setTimeout(

            () => heart.remove(),

            5500

        );

    }

}


/* ============================================
   TINY HEART BURST
============================================ */

function createTinyHeartBurst(
    x,
    y
) {

    const symbols = [

        "♥",
        "♡",
        "✦",
        "✧"

    ];


    for (
        let i = 0;
        i < 6;
        i++
    ) {


        const heart =
            document.createElement(
                "div"
            );


        heart.className =
            "cursor-heart";


        heart.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            `${x}px`;


        heart.style.top =
            `${y}px`;


        heart.style.zIndex =
            "1000";


        heart.style.color =

            Math.random() > .5

                ? "#ff6b9f"

                : "#c68cff";


        heart.style.setProperty(

            "--x",

            `${-40 + Math.random() * 80}px`

        );


        heart.style.setProperty(

            "--y",

            `${-40 - Math.random() * 50}px`

        );


        document.body.appendChild(
            heart
        );


        setTimeout(

            () => heart.remove(),

            900

        );

    }

}


/* ============================================
   AGAIN BUTTON
============================================ */

againBtn.addEventListener(

    "click",

    function() {


        /* Hide love letter */

        loveLetter.classList.add(
            "hidden"
        );


        /* Show original card */

        loveCard.style.display =
            "block";


        /* Reset question */

        question.innerHTML =
            "Do you love me?";


        subText.innerHTML =
            "Be honest... the cat is watching 👀";


        /* Reset YES */

        yesBtn.innerHTML =
            "YES <span>♥</span>";


        /* -------------------------------------
           RESET NO BUTTON
        ------------------------------------- */

        noAttempts = 0;


        noBtn.innerHTML =
            "no <span>🥺</span>";


        noBtn.style.display =
            "block";


        noBtn.style.position =
            "relative";


        noBtn.style.left =
            "";


        noBtn.style.top =
            "";


        noBtn.style.zIndex =
            "";


        noBtn.classList.remove(
            "fake-yes"
        );


        noBtn.onclick =
            null;


        /* Little celebration */

        createHeartExplosion();

    }

);


/* ============================================
   CURSOR HEART TRAIL
============================================ */

let lastHeartTime = 0;


document.addEventListener(

    "mousemove",

    function(event) {


        const now =
            Date.now();


        /*
           Prevent too many hearts.
        */

        if (
            now - lastHeartTime < 90
        ) {

            return;

        }


        lastHeartTime =
            now;


        const heart =
            document.createElement(
                "div"
            );


        heart.className =
            "cursor-heart";


        heart.innerHTML =

            Math.random() > .5

                ? "♥"

                : "♡";


        heart.style.left =
            `${event.clientX}px`;


        heart.style.top =
            `${event.clientY}px`;


        heart.style.setProperty(

            "--x",

            `${-20 + Math.random() * 40}px`

        );


        heart.style.setProperty(

            "--y",

            `${-30 - Math.random() * 40}px`

        );


        cursorHearts.appendChild(
            heart
        );


        setTimeout(

            () => heart.remove(),

            800

        );

    }

);


/* ============================================
   CLICK HEARTS
============================================ */

document.addEventListener(

    "click",

    function(event) {


        /*
           Don't create these on buttons.
        */

        if (
            event.target.tagName ===
            "BUTTON"
        ) {

            return;

        }


        for (
            let i = 0;
            i < 4;
            i++
        ) {


            const heart =
                document.createElement(
                    "div"
                );


            heart.className =
                "cursor-heart";


            heart.innerHTML =
                "♥";


            heart.style.left =
                `${event.clientX}px`;


            heart.style.top =
                `${event.clientY}px`;


            heart.style.color =

                i % 2 === 0

                    ? "#ff6b9e"

                    : "#c78cff";


            heart.style.setProperty(

                "--x",

                `${-40 + Math.random() * 80}px`

            );


            heart.style.setProperty(

                "--y",

                `${-40 - Math.random() * 60}px`

            );


            cursorHearts.appendChild(
                heart
            );


            setTimeout(

                () => heart.remove(),

                800

            );

        }

    }

);


/* ============================================
   RANDOM SPARKLES
============================================ */

setInterval(

    function() {


        const sparkle =
            document.createElement(
                "div"
            );


        sparkle.className =
            "cursor-heart";


        sparkle.innerHTML =
            "✦";


        sparkle.style.color =
            "#ffffff";


        sparkle.style.textShadow =
            "0 0 10px #ff8db7";


        sparkle.style.left =
            `${10 + Math.random() * 80}vw`;


        sparkle.style.top =
            `${10 + Math.random() * 80}vh`;


        sparkle.style.setProperty(

            "--x",

            `${-10 + Math.random() * 20}px`

        );


        sparkle.style.setProperty(

            "--y",

            `${-10 - Math.random() * 20}px`

        );


        cursorHearts.appendChild(
            sparkle
        );


        setTimeout(

            () => sparkle.remove(),

            800

        );

    },

    1500

);