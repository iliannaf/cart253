/**
 * Mini Games
 * Ilianna Faoro
 *
 * 5 mini games that the user can choose from:
 * 
 * Game 1: Starry Sky - Creating constellations
 * (Made using a past prototype of mine)
 * 
 * Game 2: Bee Hockey - A bee themed game of hockey
 * (Made using a past prototype of mine that was based on code by Pippin Barr)
 * 
 * Game 3: Astral TicTacToe - An astral themed game of TicTacToe
 * 
 * Game 4: This Platformer is Bananas! - A platformer involving a monkey collecting bananas
 * 
 * Game 5: Grizzly Maze - Help a bear get to its pot of honey
 */

"use strict";

// VARIABLES

// Main Page
let canvasW = 1200;
let canvasH = 700;
let currentPage = "menu";
const menuButton = {
  size: 110,
  hoverSize: 125,
  y: canvasH * 0.8,
  x1: canvasW * 0.1,
  x2: canvasW * 0.3,
  x3: canvasW * 0.5,
  x4: canvasW * 0.7,
  x5: canvasW * 0.9,
};

// Game 1
let numStars = 130;
let stars = [];
let constellations = [];
let currentConstellation = [];
let lastStar = undefined;

// Game 2
const puck = {
  x: canvasW / 2,
  y: canvasH / 2,
  size: 55,
  fill: "black",
  speedX: 0,
  speedY: 0,
  friction: 0.98,
};

const game2player1 = {
  x: canvasW * 0.75,
  y: canvasH * 0.5,
  size: 75,
  fill: "red",
};

const game2player2 = {
  x: canvasW * 0.25,
  y: canvasH * 0.5,
  size: 75,
  fill: "blue",
};

const game2target = {
  x: canvasW * 0.999,
  y: canvasH * 0.5,
  size: 155,
  fill: "maroon",
};

const game2target2 = {
  x: canvasW * 0.001,
  y: canvasH * 0.5,
  size: 155,
  fill: "navy",
};

let blueUp = false;
let blueDown = false;
let blueLeft = false;
let blueRight = false;

let redUp = false;
let redDown = false;
let redLeft = false;
let redRight = false;

let game2score1;
let game2score2;

// Game 3
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

let currentPlayer = "X";
let game3winner = "";
let game3gameOver = false;

let boardSize = 400;
let cellSize = boardSize / 3;
let boardX = canvasW / 2 - boardSize / 2;
let boardY = canvasH / 2 - boardSize / 2;

// Game 4
const monkey = {
  x: 80,
  y: 520,
  w: 45,
  h: 60,
  speed: 5,
  velocityY: 0,
  gravity: 0.6,
  jumpPower: -11,
  onGround: false,
};

let game4score = 0;
let game4won = false;
let game4bananas = [];
const game4floor = 680;

let game4platforms = [
  { x: 40, y: 590, w: 200, h: 20 },
  { x: 330, y: 510, w: 190, h: 20 },
  { x: 620, y: 450, w: 160, h: 20 },
  { x: 930, y: 510, w: 100, h: 20 },
  { x: 1100, y: 420, w: 100, h: 20 },
  { x: 400, y: 360, w: 150, h: 20 },
  { x: 200, y: 275, w: 150, h: 20 },
  { x: 50, y: 190, w: 100, h: 20 },
  { x: 220, y: 110, w: 100, h: 20 },
];

function resetGame4() {
  monkey.x = 80;
  monkey.y = 520;
  monkey.velocityY = 0;
  monkey.onGround = false;

  game4score = 0;
  game4won = false;

  game4bananas = [
    { x: 200, y: 555, collected: false },
    { x: 420, y: 475, collected: false },
    { x: 690, y: 395, collected: false },
    { x: 975, y: 315, collected: false },
    { x: 1150, y: 385, collected: false },
    { x: 650, y: 235, collected: false },
    { x: 380, y: 155, collected: false },
    { x: 100, y: 75, collected: false },
    { x: 260, y: 75, collected: false },
    { x: 100, y: 375, collected: false },
  ];
}

// Game 5
const bear = {
  x: 1,
  y: 1,
}

const maze = {
  x: 150,
  y: 90,
  size: 60,
}

let game5won = false;
let game5maze = [
  "###############",
  "#S....#.......#",
  "#.##..#.#####.#",
  "#.#...#.....#.#",
  "#.#.#######.#.#",
  "#.#.........#.#",
  "#.#########...#",
  "#...........#H#",
  "###############",
];

