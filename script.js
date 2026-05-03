let currentRating = 0;

function rate(num) {
    currentRating = num;
    document.getElementById("ratingValue").innerText = "Rating: " + num;

    let stars = document.querySelectorAll(".rating span");
    stars.forEach((star, index) => {
        star.classList.toggle("active", index < num);
    });
}

// Theme toggle
function toggleTheme() {
    let body = document.body;
    body.classList.toggle("dark");
    body.classList.toggle("light");
}

// Form submit
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Feedback Sent Successfully 🚀");
});