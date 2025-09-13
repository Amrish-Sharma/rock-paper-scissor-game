const userScoreEl = document.getElementById('user-score');
const aiScoreEl = document.getElementById('ai-score');
const userChoiceEl = document.getElementById('user-choice');
const aiChoiceEl = document.getElementById('ai-choice');
const resultEl = document.getElementById('result');

const choices = ['rock', 'paper', 'scissors'];
const choiceImages = {
    rock: '<img src="https://img.icons8.com/ios-filled/100/000000/rock.png" alt="Rock">',
    paper: '<img src="https://img.icons8.com/ios-filled/100/000000/paper.png" alt="Paper">',
    scissors: '<img src="https://img.icons8.com/ios-filled/100/000000/scissors.png" alt="Scissors">'
};

let userScore = 0;
let aiScore = 0;

document.querySelectorAll('.choice-btn').forEach(button => {
    button.addEventListener('click', () => {
        const userChoice = button.dataset.choice;
        const aiChoice = choices[Math.floor(Math.random() * choices.length)];

        userChoiceEl.innerHTML = choiceImages[userChoice];
        aiChoiceEl.innerHTML = choiceImages[aiChoice];

        const result = getWinner(userChoice, aiChoice);

        if (result === 'user') {
            userScore++;
            userScoreEl.textContent = userScore;
            resultEl.textContent = 'You win!';
        } else if (result === 'ai') {
            aiScore++;
            aiScoreEl.textContent = aiScore;
            resultEl.textContent = 'AI wins!';
        } else {
            resultEl.textContent = 'It\'s a draw!';
        }
    });
});

function getWinner(user, ai) {
    if (user === ai) {
        return 'draw';
    }
    if ((user === 'rock' && ai === 'scissors') ||
        (user === 'paper' && ai === 'rock') ||
        (user === 'scissors' && ai === 'paper')) {
        return 'user';
    } else {
        return 'ai';
    }
}