// SET UP
function setup() {
  createCanvas(canvasW, canvasH);
  // Game 1
  createStars();
  // Game 2
  game2score1 = 0;
  game2score2 = 0;
  // Game 4
  resetGame4();
}

// functions for each game page

// MENU

function menuPage() {
  background("lightblue");
  fill("slategray");
  stroke("slategray");
  strokeWeight(7);
  line(canvasW * 0.375, canvasH * 0.22, canvasW * 0.625, canvasH * 0.22);
  noStroke();
  rect(0, 0, canvasW, canvasH * 0.04);
  rect(0, canvasH - canvasH * 0.04, canvasW, canvasH * 0.04);

  // write instructions
  textAlign(CENTER, CENTER);
  textSize(45);
  fill(0);
  text("Mini Games", canvasW / 2, canvasH * 0.17);
  textSize(25);
  text("Pick a game by clicking on a button.", canvasW / 2, canvasH * 0.38);
  text(
    "Once you're in a game, press H to get back to the home menu.",
    canvasW / 2,
    canvasH * 0.45,
  );

  // make buttons to start games

  // Button 1
  push();
  fill(34, 39, 92);
  noStroke();
  circle(menuButton.x1, menuButton.y, menuButton.size);

  fill("white");
  circle(menuButton.x1 - 35, menuButton.y - 25, 4);
  circle(menuButton.x1 - 10, menuButton.y - 40, 4);
  circle(menuButton.x1 + 25, menuButton.y - 30, 4);
  circle(menuButton.x1 + 40, menuButton.y + 5, 4);
  circle(menuButton.x1 + 10, menuButton.y + 15, 4);
  circle(menuButton.x1 - 30, menuButton.y + 30, 4);
  circle(menuButton.x1 + 25, menuButton.y + 40, 4);
  circle(menuButton.x1 - 5, menuButton.y + 45, 4);
  circle(menuButton.x1 - 42, menuButton.y - 5, 4);
  circle(menuButton.x1 + 5, menuButton.y - 5, 4);
  pop();

  // Button 2
  push();
  fill("green");
  circle(menuButton.x2, menuButton.y, menuButton.size);
  translate(menuButton.x2, menuButton.y + 5);
  scale(1);

  // Wings
  fill("lightblue");
  stroke("black");
  ellipse(-15, -25, 22, 30);
  ellipse(15, -25, 22, 30);

  // body
  fill("gold");
  ellipse(0, 0, 65, 55);

  // stripes
  stroke("black");
  strokeWeight(7);
  line(-10, -23, -10, 23);
  line(10, -23, 10, 23);

  // Eyes
  strokeWeight(2);
  fill("black");
  circle(-10, -5, 5);
  circle(10, -5, 5);
  pop();

  // Button 3
  push();
  fill("thistle");
  circle(menuButton.x3, menuButton.y, menuButton.size);
  translate(menuButton.x3, menuButton.y);
  scale(0.7);
  drawSun(-30, 0);
  drawMoon(30, 0);
  pop();

  // Button 4
  push();
  fill("plum");
  circle(menuButton.x4, menuButton.y, menuButton.size);
  translate(menuButton.x4 - 10, menuButton.y - 10);
  scale(1.6);
 drawBanana(0, 0);
 pop();

 // Button 5
 push();
 fill("lightyellow");
 circle(menuButton.x5, menuButton.y, menuButton.size);
 translate(menuButton.x5, menuButton.y);
 scale(1.5);
 drawHoney(0, 0);
 pop();
 }

// GAME 1
function game1Page() {
  background(34, 39, 92);

  // instructions
  push();
  fill("white");
  rect(0, 0, canvasW, 30);
  fill("black");
  textSize(16);
  textAlign(CENTER);
  text(
    "Click on stars to create constellations. Press N to start a new constellation. Press H to go back to the home menu / restart the game.",
    canvasW / 2,
    18,
  );
  pop();

  // draw lines for star connections
  push();
  stroke(150, 180, 255);
  strokeWeight(1);

  for (let c = 0; c < constellations.length; c++) {
    for (let i = 0; i < constellations[c].length; i++) {
      let a = constellations[c][i][0];
      let b = constellations[c][i][1];

      line(stars[a][0], stars[a][1], stars[b][0], stars[b][1]);
    }
  }
  pop();

  push();
  stroke(150, 180, 255);
  strokeWeight(1);

  for (let i = 0; i < currentConstellation.length; i++) {
    let a = currentConstellation[i][0];
    let b = currentConstellation[i][1];

    line(stars[a][0], stars[a][1], stars[b][0], stars[b][1]);
  }
  pop();

  // draw stars
  noStroke();
  fill(255);

  for (let i = 0; i < stars.length; i++) {
    circle(stars[i][0], stars[i][1], 4);
  }
}

