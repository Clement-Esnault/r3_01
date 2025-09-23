const canvas = document.getElementById('table');
const ctx = canvas.getContext("2d");

const start = document.getElementById("start");
const score = document.getElementById("score");
let sco=0;


let ballX = canvas.width / 2;
let ballY = canvas.height / 2;                // position de la balle (axe des abscisses X)

let paddleX=(canvas.width /2)-12 ;
let paddleY=0;

//const y = canvas.height / 2;     // centrage vertical dans le canvas
let speedX = 2;  
let speedY = 2;               // vitesse de la balle
let rafId;                       // identifiant de la boucle d'animation


let isLeftPressed = false;
let isRightPressed = false;
let perdue = false;

ctx.fillStyle = "orange";
ctx.beginPath();
ctx.arc(ballX, ballY, 15, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = "white";
ctx.beginPath();
ctx.fillRect(paddleX, canvas.height-15,50, 10);
ctx.fill();



function drawBall() {
     // efface l'écran
    ctx.fillStyle = "orange";
    //dessin de la balle
    ctx.beginPath();
    ctx.arc(ballX, ballY, 15, 0, Math.PI * 2);
    ctx.fill();
}

function drawPaddle() {
    
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.fillRect(paddleX, canvas.height-15,50, 10);
    ctx.fill();
}

function update() {
    ballX += speedX;
    ballY += speedY;
    if (ballX > canvas.width-15 ){ speedX*=-1;}
   
    if (ballX < 15){ speedX*=-1;}

    if (ballY > canvas.height-15 ){ perdue=true;} //speedY*=-1;
   
    if (ballY < 15){ speedY*=-1;}

    if (ballY + 15 >= canvas.height - 15 && ballX >= paddleX && ballX <= paddleX + 50) {
        speedY *= -1; 
        sco += 1;
        score.textContent="score " + sco;
    }

    if (isLeftPressed && paddleX > 0) {
        paddleX -= 3;
    }

    if (isRightPressed && paddleX < canvas.width - 25) {
        paddleX += 3;
    }

    
}

function loop() {
    update();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBall();
    drawPaddle();
    rafId = requestAnimationFrame(loop); // planifie la prochaine frame
    if(perdue==true){cancelAnimationFrame(rafId);}
}

// démarrer l'animation
start.addEventListener('click', ()=>{
    //il faut refresh la page, la il accelere juste le truc
    loop();
})


document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
        isLeftPressed = true;
    } 
    if (event.key === 'ArrowRight') {
        isRightPressed = true;
    }
});

document.addEventListener('keyup', function (event) {
    if (event.key === 'ArrowLeft') {
        isLeftPressed = false;
    }  
    if (event.key === 'ArrowRight') {
        isRightPressed = false;
    }
});




























/*const gauche = document.getElementById("gauche");
const droite = document.getElementById("droite");
const start = document.getElementById("start");

let ball;
let tableau;

document.addEventListener("DOMContentLoaded", () =>{
    initGame();
});

start.addEventListener('click', () =>{
    ball.remove();
    tableau.remove();
    initGame();
    ballMoving();
})

function initGame(){
    ball = createBall();
    ball.classList.add("ball");

    tableau = createTableau();
    tableau.classList.add("paddle"); 

    table.appendChild(ball);
    table.appendChild(tableau);


}

function createBall(){
    const ball = document.createElement("div");
    ball.style.width = "15px";
    ball.style.height = "15px";
    ball.style.borderRadius = "50%";
    ball.style.backgroundColor = "white";
    ball.style.position = "absolute";
    ball.style.left = "50%";
    ball.style.top = "50%";
    return ball;
}

function createTableau(){
    const tableau = document.createElement("div");
    tableau.style.width = "80px";
    tableau.style.height = "10px";
    tableau.style.backgroundColor = "gray"; 
    tableau.style.position = "absolute";
    tableau.style.bottom = "10px"; 
    tableau.style.left = "50%";
    tableau.style.transform = "translateX(-50%)";
    return tableau;
}

gauche.addEventListener('click', () =>{
    const currentLeft = parseInt(tableau.style.left || "50");
    const newLeft = currentLeft - 5; 

    function slide(){

    }

    if (newLeft >= 5) {
        tableau.style.left = newLeft + "%";
    }
    
});

droite.addEventListener('click', () =>{
   
    const currentLeft = parseInt(tableau.style.left || "50");
    const newLeft = currentLeft + 5;

     function move(){
    if (newLeft <= 95) {
        tableau.style.left = newLeft + "%";
    }
    animationId = requestAnimationFrame(move)
    return;}
    let animationId=requestAnimationFrame(move);
});



function ballMoving(){
    let ballX = ball.offsetLeft;
    let ballY = ball.offsetTop;

    let velocityX = 2; 
    let velocityY = -2; 
    const tableRect = table.getBoundingClientRect();
    const ballSize = 15;
    
    function move() {
        ballX += velocityX;
        ballY += velocityY;

        if (ballX <= 0 || ballX + ballSize >= table.clientWidth) {
            velocityX *= -1;
        }

        if (ballY <= 0) {
            velocityY *= -1;
        }

        if (ballY + ballSize >= table.clientHeight) {
            cancelAnimationFrame(animationId);
            alert("Game Over");
            return;
        }

        if(ballY + ballSize)

        ball.style.left = ballX + "px";
        ball.style.top = ballY + "px";

        animationId = requestAnimationFrame(move);
    }

    let animationId = requestAnimationFrame(move);

}*/