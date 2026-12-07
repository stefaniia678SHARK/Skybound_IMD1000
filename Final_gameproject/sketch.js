let gameState="menu"; 
let currentLevel=1;
let playerSprite;
let lives=3;
let invincible=false;


let titleImg;
let menuBg; 


let girlPlayer; 
let guyPlayer;
let astronautPlayer;


let level1Bg; 
let level2Bg; 


let p1; 
let p1Bad; 
let p2; 
let p2Bad; 


let heart; 
let star;


let winText; 
let dieText; 


let leftArrow; 
let rightArrow;


let play;
let restart;


let player = {
  x: 700,
  y: 5600,
  width: 130,
  height: 200,
  velY: 0,
  grounded: false
};


let selectedCharacter=0;
let characters=[];


let gravity=1.5;


let cameraY=0;
let levelHeight=6000;

let standingPlatform=null;

let boost;
let boostActive = false;
let boostEndTime = 0;
let boostCollected = false;
let boosts = [
  {x:200, y:5100, width:220, height:180, collected:false},
  {x:800, y:1700, width:220, height:180, collected:false}
];

let platforms=[
  {x: 670, y: 5800, width:200, height:30},
  {x: 900, y: 5200, width:200, height:30},
  {x: 350, y: 4800, width:200, height:30},
  {x: 850, y: 4400, width:200, height:30},
  {x: 600, y: 4000, width:200, height:30},
  {x: 900, y: 3600, width:200, height:30},
  {x: 350, y: 3200, width:200, height:30},
  {x: 750, y: 2800, width:200, height:30},
  {x: 200, y: 2400, width:200, height:30},
  {x: 1000, y: 2200, width:200, height:30},
  {x: 600, y: 1900, width:200, height:30},
  {x: 200, y: 1500, width:200, height:30},
  {x: 1100, y: 1400, width:200, height:30},
  {x: 800, y: 1000, width:200, height:30},
  {x: 300, y: 600, width:200, height:30},
  {x: 800, y: 200, width:200, height:30},
];

let badPlatforms=[
  {x:200, y:5400, width:200, height:90},
  {x:1100, y:4700, width:200, height:90},
  {x:200, y:3600, width:200, height:90},
  {x:1000, y:3000, width:200, height:90},
  {x:200, y:2000, width:200, height:90},
  {x:100, y:1000, width:200, height:90},
  {x:1000, y:500, width:200, height:90},
];

let platforms2=[
 {x: 670, y: 5800, width:200, height:30},
  {x: 210, y: 5500, width:200, height:30},
  {x: 750, y: 5300, width:200, height:30},
  {x: 700, y: 4700, width:200, height:30},
  {x: 300, y: 5000, width:200, height:30},
  {x: 150, y: 4500, width:200, height:30},
  {x: 600, y: 4000, width:200, height:30},
  {x: 950, y: 4300, width:200, height:30, moving:true, speed:5, direction:1, minX:600, maxX:950},
  {x: 850, y: 3600, width:200, height:30},
  {x: 600, y: 3300, width:200, height:30},
  {x: 200, y: 2950, width:200, height:30},
  {x: 1000, y: 2900, width:200, height:30},
  {x: 800, y: 2400, width:200, height:30},
  {x: 400, y: 2100, width:200, height:30},
  {x: 700, y: 1700, width:200, height:30, moving:true, speed:5, direction:1, minX:400, maxX:800},
  {x: 1000, y: 1300, width:200, height:30},
  {x: 300, y: 1400, width:200, height:30},
  {x: 120, y: 1000, width:200, height:30},
  {x: 820, y: 800, width:200, height:30},
  {x: 500, y: 500, width:200, height:30, moving:true, speed:5, direction:1, minX:250, maxX:650},
  {x: 900, y: 270, width:200, height:30},
];

let badPlatforms2=[
   {x:950, y:5550, width:200, height:90},
  {x: 900, y: 4900, width:200, height:90},
  {x: 200, y: 3700, width:200, height:90},
  {x: 300, y: 2500, width:200, height:90},
  {x: 600, y: 1000, width:200, height:90},
  {x: 1050, y: 1900, width:200, height:90},
];

