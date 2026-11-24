const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const GRID_SIZE = 20;
let CELL_SIZE;

// 在初始化时计算单元格尺寸
function initGame() {
    canvas.width = 600;
    canvas.height = 600;
    CELL_SIZE = canvas.width / GRID_SIZE;
    
    // 初始化全局变量
    snake = [{x: 10, y: 10}];
    food = generateFood();
    dx = 0;
    dy = 0;
    score = 0;
// 全局变量声明
let snake;
let food;
let dx;
let dy;
let score;
let isGameStarted = false;
let gameLoop;

// 添加开始按钮事件监听
document.getElementById('startBtn').addEventListener('click', () => {
    isGameStarted = true;
});

const FOOD_TYPES = [
  { color: '#FF4444', score: 10 },
  { color: '#FFD700', score: 30 },
  { color: '#7B68EE', score: 50 }
];

let currentFoodType = 0;

function generateFood() {
  while (true) {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
      type: Math.floor(Math.random() * FOOD_TYPES.length)
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      currentFoodType = newFood.type;
      return newFood;
    }
  }
}

// 在initGame中添加主题切换事件
// 删除重复的initGame定义

// 修改checkCollision添加边界检查
function checkCollision(head) {
    return head.x < 0 || head.x >= GRID_SIZE || 
           head.y < 0 || head.y >= GRID_SIZE ||
           snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y);
}

function changeDirection(e) {
    const keyPressed = e.key;
    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (!isGameStarted) return;

    if (keyPressed === 'ArrowLeft' && !goingRight) {
        dx = -1;
        dy = 0;
    }
    if (keyPressed === 'ArrowUp' && !goingDown) {
        dx = 0;
        dy = -1;
    }
    if (keyPressed === 'ArrowRight' && !goingLeft) {
        dx = 1;
        dy = 0;
    }
    if (keyPressed === 'ArrowDown' && !goingUp) {
        dx = 0;
        dy = 1;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制食物
    ctx.fillStyle = FOOD_TYPES[food.type].color;
    ctx.fillRect(food.x * CELL_SIZE, food.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);

    // 绘制蛇身
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#4CAF50' : '#45a049';
        ctx.fillRect(segment.x * CELL_SIZE, segment.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
    });
}

function gameOver() {
    clearInterval(gameLoop);
    alert(`游戏结束！得分：${score}`);
    resetGame();
}

function resetGame() {
    clearInterval(gameLoop);
    snake = [{x: 10, y: 10}];
    food = generateFood();
    dx = 0;
    dy = 0;
    score = 0;
    isGameStarted = false;
    document.getElementById('score').textContent = '0';
    
    // 启动游戏循环
    gameLoop = setInterval(() => {
        if (isGameStarted) {
            const head = {x: snake[0].x + dx, y: snake[0].y + dy};
            if (checkCollision(head)) {
                gameOver();
                return;
            }
            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
                score += FOOD_TYPES[food.type].score;
                food = generateFood();
            } else {
                snake.pop();
            }
            draw();
        }
    }, 200);
    draw();
    // 重置时清除方向状态
    window.removeEventListener('keydown', changeDirection);
    window.addEventListener('keydown', changeDirection);
}

// 初始化游戏
initGame();
resetGame();
}