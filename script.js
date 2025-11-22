const board = document.querySelector('.board');
const startBtn = document.querySelector('.start-btn');
const restartBtn = document.querySelector('.restart-btn');

const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');

const highScoreEl = document.querySelector('#high-score');
const currentScoreEl = document.querySelector('#score');
const timeEl = document.querySelector('#time');
const blockHeight = 30;
const blockWidth = 30;

const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = '00:00';

let direction = 'right';

let intervalId = null;
let timerId = null;

// , { x: 1, y: 4 }, { x: 1, y: 5 }
let blocks = [];
let snake = [{ x: 1, y: 3 }];
let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
}

highScoreEl.innerHTML = highScore;
currentScoreEl.innerHTML = score;
timeEl.innerHTML = time;




restartBtn.addEventListener('click', () => {
    score = 0;
    time = '00:00'
    currentScoreEl.innerHTML = score;
     timeEl.innerHTML = time;
    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('snake');
    });
    modal.style.display = 'none';
    snake = [{ x: 1, y: 3 }];
    direction = 'right';
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    }
    if (intervalId) {
        clearInterval(intervalId);
    }

     if (timerId) {
        clearInterval(timerId);
    }
    intervalId = setInterval(() => {
        render()
    }, 300)
     // ✅ Restart timer
    timerId = setInterval(() => {
        let [mins, secs] = time.split(':').map(Number);

        if (secs === 59) {
            mins += 1;
            secs = 0;
        } else {
            secs += 1;
        }

        time = `${mins}:${secs < 10 ? "0"+secs : secs}`;
        timeEl.innerHTML = time;
    }, 1000);
})
startBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    if (intervalId) {
        clearInterval(intervalId);
    }
    intervalId = setInterval(() => {
        render()
    }, 300)

    timerId = setInterval(() => {
        let [mins, secs] = time.split(':').map(Number);

        if (secs == 59) {
            mins += 1;
            secs = 0;
        } else {
            secs += 1;
        }
        time = `${mins}:${secs}`;
        timeEl.innerHTML = time;
    }, 1000)
})




for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food');

    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        localStorage.setItem('highScore', highScore);
        modal.style.display = 'flex';
        startGameModal.style.display = 'none';
        gameOverModal.style.display = 'flex';
        if (timerId) { clearInterval(timerId); }
        clearInterval(intervalId);
        return;
    }

    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            // Game over


            localStorage.setItem('highScore', highScore);
            modal.style.display = 'flex';
            startGameModal.style.display = 'none';
            gameOverModal.style.display = 'flex';

            clearInterval(intervalId);
            clearInterval(timerId);

            return;
        }
    }

    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            localStorage.setItem('highScore', highScore);
            modal.style.display = 'flex';
            startGameModal.style.display = 'none';
            gameOverModal.style.display = 'flex';

            clearInterval(intervalId);
            return;
        }
    }


    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');

        snake.unshift(head);

        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        }
        blocks[`${food.x}-${food.y}`].classList.add('food');
        score += 1
        currentScoreEl.innerHTML = score;
        if (score > highScore) {
            highScore = score;
            highScoreEl.innerHTML = highScore;
        }
    }

    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('snake');

    });
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('snake');
    })
}



addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && direction !== "down") {
        direction = 'up';

    } else if (e.key === 'ArrowDown' && direction !== "up") {
        direction = 'down';

    } else if (e.key === 'ArrowLeft' && direction !== "right") {
        direction = 'left';

    } else if (e.key === 'ArrowRight' && direction !== "left") {
        direction = 'right';

    }
})