
const introSection = document.querySelector(".intro-section");
const moodButton = document.querySelector("#moodButton");

if (moodButton && introSection) {
    moodButton.addEventListener("click", function () {
        introSection.classList.toggle("alternate-mood");
    });
}

const learnMoreButton = document.querySelector("#learn-more-button");
const extraInformation = document.querySelector("#extra-information");

learnMoreButton.addEventListener("click", function() {

    extraInformation.classList.toggle("hidden");

    if (extraInformation.classList.contains("hidden")) {
        learnMoreButton.textContent = "Learn More";
    } else {
        learnMoreButton.textContent = "Show Less";
    }

    console.log("Learn More button clicked!");
});
