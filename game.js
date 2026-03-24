// Simple Pong Game Logic in JavaScript

let canvas = document.getElementById('pong');
let context = canvas.getContext('2d');

// Create the pong paddle
let paddleWidth = 10;
let paddleHeight = 100;
let playerPaddle = { x: 0, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight }; 
let opponentPaddle = { x: canvas.width - paddleWidth, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight }; 

// Create the pong ball
let ball = { x: canvas.width / 2, y: canvas.height / 2, radius: 5, speed: 4, direction: { x: 1, y: 1 } };

function draw() {
    // Draw the paddles
    context.fillStyle = 'white';
    context.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);
    context.fillRect(opponentPaddle.x, opponentPaddle.y, opponentPaddle.width, opponentPaddle.height);

    // Draw the ball
    context.beginPath();
    context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    context.fill();
}

function update() {
    // Update the ball position
    ball.x += ball.speed * ball.direction.x;
    ball.y += ball.speed * ball.direction.y;

    // Bounce off top and bottom
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.direction.y *= -1;
    }

    // Paddle collision
    if (ball.x - ball.radius < playerPaddle.x + playerPaddle.width && ball.y > playerPaddle.y && ball.y < playerPaddle.y + playerPaddle.height) {
        ball.direction.x *= -1;
    }
    if (ball.x + ball.radius > opponentPaddle.x && ball.y > opponentPaddle.y && ball.y < opponentPaddle.y + opponentPaddle.height) {
        ball.direction.x *= -1;
    }
}

function gameLoop() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    draw();
    update();
    requestAnimationFrame(gameLoop);
}

canvas.addEventListener('mousemove', function(event) {
    playerPaddle.y = event.clientY - canvas.offsetTop;
});

gameLoop();
