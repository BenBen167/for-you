const messages = [

    `i don't know my feelings for you? i mean opkors i like talking to you. i get happy with every message you send and i even smile at the smallest things you sometimes do.`,

    `i mean i wish time wasn't a problem so that we could talk forever. you've honestly made me change things about myself without me even realizing it. i've stopped playing games as much, i've been trying to be more useful, changed the time i wake up and somehow you've completely changed my routine 😭`,

    `like i literally wake up and the first thing i do is check my phone for you. i didn't even decide to do that, it just happened.`,

    `i honestly enjoy your company and learning more about you. i like listening to you even when you're just randomly blurting out something that was on your mind. and whenever you tell me about your day, even though i'm sometimes so bad at responding, i actually care a lot about what you're saying and i'm always curious about the little things.`,

    `i care about your happiness and your energy too. like when you're tired from work i keep telling you to sleep because i know you have work the next day, even though i know sometimes you're being a little dramatic when you say you're tired HAHAHA.`,

    `i remember little things you tell me and i actually want to understand you more deeply. not just the things you tell everyone but the little things that make you who you are.`,

    `i would love for us to keep talking and keep learning about each other. and honestly i would hate for us to suddenly stop talking all of a sudden just because things change. i don't want that to happen, but i also don't want to rush you or make you feel like you have to define what we are.`,

    `i guess time will tell.`,

    `i don't know my feelings for you but maybe you know, i'm uncertain about a lot of things, even about myself, but you're literally the only person who knows this side of me. honestly i didn't even know this side of me existed until you came along.`,

    `sometimes you're constantly in my mind and i don't even know why. i care about you a lot. i even wait patiently for you to finish your work even when i literally have nothing to do.`,

    `sometimes i question myself like would i even treat other people the same way i treat you? kasi only you know this side of me.`,

    `i always end up thinking about what are we and it trips me out because i don't even fully understand myself yet.`,

    `if for you bff lang talaga tayo edi yun lang, okay lang sakin. i'm not gonna force anything, and i'm not gonna suddenly change how i am with you kasi i genuinely care about you and i like being there for you.`,

    `i just know that i really like having you around, i like talking to you, i care about you and your happiness, and i want to keep getting to know you.`,

    `maybe i don't have an answer for what i feel right now, and maybe i don't need one yet.`,

    `maybe time will tell. 🌹`

];


let currentMessage = 0;


function openLetter() {

    document.getElementById("opening").style.display = "none";

    document.getElementById("letter").classList.remove("hidden");

    showMessage();

    createHearts();

}


function nextMessage() {

    currentMessage++;

    if (currentMessage < messages.length) {

        showMessage();

    } else {

        document.getElementById("nextButton").style.display = "none";

        document.getElementById("message").innerHTML =
            "thank you for being you.<br><br>i'm really glad i met you. 🌹";

    }

}


function showMessage() {

    const message = document.getElementById("message");

    message.style.opacity = 0;

    setTimeout(() => {

        message.textContent = messages[currentMessage];

        message.style.opacity = 1;

    }, 300);

}


function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "🌹";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            Math.random() * 15 + 20 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6000);

    }, 700);

}
