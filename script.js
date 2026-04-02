const gameBoard = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');

let score = 0;
let timeLeft = 30;
let timer = null;
let gameActive = false;

// 타겟(공) 생성 함수
function createTarget() {
    if (!gameActive) return;

    // 기존 타겟 제거
    gameBoard.innerHTML = '';

    const target = document.createElement('div');
    target.classList.add('target');

    // 보드 크기 내에서 무작위 위치 계산 (공 크기 40px 제외)
    const maxX = gameBoard.clientWidth - 40;
    const maxY = gameBoard.clientHeight - 40;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    target.style.left = `${randomX}px`;
    target.style.top = `${randomY}px`;

    // 타겟 클릭 이벤트
    target.addEventListener('click', (e) => {
        e.stopPropagation(); // 보드 클릭 이벤트 방지
        score++;
        scoreDisplay.textContent = score;
        createTarget(); // 클릭 성공 시 즉시 새로운 위치로 이동
    });

    gameBoard.appendChild(target);
}

// 게임 시작 함수
function startGame() {
    if (gameActive) return;

    // 초기화
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    gameActive = true;
    startBtn.disabled = true;
    startBtn.style.opacity = '0.5';

    createTarget();

    // 타이머 작동
    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// 게임 종료 함수
function endGame() {
    gameActive = false;
    clearInterval(timer);
    gameBoard.innerHTML = '';
    alert(`게임 종료! 최종 점수: ${score}점`);
    startBtn.disabled = false;
    startBtn.style.opacity = '1';
}

startBtn.addEventListener('click', startGame);