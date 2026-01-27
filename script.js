// Function to navigate to the questions page
function navigateToQuestions() {
    window.location.href = "questions.html";
}

// Function to go back to the home page
function goBack() {
    window.location.href = "index.html";
}

// Questions list
const questions = [
    "Tell me about yourself.",
    "What are your strengths and weaknesses?",
    "Why do you want to work at this company?",
    "Describe a challenging situation and how you handled it.",
    "Where do you see yourself in 5 years?",
    "How do you handle stress and pressure?",
    "Why should we hire you?",
    "What motivates you?"
];

let currentIndex = 0;

// Function to display the next question
function nextQuestion() {
    let questionContainer = document.getElementById("question-container");
    questionContainer.innerHTML = "";

    if (currentIndex < questions.length) {
        let questionText = document.createElement("p");
        questionText.innerText = `❓ ${questions[currentIndex]}`;
        questionContainer.appendChild(questionText);
        currentIndex++;
    } else {
        alert("✅ You have completed all questions! Good job!");
    }
}

// Function to handle answer submission
function submitAnswer() {
    let userAnswer = document.getElementById("user-answer").value;
    let feedback = document.getElementById("feedback");

    if (userAnswer.trim() === "") {
        feedback.innerText = "❌ Please provide an answer before submitting.";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "✅ Answer submitted successfully!";
        feedback.style.color = "green";
        stopWebcam(); // Stop webcam after submission
    }
}

// Function to start the webcam
function startWebcam() {
    let video = document.getElementById("webcam");

    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            video.srcObject = stream;
            document.getElementById("webcam-container").style.display = "block";
        })
        .catch(error => {
            console.error("Error accessing webcam:", error);
        });
}

// Function to stop the webcam
function stopWebcam() {
    let video = document.getElementById("webcam");

    if (video.srcObject) {
        let tracks = video.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
    }

    document.getElementById("webcam-container").style.display = "none";
}

// Initialize first question when page loads
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("question-container")) {
        nextQuestion();
    }
});
