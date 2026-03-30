let cam;

let scale = 16;
function setup() {
  createCanvas(800, 600);

  cam = createCapture(VIDEO);
  cam.size(width / scale, height / scale);
  cam.hide();
  pixelDensity(2);
  rectMode(CENTER);
}

function draw() {
  background(255, 192, 203);

  cam.loadPixels();

  translate(scale / 2, scale / 2);

  let index = 0;

  for (let y = 0; y < cam.height; y++) {
    for (let x = 0; x < cam.width; x++) {
      let r = cam.pixels[index];
      let g = cam.pixels[index + 1];
      let b = cam.pixels[index + 2];

      let bright = (r + g + b) / 8;

      fill((r + g + b) / 3);
      circle(x * scale, y * scale, scale * (bright / 85) * 1.2);

      index += 4;
    }
  }

  cam.updatePixels();
  //updatePixels();
}
