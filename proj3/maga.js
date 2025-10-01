let maga;
let fabric;
let studio;
let canvas;



function preload() {
  maga = loadModel(
    "https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/hatcopy.obj", true
  );
  fabric = loadImage(
    "https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/redfabric.jpg?v=1733121770781"
  );
  studio = loadImage(
    "https://cdn.glitch.global/a53e53a1-844e-4150-b92f-ddd017e3d345/studiohdri2.jpg?v=1733121750836"
  );
}


function setup() { 
let canvas = createCanvas(windowWidth, windowHeight, WEBGL);
  canvas.position(0, 0);
  canvas.style('position', 'absolute');
   canvas.style('z-index', '-2')
   canvas.addClass(".conservativediv");
    noStroke();
  describe("stupid fucking maga hat");
}

function draw() {
  background(0);
  orbitControl(3, 3, 0);
scale(-4, -4, -4);
  rotateX(frameCount * 0.01);
  rotateY(frameCount * 0.01);
  imageLight(studio);
  let locX = mouseX - width;
  let locY = mouseY - height;
  pointLight(mouseX, 0, mouseY, locX, locY, 100);
  shininess(50);
  metalness(2);
 specularMaterial(255, 123, 53);
texture(fabric);
  model(maga);
}