function setup() {
    let canvas = createCanvas(1400, 1700);
    canvas.parent("game-container");

       
    canvas.elt.tabIndex = 0;
    canvas.elt.addEventListener("click", () => {
        canvas.elt.focus();
    });

    canvas.elt.addEventListener("keydown", (event) => {

        if (
            event.code === "Space" ||
            event.code === "ArrowUp" ||
            event.code === "ArrowDown" ||
            event.code === "ArrowLeft" ||
            event.code === "ArrowRight"
        ) {
            event.preventDefault();
        }

    });

  loadImage("Gameassets/skybound screen bg.png", img=>menuBg=img);
  loadImage("Gameassets/title.png", img=>titleImg=img);
  loadImage("Gameassets/standing forward (1).png", img=>girlPlayer=img); loadImage("Gameassets/guy sprite.png", img=>guyPlayer=img); loadImage("Gameassets/astronaut.png", img=>astronautPlayer=img);
   loadImage("Gameassets/left arrow.png", img=>leftArrow=img);
   loadImage("Gameassets/right arrow.png", img=>rightArrow=img);
  
  loadImage("Gameassets/play.png", img=>play=img);
  loadImage("Gameassets/level 1 bg.png", img=>level1Bg=img);
  loadImage("Gameassets/game over.png", img=>dieText=img);
  loadImage("Gameassets/restart.png", img=>restart=img);
  loadImage("Gameassets/life heart.png", img=>heart=img);
  loadImage("Gameassets/p1.png", img=>p1=img);
  loadImage("Gameassets/p1 bad.png", img=>p1Bad=img);
  loadImage("Gameassets/star.png", img=>star=img);
  loadImage("Gameassets/level 2 bg.png", img=>level2Bg=img);
  loadImage("Gameassets/p2.png", img=>p2=img);
  loadImage("Gameassets/p2 bad.png", img=>p2Bad=img);
  loadImage("Gameassets/game win.png", img=>winText=img);
  loadImage("Gameassets/boost.png", img=>boost=img);
}

//GAME STATES
function draw() {
  background(220);
  if(gameState==="menu") {
    drawMenu();
  }
  if(gameState==="level1") {
    drawLevel1();
    
  }
  if(gameState==="level2") {
    drawLevel2();
  }
  if(gameState==="gameOver") {
    drawGameOver();
  }
  if(gameState==="gameWin") {
    drawGameWin();
  }
}


function drawMenu() {
  if(menuBg) {
    image(menuBg, 0, 0, width, height);
  }
  if(titleImg) {
    image(titleImg, 0, 0, width, height);
  }
  if(girlPlayer && guyPlayer && characters.length===0) {
    characters=[girlPlayer, guyPlayer];
  }
  if(characters[selectedCharacter]) {
    image(
characters[selectedCharacter],
      550, 760, 300, 450);
  }
  if(leftArrow) {
    image(leftArrow, 90, 300, 1200, 1200);
  }
  if(rightArrow) {
    image( rightArrow, 120, 300, 1200, 1200);
  }
  if(play) {
    image(play, 40, 320, 1300, 1300)
  }
  //RIGHT ARROW CLICK ZONE
  noStroke();
  fill(255, 0, 0, 0);
rect(380, 950, 90, 120);


  //LEFT ARROW CLICK ZONE
  noStroke();
  fill(0, 255, 0, 0);
rect(960, 950, 90, 120);


  //PLAY BUTTON CLICK ZONE
  noStroke();
    fill(0, 0, 255, 0);
rect(505, 1310, 390, 190);
}



