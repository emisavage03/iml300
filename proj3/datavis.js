let redMan, greyMan, canvas, redWoman, greyWoman, blueWoman, maga;

function setup() {
  canvas = createCanvas(1550, 800);
  canvas.position(0, 0);
  canvas.style("z-index", "-1");
  
  maga.resize(500, 333);
  
  for (x = 0; x < 2000; x += 500) {
    for (y = 0; y < 2000; y += 333) {
      image(maga, x, y);
    }
  }
  
}

function preload() {
  redMan = loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/redMan.png?v=1733204387473");
  greyMan = loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/greyMan.png?v=1733204389895");
  redWoman = loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/redWoman.png?v=1733205744249");
  greyWoman = loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/greyWoman.png?v=1733205746526");
  blueWoman = loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/blueWoman.png?v=1733206363284");
  maga = loadImage("https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/maga1%20(1).jpg?v=1733208430238");
}

function draw() {

  frameRate(3);
  // stroke("yellow");
  // strokeWeight(4);
  fill("black");
  square(30, 30, 600)
  redMan.resize(50,50);
  greyMan.resize(45, 45);
  redWoman.resize(50, 50);
  greyWoman.resize(45, 45);
  blueWoman.resize(50, 50);
  
  for (x = 80; x < 580; x += 50) {
    for (y = 55; y < 305; y += 50) {
      if (random(0, 1) < 0.49) {
        image(redMan, x, y)
      } else {
        image(greyMan, x, y)
      }
    }
    for (y = 355; y < 605; y+= 50) {
      if (random(0, 1) < 0.61) {
        image(blueWoman, x, y)
      } else {
        image(greyWoman, x, y)
        
      }
    }

  }
  noStroke();
  fill(255);
  text('49% of male genZ voters voted republican. 61% of female genZ voters voted democrat.', 99, 330);
  
}