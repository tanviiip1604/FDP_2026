// Dark mode toggle
const btn = document.getElementById("modeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    btn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});


// Contact form message
const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    message.textContent = "Message sent successfully!";
    form.reset();
});
