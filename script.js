const introSection = document.querySelector(".intro-section");
const moodButton = document.querySelector("#moodButton");
moodButton.addEventListener("click", function () {
introSection.classList.toggle("alternate-mood");
});