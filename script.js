/* ========================= */
/* HOME PAGE JAVASCRIPT */
/* ========================= */

// Explore Now Button

const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function() {

        document.getElementById("about")?.scrollIntoView({
            behavior: "smooth"
        });

    });
}


// Random Space Facts

const factBtn = document.getElementById("factBtn");
const factText = document.getElementById("factText");

const facts = [
    "Jupiter is the largest planet in our solar system.",
    "Neutron stars are incredibly dense.",
    "Saturn has spectacular rings.",
    "The Sun is a star at the center of our solar system.",
    "Neptune is known for its powerful winds."
];

if (factBtn && factText) {

    factBtn.addEventListener("click", function() {

        const randomIndex = Math.floor(Math.random() * facts.length);

        factText.textContent = facts[randomIndex];

    });

}


// Explore More Button

const exploreMoreBtn = document.getElementById("exploreMoreBtn");

if (exploreMoreBtn) {

    exploreMoreBtn.addEventListener("click", function() {

        document.getElementById("discoveries")?.scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* ========================= */
/* SOLAR SYSTEM JAVASCRIPT */
/* ========================= */

// Planet Information Buttons

const planetButtons = document.querySelectorAll(".planet-btn");
const planetInfo = document.getElementById("planetInfo");

if (planetInfo) {

    planetButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const card = button.closest(".planet-card");

            const information = card.getAttribute("data-info");

            planetInfo.textContent = information;

        });

    });

}
/* ===== GALAXY EXPLORE BUTTONS ===== */

const galaxyButtons = document.querySelectorAll(".galaxy-explore");

galaxyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const information = button.getAttribute("data-info");

        alert(information);

    });

});
/* COSMIC WONDERS PAGE */

const wonderButtons = document.querySelectorAll(".wonder-explore");

wonderButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const information = button.getAttribute("data-info");
        alert(information);
    });
});
/* MISSIONS PAGE */

const missionButtons = document.querySelectorAll(".mission-explore");

missionButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const information = button.getAttribute("data-info");
        alert(information);
    });
});
/* QUIZ PAGE */

const quizQuestions = [
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: 1
    },
    {
        question: "Which is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Neptune"],
        answer: 2
    },
    {
        question: "Which star is closest to Earth?",
        options: ["Sirius", "Sun", "Polaris", "Vega"],
        answer: 1
    },
    {
        question: "Which galaxy do we live in?",
        options: ["Andromeda", "Sombrero", "Milky Way", "Whirlpool"],
        answer: 2
    },
    {
        question: "Which telescope launched in 2021?",
        options: ["Hubble", "Kepler", "James Webb", "Spitzer"],
        answer: 2
    }
];

const questionElement = document.getElementById("question");
const optionsContainer = document.querySelector(".quiz-options");
const feedbackElement = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");
const scoreElement = document.getElementById("quiz-score");

if (questionElement && optionsContainer && nextButton && scoreElement) {

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {

        answered = false;

        const current = quizQuestions[currentQuestion];

        questionElement.textContent =
            (currentQuestion + 1) + ". " + current.question;

        optionsContainer.innerHTML = "";

        feedbackElement.textContent = "";

        current.options.forEach(function(option, index) {

            const button = document.createElement("button");

            button.textContent = option;
            button.className = "quiz-option";

            button.addEventListener("click", function() {
                checkAnswer(index, button);
            });

            optionsContainer.appendChild(button);
        });

        nextButton.textContent =
            currentQuestion === quizQuestions.length - 1
            ? "Show Result"
            : "Next Question";

        scoreElement.textContent = "Score: " + score;
    }

    function checkAnswer(selectedIndex, selectedButton) {

        if (answered) return;

        answered = true;

        const correctIndex = quizQuestions[currentQuestion].answer;
        const allButtons = optionsContainer.querySelectorAll("button");

        allButtons.forEach(function(button) {
            button.disabled = true;
        });

        if (selectedIndex === correctIndex) {

            score++;
            selectedButton.classList.add("correct");
            feedbackElement.textContent = "Correct Answer! Great Job!";

        } else {

            selectedButton.classList.add("wrong");
            allButtons[correctIndex].classList.add("correct");

            feedbackElement.textContent =
                "Incorrect! Correct answer: " +
                quizQuestions[currentQuestion].options[correctIndex];
        }

        scoreElement.textContent = "Score: " + score;
    }

    nextButton.addEventListener("click", function() {

        if (!answered) {
            feedbackElement.textContent = "Please select an answer first!";
            return;
        }

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {

            showQuestion();

        } else {

            questionElement.textContent = "Quiz Completed!";

            optionsContainer.innerHTML = "";

            feedbackElement.textContent =
                "You scored " + score + " out of " +
                quizQuestions.length + "!";

            nextButton.textContent = "Play Again";

            scoreElement.textContent =
                score === quizQuestions.length
                ? "Amazing! Perfect Score!"
                : "Keep exploring and try again!";

            nextButton.onclick = function() {
                currentQuestion = 0;
                score = 0;
                nextButton.onclick = null;
                showQuestion();
            };

            nextButton.onclick = function() {
                currentQuestion = 0;
                score = 0;
                nextButton.onclick = null;
                showQuestion();
            };
        }
    });

    showQuestion();
}
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for sharing your feedback!");

        feedbackForm.reset();
    });
}