// ===============================
// LAB ASSIGNMENT 4 – QUIZ GAME
// ===============================

// 1. Array of Questions
const quizQuestions = [
    { question: "What is the capital of India?", answer: "delhi" },
    { question: "Who is known as the father of nation in India?", answer: "Mahatma Gandhi" },
    { question: "which planet is known as res planet?", answer: "Mars" },
    { question: "Who wrote Nationai Anthem of INDIA?", answer: "Rabindranath Tagore" },
    { question: "Who discovered gravity?", answer: "Sir issac Newton" }
];

// 2. Function to Run the Quiz
function runQuiz() {

    // 3. Score Variable
    let score = 0;

    // 4. Loop Through All Questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Ask Question Using Prompt
        let userInput = prompt(quizQuestions[i].question);

        // If user cancels prompt, skip
        if (!userInput) {
            alert("No answer entered! Moving to next question.");
            continue;
        }

        // 6. Normalize Input
        userInput = userInput.toLowerCase().trim();

        // 7. Check Answer
        if (userInput === quizQuestions[i].answer) {
            score++;
            // 8. Immediate Feedback
            alert("Correct!");
        } else {
            alert("Wrong!\nCorrect Answer: " + quizQuestions[i].answer);
        }
    }

    // 9. Final Score Alert (Expected Output Style)
    alert(
        "Quiz Completed!\n" +
        "Your Final Score: " + score + " / " + quizQuestions.length
    );
}

// 10. Run Quiz
runQuiz();