function createStars() {
  stars = [];

  for (let i = 0; i < numStars; i++) {
    stars[i] = [random(canvasW), random(30, canvasH)];
  }
}

function startGame1() {
  constellations = [];
  currentConstellation = [];
  lastStar = undefined;
  createStars();
  currentPage = "game1";
}

// GAME 2
function game2Page() {
  background(178, 230, 163);

  // Draw the rink
  push();
  stroke("green");
  strokeWeight(2);
  line(canvasW / 2, 0, canvasW / 2, canvasH);

  noFill();
  stroke("green");
  ellipse(canvasW / 2, canvasH / 2, 300);
  pop();

  game2instructions();

  if (game2score1 < 5 && game2score2 < 5) {
    // BLUE PLAYER
    if (blueUp) game2player2.y -= 5;
    if (blueDown) game2player2.y += 5;
    if (blueLeft) game2player2.x -= 5;
    if (blueRight) game2player2.x += 5;

    // RED PLAYER
    if (redUp) game2player1.y -= 5;
    if (redDown) game2player1.y += 5;
    if (redLeft) game2player1.x -= 5;
    if (redRight) game2player1.x += 5;
  }

  playerHitsPuck(game2player1);
  playerHitsPuck(game2player2);
  movePuck();
  drawGame2Player1();
  drawGame2Player2();
  constrainPlayersGame2();
  drawPuck();
  drawTarget();
  drawTarget2();
  game2checkGoal();
  game2checkGoal2();
  game2win();
}

// Game 3

function game3Page() {
  background("thistle");

  // Instructions
  textAlign(CENTER, CENTER);
  fill("black");
  textSize(25);

  // if (game3winner !== "") {
  //   text(game3winner + " wins!", canvasW / 2, canvasH * 0.1);
  if (game3winner === "X") {
    text("Sun wins!", canvasW / 2, canvasH * 0.1);
  } else if (game3winner === "O") {
    text("Moon wins!", canvasW / 2, canvasH * 0.1);
  } else if (game3gameOver) {
    text("Tied", canvasW / 2, canvasH * 0.1);
  } else {
    // text("Player " + currentPlayer + "'s turn", canvasW / 2, canvasH * 0.1);
    if (currentPlayer === "X") {
      text("Sun's turn!", canvasW / 2, canvasH * 0.1);
    } else {
      text("Moon's turn!", canvasW / 2, canvasH * 0.1);
    }
  }

  // Draw grid
  stroke("black");
  strokeWeight(5);

  for (let i = 1; i < 3; i++) {
    line(
      boardX + i * cellSize,
      boardY,
      boardX + i * cellSize,
      boardY + boardSize,
    );

    line(
      boardX,
      boardY + i * cellSize,
      boardX + boardSize,
      boardY + i * cellSize,
    );
  }

  // Draw sun and moon
  textSize(75);
  textAlign(CENTER, CENTER);
  noStroke();

  // Draw suns and moons
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      // Find the centre of each square
      let x = boardX + col * cellSize + cellSize / 2;
      let y = boardY + row * cellSize + cellSize / 2;

      // Draw the correct symbol
      if (board[row][col] === "X") {
        drawSun(x, y);
      } else if (board[row][col] === "O") {
        drawMoon(x, y);
      }
    }
  }

  // Instructions at bottom
  fill("black");
  textSize(20);
  text(
    "Click a square to play. Press SPACE to restart.",
    canvasW / 2,
    canvasH * 0.9,
  );
}

// Game 4

function game4Page() {
  background("skyblue");

  // Instructions
  fill("black");
  textAlign(CENTER);
  textSize(18);
  text("Use ARROWS to move. Press SPACE to jump.", canvasW / 2, 30);

  // Score
  textSize(25);
  text("Bananas: " + game4score + " / 10", canvasW / 2, 75);

  if (!game4won) {
    moveMonkey();
  }

  // Draw platforms
  for (let i = 0; i < game4platforms.length; i++) {
    let p = game4platforms[i];

    fill("saddlebrown");
    strokeWeight(2);
    rect(p.x, p.y, p.w, p.h);

    noStroke();
    fill("forestgreen");
    rect(p.x, p.y, p.w, 7);
  }

  // Draw bananas
  for (let i = 0; i < game4bananas.length; i++) {
    if (!game4bananas[i].collected) {
      drawBanana(game4bananas[i].x, game4bananas[i].y);
    }
  }

  // Draw monkey
  drawMonkey();

  // Draw floor
  noStroke();
  fill("darkgreen");
  rect(0, game4floor, canvasW, canvasH - game4floor);
  // Text
  fill("white");
  textSize(15);
  text("Don't touch the ground!", canvasW / 2, game4floor + 12);

  // Win message
  if (game4won) {
    fill(0, 0, 0, 180);
    rect(0, 0, canvasW, canvasH);
    fill("yellow");
    textSize(55);
    text("YOU WIN!", canvasW / 2, canvasH / 2 - 30);
    fill("white");
    textSize(25);
    text("Press SPACE to play again.", canvasW / 2, canvasH / 2 + 75);
  }
}

