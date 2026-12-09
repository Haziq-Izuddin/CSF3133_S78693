/* Slideshow */
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

/* Progress Bar */
let participantCount = 0;
const maxParticipants = 40;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const message = document.getElementById("message");
joinBtn.addEventListener("click", function() {
    if (participantCount < maxParticipants) {
        participantCount++;
        const progress = Math.round((participantCount / maxParticipants) * 100);
        bar.style.width = progress + "%";
        percent.textContent = progress + "%";
    }
    if (participantCount >= maxParticipants) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});

resetBtn.addEventListener("click", function() {
    participantCount = 0;
    bar.style.width = "0%";
    percent.textContent = "0%";
    message.textContent = "";
    joinBtn.disabled = false;
});

/* FAQ */
const coll = document.querySelectorAll(".collapsible");
coll.forEach(button => {
    button.addEventListener("click", function() {
        const content = this.nextElementSibling;
        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
    });
});