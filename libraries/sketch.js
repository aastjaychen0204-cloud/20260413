let seaweeds = [];
let bubbles = [];
const COLORS = ['#ffbe0b', '#fb5607', '#ff006e', '#8338ec', '#3a86ff'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // 初始化 50 根水草
  for (let i = 0; i < 50; i++) {
    seaweeds.push({
      x: random(width),
      h: random(height * 0.2, height * 0.66),
      w: random(30, 60),
      color: color(random(COLORS)),
      freq: random(0.005, 0.02),
      noiseOffset: random(1000),
      swayRange: random(50, 150)
    });
  }
}

function draw() {
  // 清除背景並設定透明度 0.2 (255 * 0.2 ≈ 51)
  clear();
  background(202, 240, 248, 51); 
  
  blendMode(BLEND);
  
  // 更新與繪製水草
  drawSeaweeds();
  
  // 更新與繪製水泡
  updateBubbles();
  
  // 隨機產生新水泡
  if (frameCount % 20 === 0) {
    createBubble();
  }
}

function drawSeaweeds() {
  noStroke();
  seaweeds.forEach(s => {
    // 設定顏色透明度
    let c = s.color;
    fill(red(c), green(c), blue(c), 150); 
    
    beginShape();
    // 底部的寬度起點
    vertex(s.x - s.w/2, height);
    
    // 利用 curveVertex 繪製平滑的搖擺線條 (向上生長)
    // 我們模擬從底部到頂部的 8 個節點
    for (let j = 0; j <= 8; j++) {
      let y = height - (j / 8) * s.h;
      // 使用 noise 產生流體搖擺，每根水草的速度(freq)與方向(noiseOffset)不同
      let sway = map(noise(s.noiseOffset + frameCount * s.freq, j * 0.2), 0, 1, -s.swayRange, s.swayRange);
      curveVertex(s.x + sway, y);
    }
    
    // 頂端縮小
    vertex(s.x, height - s.h);
    
    // 回到底部的寬度終點
    vertex(s.x + s.w/2, height);
    endShape(CLOSE);
  });
}

function createBubble() {
  bubbles.push({
    x: random(width),
    y: height + 20,
    size: random(15, 40),
    speed: random(1, 4),
    targetY: random(height * 0.1, height * 0.7),
    popped: false,
    popTimer: 0
  });
}

function updateBubbles() {
  for (let i = bubbles.length - 1; i >= 0; i--) {
    let b = bubbles[i];
    
    if (!b.popped) {
      b.y -= b.speed;
      // 繪製水泡
      stroke(255, 150);
      fill(255, 127); // 透明度 0.5
      circle(b.x, b.y, b.size);
      
      // 水泡反光小圓圈
      noStroke();
      fill(255, 180); // 透明度 0.7
      circle(b.x - b.size/4, b.y - b.size/4, b.size/4);
      
      if (b.y < b.targetY) b.popped = true;
    } else {
      // 破掉的效果
      noFill();
      stroke(255, 255 - b.popTimer * 20);
      circle(b.x, b.y, b.size + b.popTimer * 5);
      b.popTimer++;
      if (b.popTimer > 15) bubbles.splice(i, 1);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}