// Game 5

function game5Page() {
  background("lightyellow");
  moveBear();

  // Title
  fill("saddlebrown");
  textAlign(CENTER);
  textSize(35);
  text("Grizzly Maze!", canvasW / 2, 40);

  textSize(18);
  fill("black");
  text("Help Bear get to the honey. Use ARROWS to move.", canvasW / 2, 72);

  // Draw maze
  for (let row = 0; row < game5maze.length; row++) {
    for (let col = 0; col < game5maze[row].length; col++) {

      let x = maze.x + col * maze.size;
      let y = maze.y + row * maze.size;

      fill("wheat");
      noStroke();
      rect(x, y, maze.size, maze.size);

      if (game5maze[row][col] === "#") {
        fill("brown");
        rect(x, y, maze.size, maze.size);
      }
    }
  }

  // Draw bear
  drawBear(
    maze.x + bear.x * maze.size + 30,
    maze.y + bear.y * maze.size + 30
  );

  // Draw honey
  drawHoney(
    maze.x + 13 * maze.size + 30,
    maze.y + 7 * maze.size + 30
  );

  // Winning screen
  if (game5won) {
    fill(0, 0, 0, 180);
    rect(0, 0, canvasW, canvasH);

    fill("yellow");
    textSize(50);
    text("YOU WIN!", canvasW / 2, canvasH / 2);

    fill("white");
    textSize(25);
    text("Press SPACE to play again!", canvasW / 2, canvasH / 2 + 60);
  }
}

// determine which page will be on screen
function draw() {
  if (currentPage === "menu") {
    menuPage();
  } else if (currentPage === "game1") {
    game1Page();
  } else if (currentPage === "game2") {
    game2Page();
  } else if (currentPage === "game3") {
    game3Page();
  } else if (currentPage === "game4") {
    game4Page();
  } else if (currentPage === "game5") {
    game5Page();
  }
}

// click buttons to start games
function mousePressed() {
  if (currentPage === "menu") {
    if (
      dist(mouseX, mouseY, menuButton.x1, menuButton.y) <
      menuButton.size / 2
    ) {
      startGame1();
    } else if (
      dist(mouseX, mouseY, menuButton.x2, menuButton.y) <
      menuButton.size / 2
    ) {
      currentPage = "game2";
    } else if (
      dist(mouseX, mouseY, menuButton.x3, menuButton.y) <
      menuButton.size / 2
    ) {
      currentPage = "game3";
    } else if (
      dist(mouseX, mouseY, menuButton.x4, menuButton.y) <
      menuButton.size / 2
    ) {
      resetGame4();
      currentPage = "game4";
    } else if (
      dist(mouseX, mouseY, menuButton.x5, menuButton.y) <
      menuButton.size / 2
    ) {
      resetGame5();
      currentPage = "game5";
    }
  }

  // GAME 1 constellations using the mouse
  else if (currentPage === "game1") {
    for (let i = 0; i < stars.length; i++) {
      let d = dist(mouseX, mouseY, stars[i][0], stars[i][1]);

      if (d < 7) {
        if (lastStar !== i) {
          if (lastStar !== undefined) {
            currentConstellation.push([lastStar, i]);
          }

          lastStar = i;
        }

        break;
      }
    }
  } else if (currentPage === "game3") {
    game3mousePressed();
  }
}

