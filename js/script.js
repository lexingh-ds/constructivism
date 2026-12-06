
const animationButton = document.querySelector("#animation-toggle");
const heroArt = document.querySelector(".hero-art");

if (animationButton && heroArt) {
    animationButton.addEventListener("click", function () {
        heroArt.classList.toggle("paused");

        if (heroArt.classList.contains("paused")) {
            animationButton.textContent = "Resume Animation";
        } else {
            animationButton.textContent = "Pause Animation";
        }
    });
}

const rotationSlider = document.querySelector("#rotation-slider");
const demoRectangle = document.querySelector("#demo-rectangle");
const rotationValue = document.querySelector("#rotation-value");
const rotationReset = document.querySelector("#rotation-reset");

if (rotationSlider && demoRectangle && rotationValue && rotationReset) {

    function updateRotation() {
        demoRectangle.style.transform =
            "rotate(" + rotationSlider.value + "deg)";

        rotationValue.textContent = rotationSlider.value + "°";
    }

    rotationSlider.addEventListener("input", updateRotation);

    rotationReset.addEventListener("click", function () {
        rotationSlider.value = -25;
        updateRotation();
    });

    updateRotation();
}

const movementToggle = document.querySelector("#movement-toggle");
const movementArt = document.querySelector("#movement-art");
const movementCaption = document.querySelector("#movement-caption");
const movementHeading = document.querySelector("#movement-heading");
const movementDescription = document.querySelector("#movement-description");

if (movementToggle && movementArt && movementCaption &&
    movementHeading && movementDescription) {

    movementToggle.addEventListener("click", function () {

        movementArt.classList.toggle("asymmetrical");

        if (movementArt.classList.contains("asymmetrical")) {
            movementToggle.textContent = "Switch to Symmetrical";
            movementCaption.textContent = "Asymmetrical Composition";
            movementHeading.textContent = "Dynamic Movement";
            movementDescription.textContent =
                "Diagonal orientations and uneven placement guide the eye across the composition.";
        } else {
            movementToggle.textContent = "Switch to Asymmetrical";
            movementCaption.textContent = "Symmetrical Composition";
            movementHeading.textContent = "Stable Balance";
            movementDescription.textContent =
                "Centered elements and mirrored arrangements create stability and order.";
        }

    });
}

const filterButtons = document.querySelectorAll(".filter-button");
const artworkCards = document.querySelectorAll(".artwork-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (filterButton) {
            filterButton.classList.remove("active");
            filterButton.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        artworkCards.forEach(function (artwork) {
            if (
                selectedCategory === "all" ||
                artwork.dataset.category === selectedCategory
            ) {
                artwork.hidden = false;
            } else {
                artwork.hidden = true;
            }
        });
    });
});