function drawLevel1() {
  cameraY=player.y-height*0.7;
  cameraY=constrain(cameraY, 0, levelHeight-height);
  if(level1Bg) {
    image(level1Bg, 0, -cameraY, 1400, levelHeight);
  }
  for(let platform of platforms) {
    if(p1) {
      image(p1, platform.x, platform.y-cameraY, platform.width, platform.height);
    }
  }
  for(let platform of badPlatforms) {
    if(p1Bad){
      image(p1Bad, platform.x, platform.y-cameraY, platform.width, platform.height);
    }
  }
  if(playerSprite) {
    image(playerSprite, player.x, player.y-cameraY, player.width, player.height);
  }
  if(key==='a' || keyIsDown(LEFT_ARROW)) {
    player.x-=8;
  }
  if(key==='d' || keyIsDown(RIGHT_ARROW)) {
    player.x+=8;
  }
  player.velY+=gravity;
  player.y+=player.velY;
  player.grounded=false;
  for(let platform of platforms) {
    if(
  player.x+player.width>platform.x && player.x<platform.x+platform.width && player.y+player.height>platform.y && player.y+player.height<platform.y+60 && player.velY>0
    ) {
      player.y=platform.y-player.height;
      player.velY=0;
      player.grounded=true;
    }
  }
  for(let platform of badPlatforms) {
    if(
      player.x+player.width>platform.x && player.x<platform.x+platform.width && player.y+player.height>platform.y && player.y+player.height<platform.y+platform.height && player.velY>0
    ) {
      lives--;
      player.x=700;
      player.y=5600;
      player.velY=0;
      standingPlatform=null;
    }
  }
   if(star) {
    image(star, 810, 30-cameraY, 150, 150);
  }
  if(player.y>levelHeight) {
    lives--;
    player.x=700,
    player.y=5600;
    player.velY=0;
    standingPlatform=null;
  }
  if(lives<=0) {
    gameState="gameOver"
  }
  for(let i=0; i<lives; i++) {
    if(heart) {
      image(heart, 10+(i*100), 1500, 220, 220
      );
    }
  }
  if (
    player.x+player.width>670 && player.x<670 +150 && player.y+player.height >70 && player.y<70+150 && player.grounded
  ) {
    gameState="level2"
    player.x=700;
    player.y=5600;
    player.velY=0;
    player.grounded=false;
    standingPlatform=null;
  }
}

function drawLevel2 () {
  cameraY=player.y-height*0.7;
  cameraY=constrain(cameraY, 0, levelHeight-height);
  if(level2Bg) {
    image(level2Bg, 0, -cameraY, 1400, levelHeight);
  }
  if(playerSprite) {
    image(astronautPlayer, player.x, player.y-cameraY, player.width, player.height);
  }
    if(key==='a' || keyIsDown(LEFT_ARROW)) {
    player.x-=8;
  }
  if(key==='d' || keyIsDown(RIGHT_ARROW)) {
    player.x+=8;
  }
  if (boostActive && millis()>boostEndTime) {
    boostActive = false;
  }
    for(let platform of platforms2) {
      let oldX=platform.x;
      if(platform.moving) {
      platform.x+=platform.speed*platform.direction;
        if(platform.x>=platform.maxX) {
          platform.x=platform.maxX;
          platform.direction=-1;
        }
        if(platform.x<=platform.minX) {
          platform.x=platform.minX;
          platform.direction=1;
        }
      }
       platform.deltaX=platform.x-oldX;
    if(p2) {
      image(p2, platform.x, platform.y-cameraY, platform.width, platform.height);
    }
  }
  for(let platform of badPlatforms2) {
    if(p2Bad){
      image(p2Bad, platform.x, platform.y-cameraY, platform.width, platform.height);
    }
  }
  if(standingPlatform !==null) {
    player.x+=standingPlatform.deltaX;
  }
  player.velY+=gravity*1.35;
  player.y+=player.velY;
  player.grounded=false;
  standingPlatform=null;
  for(let platform of platforms2) {
    if(
  player.x+player.width>platform.x && player.x<platform.x+platform.width && player.y+player.height>=platform.y && player.y+player.height<=platform.y+50 && player.velY>=0
    ) {
      player.y=platform.y-player.height;
      player.velY=0;
      player.grounded=true;
      standingPlatform=platform;
    }
  }
  for(let platform of badPlatforms2) {
    if(
      player.x+player.width>platform.x && player.x<platform.x+platform.width && player.y+player.height>platform.y && player.y+player.height<platform.y+platform.height && player.velY>0
    ) {
      lives--;
      player.x=700;
      player.y=5600;
      player.velY=0;
      standingPlatform=null;
    }
  }
  for (let boostItem of boosts) {
    if (!boostItem.collected) {
      image(boost, boostItem.x, boostItem.y-cameraY, boostItem.width, boostItem.height);
    }
    if (!boostItem.collected && player.x+player.width>boostItem.x && player.x<boostItem.x+boostItem.width && player.y+player.height>boostItem.y && player.y<boostItem.y+boostItem.height) {
      boostItem.collected = true;
      boostActive = true;
      boostEndTime = millis() + 5000;
    }
  }
  if (boostActive) {
    fill(255);
    textSize(47);
    let timeLeft = ceil((boostEndTime-millis())/1000);
    fill(255, 243, 230);
    textFont('Verdana');
    stroke(255, 243, 230);
    strokeWeight(3);
    text("Jump Boost: "+timeLeft, 950, 80);
  }
   if(star) {
    image(star, 900, 100-cameraY, 150, 150);
  }
  if(player.y>levelHeight) {
    lives--;
    player.x=700,
    player.y=5600;
    player.velY=0;
    standingPlatform=null;
  }
  if(lives<=0) {
    gameState="gameOver"
  }
  for(let i=0; i<lives; i++) {
    if(heart) {
      image(heart, 10+(i*100), 1500, 220, 220
      );
    }
  }
    if (
    player.x+player.width>670 && player.x<900 +150 && player.y+player.height >100 && player.y<100+150 && player.grounded
  ) {
    gameState="gameWin"
    player.x=700;
    player.y=5600;
    player.velY=0;
    standingPlatform=null;
  }
}

