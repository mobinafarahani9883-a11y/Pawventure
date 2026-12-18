const hero = document.getElementById("hero");
const game = document.getElementById("game");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const gameOverEl = document.getElementById("game-over");

let score = 0;
let lives = 3;

let heroX = hero.offsetLeft;

const heroWidth = 130;
const heroHeight = 130;

const items = [];
const itemSpeed = 3;
const moveSpeed = 7;

let movingLeft = false;
let movingRight = false;
let gameRunning = true;

// کنترل کیبورد
document.addEventListener("keydown", (e) => {
    if (["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(e.key)) {
        e.preventDefault();
    }

    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        movingLeft = true;
    }

    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        movingRight = true;
    }
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        movingLeft = false;
    }

    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        movingRight = false;
    }
});

// حرکت گربه
function moveHero() {
    if (movingLeft) {
        heroX -= moveSpeed;
    }

    if (movingRight) {
        heroX += moveSpeed;
    }

    heroX = Math.max(
        0,
        Math.min(heroX, game.clientWidth - heroWidth)
    );

    hero.style.left = heroX + "px";
}

// ایجاد غذا و تله
function createItem() {
    if (!gameRunning) return;

    const type = Math.random() < 0.5 ? "food" : "trap";
    const item = document.createElement("div");

    item.classList.add("item", type);

    const size = type === "food" ? 90 : 100;

    item.style.width = size + "px";
    item.style.height = size + "px";

    const x = Math.random() * (game.clientWidth - size);

    item.style.left = x + "px";
    item.style.top = "-100px";

    game.appendChild(item);

    items.push({
        el: item,
        type: type,
        size: size
    });
}

// حرکت آیتم‌ها و بررسی برخورد
function moveItems() {
    for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];

        let top = it.el.offsetTop + itemSpeed;
        it.el.style.top = top + "px";

        const heroTop = hero.offsetTop;
        const heroBottom = heroTop + heroHeight;
        const heroLeft = heroX;
        const heroRight = heroLeft + heroWidth;

        const itemTop = top;
        const itemBottom = itemTop + it.size;
        const itemLeft = it.el.offsetLeft;
        const itemRight = itemLeft + it.size;

        // تشخیص برخورد
        const collision = !(
            heroRight < itemLeft ||
            heroLeft > itemRight ||
            heroBottom < itemTop ||
            heroTop > itemBottom
        );

        if (collision) {
            if (it.type === "food") {
                score++;
            } else {
                lives--;
            }

            updateScoreLives();

            it.el.remove();
            items.splice(i, 1);
            continue;
        }

        // حذف آیتم خارج شده از صفحه
        if (top > game.clientHeight) {
            it.el.remove();
            items.splice(i, 1);
        }
    }
}

// به روز رسانی امتیاز و جان
function updateScoreLives() {
    scoreEl.textContent = "Score: " + score;
    livesEl.textContent = "Lives: " + lives;

    if (lives <= 0) {
        gameOverEl.style.display = "block";
        gameRunning = false;

        clearInterval(gameLoop);
        clearInterval(itemSpawner);
    }
}

// حلقه اصلی بازی
function gameTick() {
    if (!gameRunning) return;

    moveHero();
    moveItems();
}

// تولید آیتم هر یک ثانیه
const itemSpawner = setInterval(createItem, 1000);

// اجرای حلقه بازی
const gameLoop = setInterval(gameTick, 20);

// نمایش امتیاز اولیه
updateScoreLives();
