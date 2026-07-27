function createHeart() {
    let heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = ["💜","❤️","🌸","✨"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "0px";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 300);
const text = `No matter what happens...

I'll always choose you.

Happy Anniversary, Baby! ❤️

Forever Yours,
Purnima Your wifeyyy 💜`;

const message = document.getElementById("message");

if (message) {
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            message.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    typeWriter();
}
const heartBtn = document.getElementById("heartBtn");
const finalMessage = document.getElementById("finalMessage");

if (heartBtn && finalMessage) {
    heartBtn.addEventListener("click", () => {
        finalMessage.style.display = "block";

        for (let i = 0; i < 50; i++) {
            createHeart();
        }

        heartBtn.style.display = "none";
    });
}
function checkPassword() {

    let pass = document.getElementById("password").value;

    if (pass === "2807") {   // 👈 Yahan apna password likho
        document.getElementById("passwordBox").style.display = "none";
        document.getElementById("website").style.display = "block";
    } else {
        alert("❌ Wrong Password!");
    }

}