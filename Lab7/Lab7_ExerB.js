/* Progress Bar */

const fields = document.querySelectorAll(
"#name, #email, #phone, #activity"
);

const bar = document.getElementById("progressBar");
const text = document.getElementById("progressText");
const ready = document.getElementById("readyMessage");

function updateProgress() {
    let completed = 0;
    fields.forEach(field => {
        if (field.value.trim() !== "") {
            completed++;
        }
    });
    let percentage = completed * 25;
    bar.style.width = percentage + "%";
    text.textContent = percentage + "%";
    if (percentage === 100) {
        ready.textContent = "Ready to submit!";
    } else {
        ready.textContent = "";
    }
}

fields.forEach(field => {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

/* Prevent Demo Submission */
document.getElementById("memberForm")
.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Membership form submitted!");
});