// press keys to do different things
function keyPressed() {
  // Return home with H
  if (key === "h" || key === "H") {
    currentPage = "menu";
    resetGame2();
    game2score1 = 0;
    game2score2 = 0;
    restartGame3();
  }

  // Start a new constellation with N
  if (key === "n" || key === "N") {
    if (currentPage === "game1") {
      // Stop the current constellation
      if (currentConstellation.length > 0) {
        constellations.push(currentConstellation);
      }

      // Start a new constellation
      currentConstellation = [];
      lastStar = undefined;
    }
  }

  // Restart Game 2
  if (key === " " && currentPage === "game2") {
    if (game2score1 >= 5 || game2score2 >= 5) {
      game2score1 = 0;
      game2score2 = 0;

      resetGame2();
    }
  }

  // Restart Game 3
  if (key === " " && currentPage === "game3") {
    restartGame3();
  }
  
  // Restart  / Jump Game 4
  if (currentPage === "game4" && key === " ") {
    if (game4won) {
      resetGame4();
    } else if (monkey.onGround) {
      monkey.velocityY = monkey.jumpPower;
      monkey.onGround = false;
    }
  }

  // Game 5
  if (currentPage === "game5" && key === " " && game5won) {
    resetGame5();
  }
}

// GAME 2
function game2instructions() {
  fill("black");
  textSize(18);
  text("Blue Team:", canvasW * 0.06, canvasH * 0.05);
  text(game2score1, canvasW * 0.11, canvasH * 0.05);
  text("WASD to move", canvasW * 0.07, canvasH * 0.088);
  text("Red Team:", canvasW * 0.924, canvasH * 0.05);
  text(game2score2, canvasW * 0.97, canvasH * 0.05);
  text("IJKL to move", canvasW * 0.931, canvasH * 0.088);
}

// function drawGame2Player1() {
//   push();
//   noStroke();
//   fill(game2player1.fill);
//   ellipse(game2player1.x, game2player1.y, game2player1.size);
//   pop();
// }

function drawGame2Player1() {
  push();
  translate(game2player1.x, game2player1.y);

  // Wings
  fill("salmon");
  stroke("black");
  ellipse(-15, -25, 22, 30);
  ellipse(15, -25, 22, 30);

  // Body
  fill("gold");
  ellipse(0, 0, 65, 55);

  // Black stripes
  stroke("black");
  strokeWeight(7);
  line(-10, -23, -10, 23);
  line(10, -23, 10, 23);

  // Eyes
  strokeWeight(2);
  fill("black");
  circle(-10, -5, 5);
  circle(10, -5, 5);

  pop();
}

// function drawGame2Player2() {
//   push();
//   noStroke();
//   fill(game2player2.fill);
//   ellipse(game2player2.x, game2player2.y, game2player2.size);
//   pop();
// }

function drawGame2Player2() {
  push();
  translate(game2player2.x, game2player2.y);

  // Wings
  fill("lightblue");
  stroke("black");
  ellipse(-15, -25, 22, 30);
  ellipse(15, -25, 22, 30);

  // Body
  fill("gold");
  ellipse(0, 0, 65, 55);

  // Black stripes
  stroke("black");
  strokeWeight(7);
  line(-10, -23, -10, 23);
  line(10, -23, 10, 23);

  // Eyes
  strokeWeight(2);
  fill("black");
  circle(-10, -5, 5);
  circle(10, -5, 5);

  pop();
}

// function drawPuck() {
//   push();
//   noStroke();
//   fill(puck.fill);
//   ellipse(puck.x, puck.y, puck.size);
//   pop();
// }

function drawPuck() {
  push();
  translate(puck.x, puck.y);

  // Flower petals
  noStroke();
  fill("blueviolet");

  for (let i = 0; i < 6; i++) {
    push();
    rotate((i * TWO_PI) / 6);
    ellipse(0, -17, 18, 25);
    pop();
  }

  // Flower centre
  fill("yellow");
  circle(0, 0, 23);

  pop();
}

function movePuck() {
  // Move the puck
  puck.x += puck.speedX;
  puck.y += puck.speedY;

  // Slow the puck down
  puck.speedX *= puck.friction;
  puck.speedY *= puck.friction;

  if (abs(puck.speedX) < 0.1) puck.speedX = 0;
  if (abs(puck.speedY) < 0.1) puck.speedY = 0;

  // Keep puck inside the canvas
  if (puck.x < puck.size / 2) {
    puck.x = puck.size / 2;
    puck.speedX *= -1;
  }

  if (puck.x > canvasW - puck.size / 2) {
    puck.x = canvasW - puck.size / 2;
    puck.speedX *= -1;
  }

  if (puck.y < puck.size / 2) {
    puck.y = puck.size / 2;
    puck.speedY *= -1;
  }

  if (puck.y > canvasH - puck.size / 2) {
    puck.y = canvasH - puck.size / 2;
    puck.speedY *= -1;
  }
}