function drawGameWin() {
  if(menuBg) {
    image(menuBg, 0, 0, width, height);
  }
  if(winText) {
    image(winText, 0, 200, width, height);
  }
  if(restart) {
    image(restart, 40, 320, 1300, 1300);
  }
}


function mousePressed() {
 if(gameState==="gameOver") {
    if(
       mouseX > 505 &&
    mouseX < 895 &&
    mouseY > 1310 &&
    mouseY < 1500
    ) {
      lives=3;
      player.x=800;
      player.y=5600;
      gameState="menu"
    }
   return;
 }
  if(gameState==="gameWin") {
    if(
       mouseX > 505 &&
    mouseX < 895 &&
    mouseY > 1310 &&
    mouseY < 1500
    ) {
      lives=3;
      player.x=800;
      player.y=5600;
      gameState="menu"
      standingPlatform=null;
    }
   return;
 }
  //RIGHT ARROW
  if(
    mouseX > 380 &&
    mouseX < 470 &&
    mouseY > 950 &&
    mouseY < 1070
  ) {
   selectedCharacter++;
  }
    if(selectedCharacter>=characters.length) {
      selectedCharacter=0;
    }
    //LEFT ARROW
  if(
    mouseX > 960 &&
    mouseX < 1050 &&
    mouseY > 950 &&
    mouseY < 1070
  ){
    selectedCharacter--;


    if(selectedCharacter<0){
    selectedCharacter=characters.length-1;
    }
  }
    // PLAY BUTTON
  if(
    mouseX > 505 &&
    mouseX < 895 &&
    mouseY > 1310 &&
    mouseY < 1500
  ){
    playerSprite = characters[selectedCharacter];
    gameState = "level1";

  }
  }




function drawGameOver() {
  if(menuBg) {
    image(menuBg, 0, 0, width, height);
  }
  if(dieText) {
    image(dieText,0, 200, width, height);
  }
  if(restart) {
    image(restart, 40, 320, 1300, 1300);
  }
}

function keyPressed() {

    // Only jump when the game is focused
    if (document.activeElement !==
        document.querySelector("#game-container canvas")) {
        return;
    }

    if (
        (key === 'w' || key === ' ' || keyCode === UP_ARROW)
        && player.grounded
    ) {

        if (boostActive) {
            player.velY = -55;
        } else {
            player.velY = -46;
        }

        player.grounded = false;
        standingPlatform = null;
    }
}
