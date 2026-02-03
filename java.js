const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let player = {
  x: 50,
  y: 400,
  width: 30,
  height: 30,
  dy: 0,
  jump: false
};

let obstacle = {
  x: 400,
  y: 410,
  width: 30,
  height: 20
};

let gravity = 1;
let speed = 4;
let level = 1;
let score = 0;

function drawPlayer() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacle() {
  ctx.fillStyle = "red";
  ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Player jump
  if (player.jump) {
    player.dy = -15;
    player.jump = false;
  }

  player.dy += gravity;
  player.y += player.dy;

  if (player.y > 400) {
    player.y = 400;
    player.dy = 0;
  }

  // Obstacle move
  obstacle.x -= speed;
  if (obstacle.x < 0) {
    obstacle.x = 400;
    score++;

    // Level system (5 levels)
    if (score % 5 === 0 && level < 5) {
      level++;
      speed += 1;
      document.getElementById("level").innerText = level;
    }
  }

  // Collision
  if (
    player.x < obstacle.x + obstacle.width &&
    player.x + player.width > obstacle.x &&
    player.y < obstacle.y + obstacle.height &&
    player.y + player.height > obstacle.y
  ) {
    alert("Game Over! Level: " + level);
    document.location.reload();
  }

  drawPlayer();
  drawObstacle();
  requestAnimationFrame(update);
}

// Jump control
document.addEventListener("keydown", e => {
  if (e.code === "Space") player.jump = true;
});

canvas.addEventListener("click", () => {
  player.jump = true;
});

update();