function playerHitsPuck(player) {
  let d = dist(player.x, player.y, puck.x, puck.y);

  if (d < player.size / 2 + puck.size / 2) {
    // Find direction from player to puck
    let angle = atan2(puck.y - player.y, puck.x - player.x);

    // Push puck away from player
    puck.speedX = cos(angle) * 8;
    puck.speedY = sin(angle) * 8;

    // Move puck outside the player
    let minDistance = player.size / 2 + puck.size / 2;

    puck.x = player.x + cos(angle) * minDistance;
    puck.y = player.y + sin(angle) * minDistance;
  }
}

// function drawTarget() {
//   push();
//   noStroke();
//   fill(game2target.fill);
//   ellipse(game2target.x, game2target.y, game2target.size);
//   pop();
// }

function drawTarget() {
  push();
  translate(game2target.x, game2target.y);

  stroke("saddlebrown");
  strokeWeight(4);
  fill("goldenrod");

  // Stacked hive layers
  ellipse(0, 35, 155, 90);
  ellipse(0, 0, 135, 80);
  ellipse(0, -35, 105, 70);
  ellipse(0, -65, 65, 55);

  // Entrance
  fill("red");
  noStroke();
  ellipse(0, 45, 35);

  pop();
}

// function drawTarget2() {
//   push();
//   noStroke();
//   fill(game2target2.fill);
//   ellipse(game2target2.x, game2target2.y, game2target2.size);
//   pop();
// }

function drawTarget2() {
  push();
  translate(game2target2.x, game2target2.y);

  stroke("saddlebrown");
  strokeWeight(4);
  fill("goldenrod");

  // Stacked hive layers
  ellipse(0, 35, 155, 90);
  ellipse(0, 0, 135, 80);
  ellipse(0, -35, 105, 70);
  ellipse(0, -65, 65, 55);

  // Entrance
  fill("blue");
  noStroke();
  ellipse(0, 45, 35);

  pop();
}

function game2checkGoal() {
  const d = dist(puck.x, puck.y, game2target.x, game2target.y);

  const overlap = d < game2target.size / 2 + puck.size / 2;

  if (overlap) {
    game2score1++;

    resetGame2();
  }
}

function game2checkGoal2() {
  const d = dist(puck.x, puck.y, game2target2.x, game2target2.y);

  const overlap = d < game2target2.size / 2 + puck.size / 2;

  if (overlap) {
    game2score2++;

    resetGame2();
  }
}

function game2win() {
  if (game2score1 >= 5 || game2score2 >= 5) {
    // Dark background
    fill(0, 0, 0, 180);
    rect(0, 0, canvasW, canvasH);

    // Winner message
    textAlign(CENTER, CENTER);
    textSize(45);

    if (game2score1 >= 5) {
      fill("blue");
      text("Blue Team Wins!", canvasW / 2, canvasH / 2 - 30);
    } else {
      fill("red");
      text("Red Team Wins!", canvasW / 2, canvasH / 2 - 30);
    }

    fill("white");
    textSize(22);
    text("Press SPACE to play again.", canvasW / 2, canvasH / 2 + 35);
  }
}

function constrainPlayersGame2() {
  // Keep red player inside the canvas
  game2player1.x = constrain(
    game2player1.x,
    game2player1.size / 2,
    canvasW - game2player1.size / 2,
  );

  game2player1.y = constrain(
    game2player1.y,
    game2player1.size / 2,
    canvasH - game2player1.size / 2,
  );

  // Keep blue player inside the canvas
  game2player2.x = constrain(
    game2player2.x,
    game2player2.size / 2,
    canvasW - game2player2.size / 2,
  );

  game2player2.y = constrain(
    game2player2.y,
    game2player2.size / 2,
    canvasH - game2player2.size / 2,
  );
}

function resetGame2() {
  // Reset puck
  puck.x = canvasW / 2;
  puck.y = canvasH / 2;
  puck.speedX = 0;
  puck.speedY = 0;

  // Reset players
  game2player1.x = canvasW * 0.75;
  game2player1.y = canvasH * 0.5;

  game2player2.x = canvasW * 0.25;
  game2player2.y = canvasH * 0.5;
}

function keyDownHandler(event) {
  if (event.key === "w") blueUp = true;
  if (event.key === "s") blueDown = true;
  if (event.key === "a") blueLeft = true;
  if (event.key === "d") blueRight = true;

  if (event.key === "i") redUp = true;
  if (event.key === "k") redDown = true;
  if (event.key === "j") redLeft = true;
  if (event.key === "l") redRight = true;
}

