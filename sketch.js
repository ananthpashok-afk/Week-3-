//Global variables 
let posX, posY, d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);


  posX = width/2;
  posY = height/2;
  d = 50; // Diameter of the circle
}

function draw() {
  background ('beige')
rectMode (CENTER);
stroke ('brown')

  // Draw a circle at the current position
  fill('green');
  ellipse(posX, posY, d, d);
  stroke ('brown');
  strokeWeight (4);
  
  // Draw a rectangle that follows the mouse cursor
  fill('orange');
  rect(mouseX, mouseY, 100, 50);
  stroke ('brown');
  strokeWeight (4);

  // Draw a square  at the mouse cursor position
  fill('crimson');
  rect(mouseX, mouseY, 50, 50);
stroke ('brown'); 
  strokeWeight (2);
  // Draw a triangle at the mouse cursor position
  fill('orange');
  triangle(mouseX, mouseY - 10, mouseX - 10, mouseY + 10, mouseX + 10, mouseY + 10);
  stroke ('brown');
  strokeWeight (4);
}

function mousePressed() {
  // Move the circle to a random position when the mouse is pressed
  posX = random(d/2, width - d/2);
  posY = random(d/2, height - d/2);
}

