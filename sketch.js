let seaweeds = [];
const colorPalette = ['#9b5de5', '#f15bb5', '#fee440', '#F2EAE0', '#B4D3D9'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // 初始化 80 條水草
  for (let i = 0; i < 80; i++) {
    seaweeds.push({
      x: random(width),
      baseH: random(height * 0.2, height * 0.45), // 高度 20%~45%
      w: random(20, 30), // 粗細 20~30
      clr: color(random(colorPalette)),
      noiseOff: random(1000),
      speed: random(0.005, 0.015) // 搖擺速度
    });
  }
}

function draw() {
  clear(); // 關鍵：清除畫布並保持透明，才看得到底下的 iframe

  noFill();
  strokeCap(ROUND);

  for (let s of seaweeds) {
    stroke(s.clr);
    strokeWeight(s.w);
    
    beginShape();
    // 透過 noise 產生隨機搖晃位移
    let sway = map(noise(s.noiseOff), 0, 1, -150, 150); 
    
    // 使用 curveVertex 繪製圓滑曲線
    curveVertex(s.x, height); // 起始控制點
    curveVertex(s.x, height); // 實際起點
    
    // 中間轉折點
    curveVertex(s.x + sway * 0.3, height - s.baseH * 0.4);
    curveVertex(s.x + sway * 0.7, height - s.baseH * 0.8);
    
    curveVertex(s.x + sway, height - s.baseH); // 實際終點
    curveVertex(s.x + sway, height - s.baseH); // 結束控制點
    endShape();
    
    s.noiseOff += s.speed;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}