function keyUpHandler(event) {
  if (event.key === "w") blueUp = false;
  if (event.key === "s") blueDown = false;
  if (event.key === "a") blueLeft = false;
  if (event.key === "d") blueRight = false;

  if (event.key === "i") redUp = false;
  if (event.key === "k") redDown = false;
  if (event.key === "j") redLeft = false;
  if (event.key === "l") redRight = false;
}

window.addEventListener("keydown", keyDownHandler);
window.addEventListener("keyup", keyUpHandler);

// Game 3
function game3mousePressed() {
  if (game3gameOver || game3winner !== "") {
    return;
  }

  // Check if mouse is inside the board
  if (
    mouseX >= boardX &&
    mouseX <= boardX + boardSize &&
    mouseY >= boardY &&
    mouseY <= boardY + boardSize
  ) {
    let col = floor((mouseX - boardX) / cellSize);
    let row = floor((mouseY - boardY) / cellSize);

    // Only play if the square is empty
    if (board[row][col] === "") {
      board[row][col] = currentPlayer;

      checkGame3Winner();

      // Switch players if nobody has won
      if (game3winner === "" && !game3gameOver) {
        if (currentPlayer === "X") {
          currentPlayer = "O";
        } else {
          currentPlayer = "X";
        }
      }
    }
  }
}

function checkGame3Winner() {
  // Check rows
  for (let row = 0; row < 3; row++) {
    if (
      board[row][0] !== "" &&
      board[row][0] === board[row][1] &&
      board[row][1] === board[row][2]
    ) {
      game3winner = currentPlayer;
    }
  }

  // Check columns
  for (let col = 0; col < 3; col++) {
    if (
      board[0][col] !== "" &&
      board[0][col] === board[1][col] &&
      board[1][col] === board[2][col]
    ) {
      game3winner = currentPlayer;
    }
  }

  // Check diagonals
  if (
    board[0][0] !== "" &&
    board[0][0] === board[1][1] &&
    board[1][1] === board[2][2]
  ) {
    game3winner = currentPlayer;
  }

  if (
    board[0][2] !== "" &&
    board[0][2] === board[1][1] &&
    board[1][1] === board[2][0]
  ) {
    game3winner = currentPlayer;
  }

  // Check for a tie
  let full = true;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (board[row][col] === "") {
        full = false;
      }
    }
  }

  if (game3winner === "" && full) {
    game3gameOver = true;
  }
}

function restartGame3() {
  board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  currentPlayer = "X";
  game3winner = "";
  game3gameOver = false;
}

function drawSun(x, y) {
  push();
  translate(x, y);

  // Sun rays
  stroke("orange");
  strokeWeight(5);

  for (let i = 0; i < 12; i++) {
    push();
    rotate((i * TWO_PI) / 12);
    line(0, -25, 0, -38);
    pop();
  }

  // Sun body
  stroke("orange");
  strokeWeight(2);
  fill("yellow");
  circle(0, 0, 50);
  pop();
}

function drawMoon(x, y) {
  push();
  translate(x, y);

  // Moon body
  noStroke();
  fill("mediumpurple");
  circle(0, 0, 55);

  // Crescent shape
  fill("thistle");
  circle(15, -10, 48);
  pop();
}

// Game 4
function moveMonkey() {
  // Move left and right
  if (keyIsDown(LEFT_ARROW)) {
    monkey.x -= monkey.speed;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    monkey.x += monkey.speed;
  }

  // Constrain monkey to canvas
  monkey.x = constrain(monkey.x, 0, canvasW - monkey.w);

  // Remember previous position
  let previousBottom = monkey.y + monkey.h;

  // Gravity
  monkey.velocityY += monkey.gravity;
  monkey.y += monkey.velocityY;

  monkey.onGround = false;

  // Check platform collisions
  for (let i = 0; i < game4platforms.length; i++) {
    let p = game4platforms[i];

    let currentBottom = monkey.y + monkey.h;

    if (
      monkey.velocityY >= 0 &&
      previousBottom <= p.y &&
      currentBottom >= p.y &&
      monkey.x + monkey.w > p.x &&
      monkey.x < p.x + p.w
    ) {
      monkey.y = p.y - monkey.h;
      monkey.velocityY = 0;
      monkey.onGround = true;
    }
  }

  // Check if monkey touches the floor
  if (monkey.y + monkey.h >= game4floor) {
    resetGame4();
    return;
  }

  // Check banana collection
  for (let i = 0; i < game4bananas.length; i++) {
    let b = game4bananas[i];

    if (!b.collected) {
      let d = dist(
        monkey.x + monkey.w / 2,
        monkey.y + monkey.h / 2,
        b.x,
        b.y
      );

      if (d < 35) {
        b.collected = true;
        game4score++;
      }
    }
  }

  // Check for victory
  if (game4score >= 10) {
    game4won = true;
  }
}


