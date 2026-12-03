// Connected Nodes

const SPACETHRESHOLD = 400;

let nodes = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);

  for (let node of nodes) {
    node.update();
  }
}

function mousePressed() {
  nodes.push(new Node(mouseX, mouseY));
}

class Node {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    
    this.radius = 15;
    this.extraRadius = 0;

    this.xTime = random(1000);
    this.yTime = random(1000);
    this.deltaTime = 0.05;

    this.speed = 5;
  }

  update() {
    this.move();
    this.checkMouse();
    this.lines();
    this.display();
  }

  move() {
    let dx = (noise(this.xTime) - 0.5) * 2 * this.speed;
    let dy = (noise(this.yTime) - 0.5) * 2 * this.speed;

    if (this.x + dx > width) {
      this.x -= width;
    }
    else if (this.x + dx < 0) {
      this.x += width;
    }
    
    if (this.y + dy > height) {
      this.y -= height;
    }
    else if (this.y + dy < 0) {
      this.y += height;
    }

    this.x += dx;
    this.y += dy;

    this.xTime += this.deltaTime;
    this.yTime += this.deltaTime;
  }

  checkMouse() {
    let distance = dist(this.x, this.y, mouseX, mouseY);

    if (distance < SPACETHRESHOLD) {
      this.extraRadius = map(SPACETHRESHOLD - distance, 0, SPACETHRESHOLD, 0, 30);
    }
  }

  lines() {
    for (let node of nodes) {
      if (this !== node) {
        let distance = dist(this.x, this.y, node.x, node.y);

        if (distance < SPACETHRESHOLD) {
          strokeWeight(map(SPACETHRESHOLD - distance, 0, SPACETHRESHOLD, 1, this.radius / 2));
          stroke(map(SPACETHRESHOLD - distance, 0, SPACETHRESHOLD, 220, 0));
          line(this.x, this.y, node.x, node.y);
        }
      }
    }
  }

  display() {
    noStroke();
    fill(0);
    circle(this.x, this.y, this.radius + this.extraRadius);
  }
}