function drawMonkey() {
  push();

  let x = monkey.x;
  let y = monkey.y;

  // Tail
  noFill();
  stroke("saddlebrown");
  strokeWeight(7);
  bezier(x + 35, y + 40, x + 65, y + 35, x + 75, y + 5, x + 55, y + 5);
  bezier(x + 55, y + 5, x + 40, y + 5, x + 43, y + 25, x + 55, y + 20);

  // Body
  noStroke();
  fill("saddlebrown");
  ellipse(x + 22, y + 38, 38, 42);

  // Belly
  fill("tan");
  ellipse(x + 22, y + 42, 23, 27);

  // Head
  fill("saddlebrown");
  circle(x + 22, y + 12, 42);

  // Ears
  circle(x + 2, y + 12, 15);
  circle(x + 42, y + 12, 15);

  // Face
  fill("tan");
  ellipse(x + 22, y + 15, 29, 28);

  // Eyes
  fill("black");
  circle(x + 15, y + 9, 5);
  circle(x + 29, y + 9, 5);

  // Nose
  fill("black");
  ellipse(x + 22, y + 18, 7, 3);

  // Mouth
  noFill();
  stroke("black");
  strokeWeight(2);
  arc(x + 22, y + 21, 13, 9, 0, PI);

  // Arms
  stroke("saddlebrown");
  strokeWeight(7);
  line(x + 7, y + 32, x, y + 48);
  line(x + 37, y + 32, x + 44, y + 48);

  // Legs
  line(x + 12, y + 54, x + 8, y + 60);
  line(x + 32, y + 54, x + 36, y + 60);

  pop();
}

function drawBanana(x, y) {
  push();
  translate(x, y);

  // Banana shape
  noFill();
  stroke("gold");
  strokeWeight(12);
  arc(0, 0, 30, 40, 0, HALF_PI);

  // Banana outline
  stroke("orange");
  strokeWeight(2);
  arc(0, 0, 30, 40, 0, HALF_PI);

  // Banana end
  stroke("saddlebrown");
  strokeWeight(6);
  point(15, -4);
  pop();
}

// GAME 5
function drawBear(x, y) {
  push();
  translate(x, y);

  // Ears
  fill("saddlebrown");
  stroke("black");
  strokeWeight(2);
  circle(-15, -17, 22);
  circle(15, -17, 22);

  // Inner ears
  fill("tan");
  circle(-15, -17, 12);
  circle(15, -17, 12);

  // Head
  fill("saddlebrown");
  circle(0, 0, 43);

  // Face
  fill("wheat");
  ellipse(0, 9, 23, 17);

  // Eyes
  fill("white");
  circle(-8, -7, 9);
  circle(8, -7, 9);

  // Inner eyes
  fill("black");
  circle(-8, -6, 2);
  circle(8, -6, 2);

  // Nose
  fill("black");
  ellipse(0, 5, 9, 7);

  // Mouth
  noFill();
  stroke("black");
  strokeWeight(2);
  arc(0, 10, 12, 9, 0, PI);
  pop();
}

function drawHoney(x, y) {
  // Pot
  fill("peru");
  stroke("saddlebrown");
  rect(x - 20, y - 10, 40, 35, 8);

  // Honey
  fill("gold");
  ellipse(x, y - 10, 42, 12);

  // Label
  fill("yellow");
  noStroke();
  rect(x - 13, y + 2, 26, 12);

  fill("black");
  textAlign(CENTER);
  textSize(9);
  text("HONEY", x, y + 11);
}

function moveBear() {
  if (game5won) {
    return;
  }

  if (keyIsDown(UP_ARROW)) {
    if (game5maze[bear.y - 1][bear.x] !== "#") {
      bear.y--;
    }
  }

  if (keyIsDown(DOWN_ARROW)) {
    if (game5maze[bear.y + 1][bear.x] !== "#") {
      bear.y++;
    }
  }

  if (keyIsDown(LEFT_ARROW)) {
    if (game5maze[bear.y][bear.x - 1] !== "#") {
      bear.x--;
    }
  }

  if (keyIsDown(RIGHT_ARROW)) {
    if (game5maze[bear.y][bear.x + 1] !== "#") {
      bear.x++;
    }
  }

  if (game5maze[bear.y][bear.x] === "H") {
    game5won = true;
  }
}

function resetGame5() {
  bear.x = 1;
  bear.y = 1;
  game5won = false;
}