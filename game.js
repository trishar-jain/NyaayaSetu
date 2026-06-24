function getApiUrl(endpoint) {
    if (window.location.protocol === 'file:') {
        return 'http://localhost:8000' + endpoint;
    }
    return endpoint;
}

let canvas, ctx;
let player = { x: 0, y: 0, vx: 0, vy: 0 };
let keys = {};
let islands = [], allNodes = [];
let activeNode = null, isQuizActive = false;
let totalQuizzes = 0, solvedQuizzes = 0;
let gameStarted = false;
let lastTime = 0;
let npcs = [];
let clouds = [];
let roadMessage = null;
let roadMessageTimer = 0;
let dayTheme = true; 
let strangers = [];
let windLines = [];
let isStrangerActive = false;
let activeStranger = null;



function spawnStrangers() {
    strangers = [];
    const strangerColors = ['#f97316', '#ea580c', '#e17055', '#d35400', '#f39c12', '#e67e22', '#d35400', '#e74c3c'];
    
    // Stranger 1: Circular path around x: -800, y: -200
    strangers.push({
        id: 0,
        type: 'circular',
        centerX: -800,
        centerY: -200,
        radius: 120,
        angle: 0,
        speed: 1.2,
        x: -800,
        y: -200,
        width: 32,
        height: 32,
        color: strangerColors[0],
        dialogueIndex: 0,
        active: true
    });
    
    // Stranger 2: Linear path between x: 600, y: -600 and x: 600, y: 0
    strangers.push({
        id: 1,
        type: 'linear',
        startX: 600,
        startY: -600,
        endX: 600,
        endY: 0,
        speed: 80,
        direction: 1,
        progress: 0,
        x: 600,
        y: -600,
        width: 32,
        height: 32,
        color: strangerColors[1],
        dialogueIndex: 1,
        active: true
    });

    // Stranger 3: Circular path around x: -200, y: 600
    strangers.push({
        id: 2,
        type: 'circular',
        centerX: -200,
        centerY: 600,
        radius: 150,
        angle: Math.PI,
        speed: 0.9,
        x: -200,
        y: 600,
        width: 32,
        height: 32,
        color: strangerColors[2],
        dialogueIndex: 2,
        active: true
    });

    // Stranger 4: Linear path between x: -600, y: -800 and x: 0, y: -800
    strangers.push({
        id: 3,
        type: 'linear',
        startX: -600,
        startY: -800,
        endX: 0,
        endY: -800,
        speed: 90,
        direction: 1,
        progress: 0.5,
        x: -300,
        y: -800,
        width: 32,
        height: 32,
        color: strangerColors[3],
        dialogueIndex: 3,
        active: true
    });

    // Stranger 5: Circular path around x: 800, y: 800
    strangers.push({
        id: 4,
        type: 'circular',
        centerX: 800,
        centerY: 800,
        radius: 130,
        angle: 0,
        speed: 1.1,
        x: 800,
        y: 800,
        width: 32,
        height: 32,
        color: strangerColors[4],
        dialogueIndex: 4,
        active: true
    });

    // Stranger 6: Linear path between x: -1000, y: 200 and x: -1000, y: -400
    strangers.push({
        id: 5,
        type: 'linear',
        startX: -1000,
        startY: 200,
        endX: -1000,
        endY: -400,
        speed: 85,
        direction: 1,
        progress: 0.2,
        x: -1000,
        y: 200,
        width: 32,
        height: 32,
        color: strangerColors[5],
        dialogueIndex: 5,
        active: true
    });

    // Stranger 7: Circular path around x: 200, y: -700
    strangers.push({
        id: 6,
        type: 'circular',
        centerX: 200,
        centerY: -700,
        radius: 140,
        angle: Math.PI / 2,
        speed: 1.0,
        x: 200,
        y: -700,
        width: 32,
        height: 32,
        color: strangerColors[6],
        dialogueIndex: 6,
        active: true
    });

    // Stranger 8: Linear path between x: -200, y: -1000 and x: 400, y: -1000
    strangers.push({
        id: 7,
        type: 'linear',
        startX: -200,
        startY: -1000,
        endX: 400,
        endY: -1000,
        speed: 95,
        direction: 1,
        progress: 0.7,
        x: -200,
        y: -1000,
        width: 32,
        height: 32,
        color: strangerColors[7],
        dialogueIndex: 7,
        active: true
    });
}

function spawnWindLines() {
    windLines = [];
    for (let i = 0; i < 30; i++) {
        windLines.push({
            x: (Math.random() - 0.5) * WORLD_SIZE,
            y: (Math.random() - 0.5) * WORLD_SIZE,
            length: 40 + Math.random() * 60,
            speed: 150 + Math.random() * 100
        });
    }
}

function updateStrangersAndWind(dt) {
    strangers.forEach(s => {
        if (!s.active) return;
        
        if (s.type === 'circular') {
            s.angle += s.speed * dt;
            s.x = s.centerX + Math.cos(s.angle) * s.radius;
            s.y = s.centerY + Math.sin(s.angle) * s.radius;
            s.vx = -Math.sin(s.angle) * s.speed * s.radius;
            s.vy = Math.cos(s.angle) * s.speed * s.radius;
        } else if (s.type === 'linear') {
            s.progress += (s.speed * dt / Math.hypot(s.endX - s.startX, s.endY - s.startY)) * s.direction;
            if (s.progress >= 1) {
                s.progress = 1;
                s.direction = -1;
            } else if (s.progress <= 0) {
                s.progress = 0;
                s.direction = 1;
            }
            s.x = s.startX + (s.endX - s.startX) * s.progress;
            s.y = s.startY + (s.endY - s.startY) * s.progress;
            s.vx = (s.endX - s.startX) * s.direction;
            s.vy = (s.endY - s.startY) * s.direction;
        }
        
        if (!isQuizActive && !isStrangerActive) {
            const dist = Math.hypot(player.x - s.x, player.y - s.y);
            if (dist < 50) {
                triggerStrangerDanger(s);
            }
        }
    });

    windLines.forEach(w => {
        w.x += w.speed * dt;
        if (w.x > WORLD_SIZE/2) {
            w.x = -WORLD_SIZE/2;
            w.y = (Math.random() - 0.5) * WORLD_SIZE;
        }
    });
}

function triggerStrangerDanger(stranger) {
    isStrangerActive = true;
    activeStranger = stranger;
    
    const qData = window.activeStrangerQuestions[stranger.dialogueIndex];
    document.getElementById('stranger-dialogue').textContent = `"${qData.dialogue}"`;
    
    const optionsContainer = document.getElementById('stranger-options');
    optionsContainer.innerHTML = '';
    
    document.getElementById('stranger-feedback').textContent = '';
    document.getElementById('stranger-feedback').className = '';
    document.getElementById('stranger-close-btn').style.display = 'none';
    
    qData.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.style.width = '100%';
        btn.style.textAlign = 'left';
        btn.style.padding = '1.2rem';
        btn.style.borderRadius = '14px';
        btn.style.fontSize = '1.1rem';
        btn.style.background = 'rgba(255, 255, 255, 0.05)';
        btn.style.border = '1px solid rgba(255, 255, 255, 0.12)';
        btn.style.color = '#fff';
        btn.style.boxShadow = 'none';
        btn.style.textTransform = 'none';
        btn.style.letterSpacing = 'normal';
        btn.style.fontWeight = 'bold';
        
        btn.innerHTML = `<span style="color: var(--color-orange); margin-right: 10px;">${idx + 1}.</span> ${opt.text}`;
        
        btn.onclick = () => selectStrangerOption(btn, opt);
        optionsContainer.appendChild(btn);
    });
    
    document.getElementById('stranger-overlay').style.display = 'flex';
}

function selectStrangerOption(selectedBtn, option) {
    const feedbackEl = document.getElementById('stranger-feedback');
    const optionsContainer = document.getElementById('stranger-options');
    
    Array.from(optionsContainer.children).forEach(btn => {
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
    });
    
    if (option.correct) {
        selectedBtn.style.background = 'rgba(16, 185, 129, 0.2)';
        selectedBtn.style.borderColor = 'var(--color-green)';
        selectedBtn.style.color = '#34d399';
        feedbackEl.textContent = option.feedback;
        feedbackEl.style.color = '#34d399';
        
        solvedQuizzes = Math.min(solvedQuizzes + 1, totalQuizzes + 4);
        document.getElementById('score-num').textContent = solvedQuizzes;
        
        if (activeStranger) {
            activeStranger.active = false;
        }
    } else {
        selectedBtn.style.background = 'rgba(239, 68, 68, 0.2)';
        selectedBtn.style.borderColor = 'var(--color-red)';
        selectedBtn.style.color = '#fca5a5';
        feedbackEl.textContent = option.feedback;
        feedbackEl.style.color = '#fca5a5';
        
        showCanvasMessage("⚠️ Stunned! Remember: Stay alert around strangers!", 4000);
    }
    
    document.getElementById('stranger-close-btn').style.display = 'block';
}

function closeStrangerDanger() {
    isStrangerActive = false;
    document.getElementById('stranger-overlay').style.display = 'none';
    activeStranger = null;
}
window.closeStrangerDanger = closeStrangerDanger; 

function showCanvasMessage(txt, duration) {
  roadMessage = txt;
  roadMessageTimer = duration;
}

const WORLD_SIZE = 4000; 
let cameraX = 0, cameraY = 0;

// Simple grid roads: horizontally at y=-500, y=500, vertically at x=-500, x=500
const ROADS = [
  { type: 'h', y: -500 },
  { type: 'h', y: 500 },
  { type: 'v', x: -500 },
  { type: 'v', x: 500 },
  { type: 'h', y: -100 },
  { type: 'v', x: 200 },
  { type: 'h', y: 800 }
];

function initGame() {
  canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  
  ctx = canvas.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  buildAllIslands();
  spawnNPCs();
  spawnClouds();
  spawnStrangers();
  spawnWindLines();

  window.addEventListener('keydown', e => {
    keys[e.key] = true;
    if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && activeNode && !isQuizActive && gameStarted) {
      if (isOverlayActive()) return; // Prevent exploration inputs if in UI modal

      if (activeNode.type === 'island') {
        showCanvasMessage(`Welcome to ${activeNode.data.name}! Look for the building hubs!`, 3000);
      } else {
        openQuiz(activeNode);
      }
    }
  });
  window.addEventListener('keyup', e => { keys[e.key] = false; });

  let t = 0;
  window.activeIslandsData.forEach(isl => { t += isl.sections.length; });
  totalQuizzes = t;
  document.getElementById('score-total').textContent = t;

  initTheme();

  // Apply saved language
  const savedLang = localStorage.getItem('nyaaysetu_lang') || 'english';
  changeLanguage(savedLang);
}

function resizeCanvas() {
  if (!canvas) return;
  const container = canvas.parentElement;
  canvas.width = container.clientWidth || window.innerWidth;
  canvas.height = container.clientHeight || window.innerHeight;
}

function buildAllIslands() {
  islands = [];
  allNodes = [];
  window.activeIslandsData.forEach(isl => {
    const nodeData = { type: 'island', data: isl, radius: isl.size };
    islands.push(nodeData);
    allNodes.push(nodeData);
    isl.sections.forEach(sec => {
      const sNodeData = { type: 'section', data: sec, parentIsland: isl, radius: sec.size };
      allNodes.push(sNodeData);
    });
  });
}

function spawnClouds() {
    for (let i = 0; i < 20; i++) {
        clouds.push({
            x: (Math.random() - 0.5) * WORLD_SIZE,
            y: (Math.random() - 0.5) * WORLD_SIZE,
            speed: 20 + Math.random() * 30,
            size: 100 + Math.random() * 200,
            seed: Math.random()
        });
    }
}

function spawnNPCs() {
  npcs = [];
  for (let i = 0; i < 40; i++) {
    const road = ROADS[Math.floor(Math.random() * ROADS.length)];
    const speed = (Math.random() > 0.5 ? 1 : -1) * (200 + Math.random() * 150);
    const pos = (Math.random() - 0.5) * WORLD_SIZE;
    const color = ['#FF4B4B', '#1CB0F6', '#58CC02', '#FFC800', '#9b59b6'][Math.floor(Math.random()*5)];
    
    if (road.type === 'h') {
      npcs.push({ x: pos, y: road.y + (speed > 0 ? 20 : -20), vx: speed, vy: 0, color, width: 70, height: 40 });
    } else {
      npcs.push({ x: road.x + (speed > 0 ? 20 : -20), y: pos, vx: 0, vy: speed, color, width: 40, height: 70 });
    }
  }
}

function updateNPCsAndClouds(dt) {
  npcs.forEach(npc => {
    npc.x += npc.vx * dt;
    npc.y += npc.vy * dt;
    
    if (npc.x > WORLD_SIZE/2 + 200) npc.x = -WORLD_SIZE/2 - 200;
    if (npc.x < -WORLD_SIZE/2 - 200) npc.x = WORLD_SIZE/2 + 200;
    if (npc.y > WORLD_SIZE/2 + 200) npc.y = -WORLD_SIZE/2 - 200;
    if (npc.y < -WORLD_SIZE/2 - 200) npc.y = WORLD_SIZE/2 + 200;

    // Pedestrian collision logic
    if (!isQuizActive) {
      if (Math.hypot(player.x - npc.x, player.y - npc.y) < 45) {
        showCanvasMessage("⚠️ Look both ways before crossing roads!", 2000);
        player.x -= npc.vx * dt * 2.5;
        player.y -= npc.vy * dt * 2.5;
      }
    }
  });

  clouds.forEach(c => {
      c.x += c.speed * dt;
      if (c.x > WORLD_SIZE/2 + c.size) c.x = -WORLD_SIZE/2 - c.size;
  });
}

const PLAYER_SPEED = 450; 

function isOverlayActive() {
    const overlays = ['quiz-overlay', 'victory-screen', 'library-overlay', 'stories-overlay', 'learning-quiz-overlay', 'audio-player-overlay', 'dashboard-overlay', 'stranger-overlay'];
    return overlays.some(id => {
        const el = document.getElementById(id);
        return el && el.style.display !== 'none';
    });
}

function animate(timestamp) {
  if (!gameStarted) return; // Exit loop if game stopped/logged out
  requestAnimationFrame(animate);
  
  if (isOverlayActive()) {
      lastTime = timestamp; // Keep delta time steady
      return;
  }
  
  const dt = Math.min((timestamp - lastTime) / 1000, 0.1); 
  lastTime = timestamp;

  dayTheme = document.documentElement.getAttribute('data-theme') !== 'dark';

  if (!isQuizActive) {
    let dx = 0, dy = 0;
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) dx = -1;
    if (keys['ArrowRight'] || keys['d'] || keys['D']) dx = 1;
    if (keys['ArrowUp'] || keys['w'] || keys['W']) dy = -1;
    if (keys['ArrowDown'] || keys['s'] || keys['S']) dy = 1;

    if (dx !== 0 && dy !== 0) {
      const mag = Math.sqrt(2);
      dx /= mag; dy /= mag;
    }

    if (roadMessage && roadMessage.includes("Look both ways")) {
        dx = 0; dy = 0; // Stunned momentarily
    }

    player.vx = dx * PLAYER_SPEED;
    player.vy = dy * PLAYER_SPEED;

    player.x += player.vx * dt;
    player.y += player.vy * dt;

    const halfSize = WORLD_SIZE / 2 - 24; // boundary limit accounting for 24px wall thickness
    if (player.x > halfSize) player.x = halfSize;
    if (player.x < -halfSize) player.x = -halfSize;
    if (player.y > halfSize) player.y = halfSize;
    if (player.y < -halfSize) player.y = -halfSize;

    cameraX += (player.x - cameraX) * 0.12;
    cameraY += (player.y - cameraY) * 0.12;

    checkProximity();
    updateNPCsAndClouds(dt);
    updateStrangersAndWind(dt);
  }

  if (roadMessageTimer > 0) {
    roadMessageTimer -= dt * 1000;
    if (roadMessageTimer <= 0) roadMessage = null;
  }

  drawWorld(timestamp);
}

function drawGrid(ctx, w, h) {
    ctx.strokeStyle = dayTheme ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.02)';
    ctx.lineWidth = 2;
    const step = 200;
    for(let x = -w/2; x < w/2; x+=step) { ctx.beginPath(); ctx.moveTo(x, -h/2); ctx.lineTo(x, h/2); ctx.stroke(); }
    for(let y = -h/2; y < h/2; y+=step) { ctx.beginPath(); ctx.moveTo(-w/2, y); ctx.lineTo(w/2, y); ctx.stroke(); }
}

function drawStrangers(ctx, t, shadowColor) {
    strangers.forEach(s => {
        if (!s.active) return;
        
        ctx.save();
        ctx.translate(s.x, s.y);
        
        ctx.fillStyle = shadowColor;
        ctx.beginPath(); ctx.ellipse(0, 12, 18, 9, 0, 0, Math.PI*2); ctx.fill();
        
        if (s.vx !== 0 || s.vy !== 0) {
            s.angle = Math.atan2(s.vy, s.vx) + Math.PI/2;
        }
        if (s.angle) {
            ctx.rotate(s.angle);
        }
        
        const phase = t * 0.015;
        const bump = Math.abs(Math.sin(phase)) * 6;
        ctx.translate(0, -bump);
        
        const legSwing = Math.sin(phase) * 8;
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.roundRect(-8, 8 + legSwing, 5, 8, 2);
        ctx.roundRect(3, 8 - legSwing, 5, 8, 2);
        ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = '#000'; ctx.stroke();
        
        ctx.fillStyle = '#374151'; // Dark coat
        ctx.beginPath(); ctx.roundRect(-12, -14, 24, 22, 6); ctx.fill();
        ctx.strokeStyle = '#111827'; ctx.lineWidth = 3; ctx.stroke();
        
        ctx.fillStyle = '#E5E7EB'; 
        ctx.beginPath(); ctx.arc(0, -9, 11, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#111827'; ctx.lineWidth = 3; ctx.stroke();
        
        ctx.fillStyle = '#111827';
        ctx.fillRect(-7, -11, 14, 3);
        ctx.fillRect(-6, -12, 4, 3);
        ctx.fillRect(2, -12, 4, 3);
        
        ctx.fillStyle = '#1F2937';
        ctx.beginPath(); ctx.ellipse(0, -17, 15, 3, 0, 0, Math.PI*2); ctx.fill();
        ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-8, -26, 16, 9, 2); ctx.fill();
        ctx.stroke();
        
        const distToPlayer = Math.hypot(player.x - s.x, player.y - s.y);
        if (distToPlayer < 200) {
            const alertPulse = Math.sin(t * 0.01) * 3;
            ctx.fillStyle = 'var(--color-orange)';
            ctx.strokeStyle = '#111827';
            ctx.lineWidth = 2;
            ctx.font = '900 28px Fredoka, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('!', 0, -38 + alertPulse);
            ctx.strokeText('!', 0, -38 + alertPulse);
        }
        
        ctx.restore();
    });
}

function drawWindLines(ctx) {
    ctx.strokeStyle = dayTheme ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 2.5;
    windLines.forEach(w => {
        ctx.beginPath();
        ctx.moveTo(w.x, w.y);
        ctx.lineTo(w.x + w.length, w.y);
        ctx.stroke();
    });
}

function drawScenicHills(ctx) {
  ctx.save();
  const half = WORLD_SIZE / 2; // 2000
  
  // Define layers of hills to give depth (parallax/overlap effect)
  const layers = dayTheme ? [
    { color: '#C8E6C9', offset: 0, height: 180 },
    { color: '#A5D6A7', offset: 30, height: 130 },
    { color: '#81C784', offset: 60, height: 80 }
  ] : [
    { color: '#16162d', offset: 0, height: 180 },
    { color: '#101021', offset: 30, height: 130 },
    { color: '#090914', offset: 60, height: 80 }
  ];

  layers.forEach(layer => {
    ctx.fillStyle = layer.color;
    
    // 1. North Hills (above y = -half)
    ctx.beginPath();
    ctx.moveTo(-half - 500, -half + 100);
    ctx.quadraticCurveTo(-half * 0.5, -half - layer.height * 1.2, -half * 0.2, -half + 20);
    ctx.quadraticCurveTo(0, -half - layer.height * 1.5, half * 0.3, -half + 30);
    ctx.quadraticCurveTo(half * 0.7, -half - layer.height * 1.0, half + 500, -half + 100);
    ctx.lineTo(half + 2000, -half - 2000);
    ctx.lineTo(-half - 2000, -half - 2000);
    ctx.closePath();
    ctx.fill();

    // 2. South Hills (below y = half)
    ctx.beginPath();
    ctx.moveTo(-half - 500, half - 100);
    ctx.quadraticCurveTo(-half * 0.5, half + layer.height * 1.2, -half * 0.2, half - 20);
    ctx.quadraticCurveTo(0, half + layer.height * 1.5, half * 0.3, half - 30);
    ctx.quadraticCurveTo(half * 0.7, half + layer.height * 1.0, half + 500, half - 100);
    ctx.lineTo(half + 2000, half + 2000);
    ctx.lineTo(-half - 2000, half + 2000);
    ctx.closePath();
    ctx.fill();

    // 3. West Hills (left of x = -half)
    ctx.beginPath();
    ctx.moveTo(-half + 100, -half - 500);
    ctx.quadraticCurveTo(-half - layer.height * 1.2, -half * 0.5, -half + 20, -half * 0.2);
    ctx.quadraticCurveTo(-half - layer.height * 1.5, 0, -half + 30, half * 0.3);
    ctx.quadraticCurveTo(-half - layer.height * 1.0, half * 0.7, -half + 100, half + 500);
    ctx.lineTo(-half - 2000, half + 2000);
    ctx.lineTo(-half - 2000, -half - 2000);
    ctx.closePath();
    ctx.fill();

    // 4. East Hills (right of x = half)
    ctx.beginPath();
    ctx.moveTo(half - 100, -half - 500);
    ctx.quadraticCurveTo(half + layer.height * 1.2, -half * 0.5, half - 20, -half * 0.2);
    ctx.quadraticCurveTo(half + layer.height * 1.5, 0, half - 30, half * 0.3);
    ctx.quadraticCurveTo(half + layer.height * 1.0, half * 0.7, half - 100, half + 500);
    ctx.lineTo(half + 2000, half + 2000);
    ctx.lineTo(half + 2000, -half - 2000);
    ctx.closePath();
    ctx.fill();
  });
  
  ctx.restore();
}

function drawWorld(t) {
  // Neo-Brutalism Environment Colors
  const voidColor = dayTheme ? '#CDD6E2' : '#050811';
  const grassColor = dayTheme ? '#E8F5E9' : '#151b26';
  const roadColor = dayTheme ? '#AFAFAF' : '#2d3436';
  const markerColor = dayTheme ? '#FFFFFF' : '#FFC800';
  const shadowColor = dayTheme ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.8)';

  // Fill entire canvas with outer void color
  ctx.fillStyle = voidColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(0.85, 0.85); 
  ctx.translate(-cameraX, -cameraY);

  // Draw background scenic hills
  drawScenicHills(ctx);

  // Fill only the playable world region with grass color
  ctx.fillStyle = grassColor;
  ctx.fillRect(-WORLD_SIZE/2, -WORLD_SIZE/2, WORLD_SIZE, WORLD_SIZE);

  drawGrid(ctx, WORLD_SIZE, WORLD_SIZE);

  // Stylized Outer Border Wall
  // 1. Thick dark base border
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 24;
  ctx.strokeRect(-WORLD_SIZE/2, -WORLD_SIZE/2, WORLD_SIZE, WORLD_SIZE);

  // 2. Glowing inner neon border line
  ctx.strokeStyle = dayTheme ? 'var(--color-primary)' : '#6366F1';
  ctx.lineWidth = 6;
  ctx.strokeRect(-WORLD_SIZE/2, -WORLD_SIZE/2, WORLD_SIZE, WORLD_SIZE);
  
  // 3. Gold corner caps
  ctx.fillStyle = '#FFC800';
  const capSize = 20;
  ctx.fillRect(-WORLD_SIZE/2 - capSize/2, -WORLD_SIZE/2 - capSize/2, capSize, capSize);
  ctx.fillRect(WORLD_SIZE/2 - capSize/2, -WORLD_SIZE/2 - capSize/2, capSize, capSize);
  ctx.fillRect(-WORLD_SIZE/2 - capSize/2, WORLD_SIZE/2 - capSize/2, capSize, capSize);
  ctx.fillRect(WORLD_SIZE/2 - capSize/2, WORLD_SIZE/2 - capSize/2, capSize, capSize);

  // Draw Roads System
  ROADS.forEach(road => {
    ctx.fillStyle = shadowColor; // Drop shadow for roads
    if (road.type === 'h') ctx.fillRect(-WORLD_SIZE/2, road.y - 50 + 6, WORLD_SIZE, 100);
    else ctx.fillRect(road.x - 50 + 6, -WORLD_SIZE/2, 100, WORLD_SIZE);

    ctx.fillStyle = roadColor;
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 4;
    
    if (road.type === 'h') {
        ctx.fillRect(-WORLD_SIZE/2, road.y - 50, WORLD_SIZE, 100);
        ctx.strokeRect(-WORLD_SIZE/2, road.y - 50, WORLD_SIZE, 100);
    } else {
        ctx.fillRect(road.x - 50, -WORLD_SIZE/2, 100, WORLD_SIZE);
        ctx.strokeRect(road.x - 50, -WORLD_SIZE/2, 100, WORLD_SIZE);
    }
    
    // Road center dashes
    ctx.strokeStyle = markerColor;
    ctx.lineWidth = 4;
    ctx.setLineDash([30, 20]);
    ctx.beginPath();
    if (road.type === 'h') { ctx.moveTo(-WORLD_SIZE/2, road.y); ctx.lineTo(WORLD_SIZE/2, road.y); }
    else { ctx.moveTo(road.x, -WORLD_SIZE/2); ctx.lineTo(road.x, WORLD_SIZE/2); }
    ctx.stroke();
    ctx.setLineDash([]);
  });

  // Draw 2.5D Buildings and Districts
  const sortedNodes = [...allNodes].sort((a,b) => a.data.z - b.data.z);

  sortedNodes.forEach(node => {
    const pulse = Math.sin(t * 0.003 + node.data.x) * 4;
    const r = node.radius + pulse;
    const nx = node.data.x, ny = node.data.z;

    if (node.type === 'island') {
       // Zone Base Pad
       ctx.fillStyle = shadowColor;
       ctx.beginPath(); ctx.roundRect(nx - r - 20, ny - r - 20 + 10, r*2+40, r*2+40, 30); ctx.fill();
       
       ctx.fillStyle = dayTheme ? 'rgba(255,255,255,0.7)' : 'rgba(40,40,40,0.7)';
       ctx.beginPath(); ctx.roundRect(nx - r - 20, ny - r - 20, r*2+40, r*2+40, 30); ctx.fill();
       ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 4; ctx.stroke();

       // Zone Floating Title
       ctx.fillStyle = node.data.colorHex;
       const tw = 260;
       ctx.beginPath(); ctx.roundRect(nx - tw/2, ny - r - 70, tw, 60, 20); ctx.fill();
       ctx.stroke();
       
       ctx.fillStyle = dayTheme ? '#FFFFFF' : '#1a1a1a';
       ctx.font = 'bold 24px Fredoka';
       ctx.textAlign = 'center';
       ctx.textBaseline = 'middle';
       ctx.fillText(`${node.data.icon} ${node.data.name}`, nx, ny - r - 40);
    } else {
       // 2.5D Building 
       const bWidth = r * 1.5;
       const bHeight = r * 1.5;
       const bDepth = 60; // How tall the building looks
       
       // Shadow
       ctx.fillStyle = shadowColor;
       ctx.beginPath(); ctx.roundRect(nx - bWidth/2 + 20, ny - bHeight/2 + 20, bWidth, bHeight, 10); ctx.fill();

       // Side wall (Depth)
       ctx.fillStyle = dayTheme ? '#CCCCCC' : '#444444';
       ctx.beginPath();
       ctx.roundRect(nx - bWidth/2, ny - bHeight/2, bWidth, bHeight + bDepth, 15);
       ctx.fill();
       ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 4; ctx.stroke();

       // Roof
       ctx.fillStyle = node.data.solved ? '#58CC02' : (node.data.colorHex || '#FF9600');
       ctx.beginPath();
       ctx.roundRect(nx - bWidth/2, ny - bHeight/2 - bDepth, bWidth, bHeight, 15);
       ctx.fill();
       ctx.stroke();

       // Roof Decals
       ctx.fillStyle = 'rgba(255,255,255,0.3)';
       ctx.beginPath(); ctx.roundRect(nx - bWidth/2 + 10, ny - bHeight/2 - bDepth + 10, bWidth - 20, bHeight/3, 5); ctx.fill();

       // Windows on side wall
       ctx.fillStyle = dayTheme ? '#81ECEC' : '#FDCB6E';
       for(let i=0; i<3; i++) {
           ctx.fillRect(nx - bWidth/2 + 15 + (i * 25), ny + bHeight/2 - 10, 15, 20);
       }
       
       // Hover marker
       if(activeNode === node && !isQuizActive) {
           ctx.fillStyle = dayTheme ? '#1a1a1a' : '#fff';
           ctx.beginPath(); ctx.moveTo(nx, ny - bHeight - 110 + pulse); ctx.lineTo(nx - 15, ny - bHeight - 140 + pulse); ctx.lineTo(nx + 15, ny - bHeight - 140 + pulse); ctx.fill();
       }
    }
  });

  // Draw Vehicles
  npcs.forEach(npc => {
     // Car Shadow
     ctx.fillStyle = shadowColor;
     ctx.beginPath(); ctx.roundRect(npc.x - npc.width/2 + 6, npc.y - npc.height/2 + 6, npc.width, npc.height, 10); ctx.fill();
     
     // 1. Draw Wheels (Tires) - protruding slightly from the side corners
     ctx.fillStyle = '#111827'; // Tire dark color
     const tireW = 12;
     const tireH = 18;
     
     if (npc.vx !== 0) { // Horizontal car
         ctx.fillRect(npc.x - npc.width/2 + 10, npc.y - npc.height/2 - 2, tireH, tireW);
         ctx.fillRect(npc.x - npc.width/2 + 10, npc.y + npc.height/2 - 10, tireH, tireW);
         ctx.fillRect(npc.x + npc.width/2 - 25, npc.y - npc.height/2 - 2, tireH, tireW);
         ctx.fillRect(npc.x + npc.width/2 - 25, npc.y + npc.height/2 - 10, tireH, tireW);
     } else { // Vertical car
         ctx.fillRect(npc.x - npc.width/2 - 2, npc.y - npc.height/2 + 10, tireW, tireH);
         ctx.fillRect(npc.x + npc.width/2 - 10, npc.y - npc.height/2 + 10, tireW, tireH);
         ctx.fillRect(npc.x - npc.width/2 - 2, npc.y + npc.height/2 - 25, tireW, tireH);
         ctx.fillRect(npc.x + npc.width/2 - 10, npc.y + npc.height/2 - 25, tireW, tireH);
     }

     // 2. Draw Bumper bars
     ctx.fillStyle = '#6B7280'; // Silver bumper
     if (npc.vx !== 0) {
         ctx.fillRect(npc.x - npc.width/2 - 2, npc.y - npc.height/2 + 8, 4, npc.height - 16);
         ctx.fillRect(npc.x + npc.width/2 - 2, npc.y - npc.height/2 + 8, 4, npc.height - 16);
     } else {
         ctx.fillRect(npc.x - npc.width/2 + 8, npc.y - npc.height/2 - 2, npc.width - 16, 4);
         ctx.fillRect(npc.x - npc.width/2 + 8, npc.y + npc.height/2 - 2, npc.width - 16, 4);
     }

     // 3. Draw Car Body (Main Hull)
     ctx.fillStyle = npc.color;
     ctx.beginPath(); ctx.roundRect(npc.x - npc.width/2, npc.y - npc.height/2, npc.width, npc.height, 10); ctx.fill();
     ctx.strokeStyle = '#111827'; ctx.lineWidth = 3.5; ctx.stroke();

     // 4. Draw Roof Cabin & Windshield details
     ctx.fillStyle = 'rgba(17, 24, 39, 0.2)'; 
     
     if (npc.vx !== 0) { // Horizontal Cabin
         const dir = npc.vx > 0 ? 1 : -1;
         ctx.beginPath();
         ctx.roundRect(npc.x - npc.width/2 + 15, npc.y - npc.height/2 + 5, npc.width - 30, npc.height - 10, 6);
         ctx.fill();
         ctx.stroke();

         ctx.fillStyle = dayTheme ? 'rgba(129, 236, 236, 0.85)' : 'rgba(253, 203, 110, 0.85)';
         
         if (dir > 0) {
             ctx.fillRect(npc.x + npc.width/2 - 25, npc.y - npc.height/2 + 7, 6, npc.height - 14);
             ctx.fillRect(npc.x - npc.width/2 + 15, npc.y - npc.height/2 + 7, 5, npc.height - 14); 
         } else {
             ctx.fillRect(npc.x - npc.width/2 + 19, npc.y - npc.height/2 + 7, 6, npc.height - 14);
             ctx.fillRect(npc.x + npc.width/2 - 20, npc.y - npc.height/2 + 7, 5, npc.height - 14); 
         }
         ctx.fillRect(npc.x - npc.width/2 + 22, npc.y - npc.height/2 + 4, npc.width - 44, 2);
         ctx.fillRect(npc.x - npc.width/2 + 22, npc.y + npc.height/2 - 6, npc.width - 44, 2);
     } else { // Vertical Cabin
         const dir = npc.vy > 0 ? 1 : -1;
         ctx.beginPath();
         ctx.roundRect(npc.x - npc.width/2 + 5, npc.y - npc.height/2 + 15, npc.width - 10, npc.height - 30, 6);
         ctx.fill();
         ctx.stroke();

         ctx.fillStyle = dayTheme ? 'rgba(129, 236, 236, 0.85)' : 'rgba(253, 203, 110, 0.85)';
         if (dir > 0) {
             ctx.fillRect(npc.x - npc.width/2 + 7, npc.y + npc.height/2 - 25, npc.width - 14, 6); 
             ctx.fillRect(npc.x - npc.width/2 + 7, npc.y - npc.height/2 + 15, npc.width - 14, 5); 
         } else {
             ctx.fillRect(npc.x - npc.width/2 + 7, npc.y - npc.height/2 + 19, npc.width - 14, 6); 
             ctx.fillRect(npc.x - npc.width/2 + 7, npc.y + npc.height/2 - 20, npc.width - 14, 5); 
         }
         ctx.fillRect(npc.x - npc.width/2 + 4, npc.y - npc.height/2 + 22, 2, npc.height - 44);
         ctx.fillRect(npc.x + npc.width/2 - 6, npc.y - npc.height/2 + 22, 2, npc.height - 44);
     }

     // 5. Headlights and Taillights glow cones at night
     if (!dayTheme) {
         if (npc.vx > 0) {
             ctx.fillStyle = '#FFFFFF';
             ctx.fillRect(npc.x + npc.width/2 - 2, npc.y - npc.height/2 + 8, 3, 6);
             ctx.fillRect(npc.x + npc.width/2 - 2, npc.y + npc.height/2 - 14, 3, 6);
             ctx.fillStyle = '#EF4444';
             ctx.fillRect(npc.x - npc.width/2 - 1, npc.y - npc.height/2 + 8, 3, 6);
             ctx.fillRect(npc.x - npc.width/2 - 1, npc.y + npc.height/2 - 14, 3, 6);

             ctx.fillStyle = 'rgba(255, 243, 176, 0.22)';
             ctx.beginPath();
             ctx.moveTo(npc.x + npc.width/2, npc.y - 12);
             ctx.lineTo(npc.x + 220, npc.y - 65);
             ctx.lineTo(npc.x + 220, npc.y + 65);
             ctx.lineTo(npc.x + npc.width/2, npc.y + 12);
             ctx.fill();
         }
         else if (npc.vx < 0) {
             ctx.fillStyle = '#FFFFFF';
             ctx.fillRect(npc.x - npc.width/2 - 1, npc.y - npc.height/2 + 8, 3, 6);
             ctx.fillRect(npc.x - npc.width/2 - 1, npc.y + npc.height/2 - 14, 3, 6);
             ctx.fillStyle = '#EF4444';
             ctx.fillRect(npc.x + npc.width/2 - 2, npc.y - npc.height/2 + 8, 3, 6);
             ctx.fillRect(npc.x + npc.width/2 - 2, npc.y + npc.height/2 - 14, 3, 6);

             ctx.fillStyle = 'rgba(255, 243, 176, 0.22)';
             ctx.beginPath();
             ctx.moveTo(npc.x - npc.width/2, npc.y - 12);
             ctx.lineTo(npc.x - 220, npc.y - 65);
             ctx.lineTo(npc.x - 220, npc.y + 65);
             ctx.lineTo(npc.x - npc.width/2, npc.y + 12);
             ctx.fill();
         }
         else if (npc.vy > 0) {
             ctx.fillStyle = '#FFFFFF';
             ctx.fillRect(npc.x - npc.width/2 + 8, npc.y + npc.height/2 - 2, 6, 3);
             ctx.fillRect(npc.x + npc.width/2 - 14, npc.y + npc.height/2 - 2, 6, 3);
             ctx.fillStyle = '#EF4444';
             ctx.fillRect(npc.x - npc.width/2 + 8, npc.y - npc.height/2 - 1, 6, 3);
             ctx.fillRect(npc.x + npc.width/2 - 14, npc.y - npc.height/2 - 1, 6, 3);

             ctx.fillStyle = 'rgba(255, 243, 176, 0.22)';
             ctx.beginPath();
             ctx.moveTo(npc.x - 12, npc.y + npc.height/2);
             ctx.lineTo(npc.x - 65, npc.y + 220);
             ctx.lineTo(npc.x + 65, npc.y + 220);
             ctx.lineTo(npc.x + 12, npc.y + npc.height/2);
             ctx.fill();
         }
         else if (npc.vy < 0) {
             ctx.fillStyle = '#FFFFFF';
             ctx.fillRect(npc.x - npc.width/2 + 8, npc.y - npc.height/2 - 1, 6, 3);
             ctx.fillRect(npc.x + npc.width/2 - 14, npc.y - npc.height/2 - 1, 6, 3);
             ctx.fillStyle = '#EF4444';
             ctx.fillRect(npc.x - npc.width/2 + 8, npc.y + npc.height/2 - 2, 6, 3);
             ctx.fillRect(npc.x + npc.width/2 - 14, npc.y + npc.height/2 - 2, 6, 3);

             ctx.fillStyle = 'rgba(255, 243, 176, 0.22)';
             ctx.beginPath();
             ctx.moveTo(npc.x - 12, npc.y - npc.height/2);
             ctx.lineTo(npc.x - 65, npc.y - 220);
             ctx.lineTo(npc.x + 65, npc.y - 220);
             ctx.lineTo(npc.x + 12, npc.y - npc.height/2);
             ctx.fill();
         }
     }
  });

  // Draw Strangers
  drawStrangers(ctx, t, shadowColor);

  // Draw Player (Stylized with walking leg animations and cute body parts)
  ctx.save();
  ctx.translate(player.x, player.y);
  
  // Shadow
  ctx.fillStyle = shadowColor;
  ctx.beginPath(); ctx.ellipse(0, 12, 18, 9, 0, 0, Math.PI*2); ctx.fill();

  const isStunned = roadMessage && roadMessage.includes("Look both ways");
  if (isStunned) {
      const wobble = Math.sin(t * 0.05) * 4;
      ctx.translate(wobble, 0);
  }

  // Player Rotation Angle preservation
  if (player.vx !== 0 || player.vy !== 0) {
    player.angle = Math.atan2(player.vy, player.vx) + Math.PI/2;
  }
  if (player.angle) {
    ctx.rotate(player.angle);
  }

  const pPhase = t * 0.015 * (Math.abs(player.vx) + Math.abs(player.vy) > 0 ? 1 : 0);
  const bump = Math.abs(Math.sin(pPhase)) * 8;
  ctx.translate(0, -bump);

  // Animated swinging feet (Detailed sneakers with white soles)
  const isMoving = Math.abs(player.vx) + Math.abs(player.vy) > 0;
  const legSwing = isMoving ? Math.sin(pPhase) * 10 : 0;
  ctx.fillStyle = '#1F2937'; // Sneaker base
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 2;
  
  // Left foot
  ctx.save();
  ctx.translate(-9, 8 + legSwing);
  ctx.beginPath(); ctx.roundRect(-3, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  // White sole
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-3, 6, 6, 2.5);
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 1; ctx.strokeRect(-3, 6, 6, 2.5);
  ctx.restore();

  // Right foot
  ctx.fillStyle = '#1F2937';
  ctx.save();
  ctx.translate(3, 8 - legSwing);
  ctx.beginPath(); ctx.roundRect(-3, 0, 6, 8, 2.5); ctx.fill(); ctx.stroke();
  // White sole
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-3, 6, 6, 2.5);
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 1; ctx.strokeRect(-3, 6, 6, 2.5);
  ctx.restore();

  // Animated swinging arms (swings opposite to movement phase)
  const armSwing = isMoving ? Math.sin(pPhase) * 20 : 0;
  
  // Left Arm
  ctx.save();
  ctx.translate(-15, -6);
  ctx.rotate(-armSwing * Math.PI / 180);
  ctx.fillStyle = '#1CB0F6';
  ctx.beginPath(); ctx.roundRect(-2, -5, 4, 14, 2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.stroke();
  // Hand
  ctx.fillStyle = '#FFC800';
  ctx.beginPath(); ctx.arc(0, 9, 3, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();

  // Right Arm
  ctx.save();
  ctx.translate(15, -6);
  ctx.rotate(armSwing * Math.PI / 180);
  ctx.fillStyle = '#1CB0F6';
  ctx.beginPath(); ctx.roundRect(-2, -5, 4, 14, 2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.stroke();
  // Hand
  ctx.fillStyle = '#FFC800';
  ctx.beginPath(); ctx.arc(0, 9, 3, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();

  // Torso / Body (Gradient hoodie)
  const bodyGrad = ctx.createLinearGradient(0, -14, 0, 9);
  bodyGrad.addColorStop(0, '#1CB0F6');
  bodyGrad.addColorStop(1, '#0C80C6');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath(); ctx.roundRect(-14, -14, 28, 23, 8); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 3; ctx.stroke();

  // Backpack Straps (Drawn on the body)
  ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, -14); ctx.lineTo(-8, 9);
  ctx.moveTo(8, -14); ctx.lineTo(8, 9);
  ctx.stroke();
  // Strap buckles
  ctx.fillStyle = '#FFC800';
  ctx.fillRect(-9.5, -3, 3, 4);
  ctx.fillRect(6.5, -3, 3, 4);

  // Backpack (Gradient detailed bag)
  const backGrad = ctx.createLinearGradient(-9, 4, 9, 16);
  backGrad.addColorStop(0, '#EF4444');
  backGrad.addColorStop(1, '#B91C1C');
  ctx.fillStyle = backGrad;
  ctx.beginPath(); ctx.roundRect(-9, 4, 18, 12, 4); ctx.fill(); 
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.stroke();
  // Pocket lines
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-6, 8); ctx.lineTo(6, 8);
  ctx.moveTo(-6, 11); ctx.lineTo(6, 11);
  ctx.stroke();

  // Head / Helmet (Futuristic Explorer Helmet with Visor and headphones)
  ctx.save();
  ctx.translate(0, -9);
  
  // Helmet Base (Radial Gradient)
  const headGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, 14);
  headGrad.addColorStop(0, '#FFFFFF');
  headGrad.addColorStop(0.3, '#FFD54F');
  headGrad.addColorStop(1, '#FFB300');
  ctx.fillStyle = headGrad;
  ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 3; ctx.stroke();

  // Visor
  ctx.fillStyle = '#111827';
  ctx.beginPath(); ctx.roundRect(-9, -8, 18, 10, 4); ctx.fill();
  ctx.strokeStyle = 'var(--color-primary)'; ctx.lineWidth = 1.5; ctx.stroke();
  // Reflection shine
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.moveTo(-6, -6); ctx.lineTo(2, -6); ctx.lineTo(-1, -4); ctx.lineTo(-6, -4);
  ctx.closePath(); ctx.fill();
  // Visor indicator
  ctx.fillStyle = '#10B981';
  ctx.beginPath(); ctx.arc(5, -3, 1.5, 0, Math.PI*2); ctx.fill();

  // Headphones
  ctx.fillStyle = '#374151';
  // Left ear cup
  ctx.beginPath(); ctx.ellipse(-14, 0, 3, 6, 0, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'var(--color-yellow)';
  ctx.beginPath(); ctx.arc(-14, 0, 1.5, 0, Math.PI*2); ctx.fill();
  // Right ear cup
  ctx.fillStyle = '#374151';
  ctx.beginPath(); ctx.ellipse(14, 0, 3, 6, 0, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'var(--color-yellow)';
  ctx.beginPath(); ctx.arc(14, 0, 1.5, 0, Math.PI*2); ctx.fill();
  // Headband
  ctx.strokeStyle = '#374151'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, 14, Math.PI, 0); ctx.stroke();

  ctx.restore();


  // Stun Stars animation
  if (isStunned) {
      ctx.save();
      ctx.translate(0, -28);
      const numStars = 3;
      const radius = 10;
      const speed = t * 0.008;
      for (let i = 0; i < numStars; i++) {
          const angle = speed + (i * Math.PI * 2) / numStars;
          const sx = Math.cos(angle) * radius;
          const sy = Math.sin(angle) * radius * 0.4;
          ctx.fillStyle = '#F59E0B'; // Golden Amber
          ctx.beginPath();
          ctx.arc(sx, sy, 3, 0, Math.PI * 2);
          ctx.fill();
      }
      ctx.restore();
  }

  // Flashlight if night
  if (!dayTheme && !isQuizActive) {
      const grad = ctx.createLinearGradient(0, 0, 0, -250);
      grad.addColorStop(0, 'rgba(255, 255, 200, 0.45)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-80, -300); ctx.lineTo(80, -300); ctx.fill();
  }
  ctx.restore();

  // Draw Wind Lines (Parallax Background Movement)
  drawWindLines(ctx);

  // Draw Clouds Shadows (Flat for maximum performance, no slow native shadowColor)
  clouds.forEach(c => {
      ctx.fillStyle = dayTheme ? 'rgba(0,0,0,0.03)' : 'rgba(0,0,0,0.18)';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y + 120, c.size/2, c.size/4, 0, 0, Math.PI*2);
      ctx.ellipse(c.x + c.size/2, c.y + 140, c.size/3, c.size/6, 0, 0, Math.PI*2);
      ctx.ellipse(c.x - c.size/2, c.y + 140, c.size/3, c.size/6, 0, 0, Math.PI*2);
      ctx.fill();
  });

  // Draw Clouds Overlay (Parallax)
  clouds.forEach(c => {
      ctx.fillStyle = dayTheme ? 'rgba(255,255,255,0.7)' : 'rgba(20,20,40,0.6)';
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.size/2, 0, Math.PI*2);
      ctx.arc(c.x + c.size/2, c.y + 20, c.size/3, 0, Math.PI*2);
      ctx.arc(c.x - c.size/2, c.y + 20, c.size/3, 0, Math.PI*2);
      ctx.fill();
  });

  ctx.restore();

  // HUD Prompts
  if (roadMessage) {
    ctx.fillStyle = 'rgba(26,26,26,0.9)';
    ctx.beginPath(); ctx.roundRect(canvas.width/2 - 300, 20, 600, 60, 16); ctx.fill();
    ctx.strokeStyle = '#FFC800'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#FFC800';
    ctx.font = 'bold 22px Fredoka, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(roadMessage, canvas.width/2, 50);
  } else if (activeNode && activeNode.type === 'section' && !activeNode.data.solved && !isQuizActive) {
    const txt = `🏢 Enter ${activeNode.data.name} (Press E)`;
    ctx.fillStyle = '#1CB0F6';
    ctx.beginPath(); ctx.roundRect(canvas.width/2 - 250, 20, 500, 60, 16); ctx.fill();
    ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '800 24px Fredoka, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt, canvas.width/2, 52);
  }
}

function checkProximity() {
  let closestDist = Infinity, closestNode = null;
  allNodes.forEach(node => {
    const dist = Math.hypot(player.x - node.data.x, player.y - node.data.z);
    if (dist < node.radius + 60 && dist < closestDist) {
      closestDist = dist;
      closestNode = node;
    }
  });
  activeNode = closestNode;
}

let activeQuizNode = null, activeQuizIndex = 0;

function openQuiz(node) {
  isQuizActive = true;
  activeQuizNode = node;
  activeQuizIndex = 0;
  player.vx = 0; player.vy = 0;

  // Find matching right index (0-indexed in rightsData)
  const rightMap = {
      "art21a": 0,
      "art24": 1,
      "pocso": 2,
      "art19": 3
  };
  const rightIndex = rightMap[node.parentIsland.id];
  
  const studyStoryBtn = document.getElementById('btn-study-story');
  const studyFlashBtn = document.getElementById('btn-study-flashcards');
  
  if (studyStoryBtn && studyFlashBtn) {
      if (rightIndex !== undefined) {
          studyStoryBtn.style.display = 'inline-block';
          studyFlashBtn.style.display = 'inline-block';
          
          studyStoryBtn.onclick = () => {
              if (window.openAudioPlayer) {
                  window.openAudioPlayer(rightIndex);
              }
          };
          
          studyFlashBtn.onclick = () => {
              if (window.openLearningQuiz) {
                  window.openLearningQuiz(rightIndex);
              }
          };
      } else {
          studyStoryBtn.style.display = 'none';
          studyFlashBtn.style.display = 'none';
      }
  }

  document.getElementById('quiz-overlay').style.display = 'flex';
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const dat = activeQuizNode.data;
  const qz = dat.quizzes[activeQuizIndex];
  const parent = activeQuizNode.parentIsland;

  document.getElementById('quiz-island-badge').textContent = `${parent.icon} ${parent.name}`;
  document.getElementById('quiz-section-tag').textContent = `📍 ${dat.name} (Question ${activeQuizIndex + 1} of ${dat.quizzes.length})`;
  document.getElementById('quiz-question').textContent = qz.question;

  const opts = document.getElementById('quiz-options');
  opts.innerHTML = '';
  qz.options.forEach((opt, idx) => {
    const b = document.createElement('button');
    b.className = 'q-opt';
    b.textContent = opt;
    b.onclick = () => selectAnswer(idx, b, qz);
    opts.appendChild(b);
  });

  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-fun-fact').style.display = 'none';
  document.getElementById('quiz-close-btn').style.display = 'none';
}

function selectAnswer(idx, btn, qz) {
  const allBtns = document.getElementById('quiz-options').querySelectorAll('.q-opt');
  allBtns.forEach(b => b.disabled = true);

  const fb = document.getElementById('quiz-feedback');
  if (idx === qz.answer) {
    btn.classList.add('correct');
    fb.innerHTML = "✨ Correct!";
    fb.style.color = "var(--color-green)";
  } else {
    btn.classList.add('wrong');
    allBtns[qz.answer].classList.add('correct');
    fb.textContent = "❌ Not quite! Read below.";
    fb.style.color = "var(--color-red)";
  }

  const factEl = document.getElementById('quiz-fun-fact');
  factEl.textContent = `💡 Fact: ${qz.funFact}`;
  factEl.style.display = 'block';

  const cb = document.getElementById('quiz-close-btn');
  cb.textContent = (activeQuizIndex < activeQuizNode.data.quizzes.length - 1) ? "➡️ Next Question" : "🏢 Claim Building!";
  cb.style.display = 'block';
  cb.onclick = () => {
    if (activeQuizIndex < activeQuizNode.data.quizzes.length - 1) {
      activeQuizIndex++;
      renderQuizQuestion();
    } else finishVillageQuiz();
  };
}

// Student Progress Sync function
window.syncStudentProgress = async function(studentData) {
    const badge = document.getElementById('sync-status-badge');
    try {
        const response = await fetch(getApiUrl('/api/save-progress'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        const result = await response.json();
        if (result.success) {
            if (badge) {
                badge.innerHTML = '<i class="ri-checkbox-circle-fill"></i> Server Synced';
                badge.style.color = 'var(--color-green)';
            }
            return true;
        } else {
            throw new Error(result.error);
        }
    } catch (e) {
        console.warn("Failed to sync progress with server:", e);
        if (badge) {
            badge.innerHTML = '<i class="ri-wifi-off-line"></i> Offline (Local)';
            badge.style.color = 'var(--color-yellow)';
        }
        return false;
    }
};

function finishVillageQuiz() {
  if (!activeQuizNode.data.solved) {
      activeQuizNode.data.solved = true;
      solvedQuizzes++;
      document.getElementById('score-num').textContent = solvedQuizzes;
      
      // Save student score to localStorage
      if (window.currentUser) {
          window.currentUser.score = solvedQuizzes;
          let students = [];
          try {
              students = JSON.parse(localStorage.getItem('nyaaysetu_students') || '[]');
              if (!Array.isArray(students)) students = [];
          } catch (err) {
              students = [];
          }
          let idx = students.findIndex(s => s.name === window.currentUser.name);
          if (idx !== -1) {
              students[idx].score = solvedQuizzes;
          } else {
              students.push({
                  name: window.currentUser.name,
                  class: window.currentUser.class,
                  section: window.currentUser.section,
                  score: solvedQuizzes,
                  role: 'Student'
              });
          }
          localStorage.setItem('nyaaysetu_students', JSON.stringify(students));
          
          // Trigger server database sync
          window.syncStudentProgress(window.currentUser);
      }

      fireConfetti();
  }
  closeQuiz();
  if (solvedQuizzes >= totalQuizzes && totalQuizzes > 0) {
    document.getElementById('victory-score').textContent = `Score: ${solvedQuizzes} / ${totalQuizzes}`;
    document.getElementById('victory-screen').style.display = 'flex';
  }
}

function closeQuiz() {
    isQuizActive = false;
    document.getElementById('quiz-overlay').style.display = 'none';
}
window.closeQuiz = closeQuiz;

function resetGame() {
  solvedQuizzes = 0;
  document.getElementById('score-num').textContent = '0';
  allNodes.forEach(n => { if (n.type === 'section') n.data.solved = false; });
  document.getElementById('victory-screen').style.display = 'none';
}
window.resetGame = resetGame;

// Confetti reuse
function fireConfetti() {
  const cnvs = document.getElementById('confetti-canvas');
  if (!cnvs) return;
  const cctx = cnvs.getContext('2d');
  cnvs.width = window.innerWidth;
  cnvs.height = window.innerHeight;

  const particles = [];
  const colors = ['#1CB0F6', '#58CC02', '#FF4B4B', '#FFC800', '#FF9600'];

  for (let i = 0; i < 150; i++) {
    particles.push({ x: cnvs.width / 2, y: cnvs.height / 2 + (Math.random() * 200 - 100), vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20 - 5, size: Math.random() * 10 + 5, color: colors[Math.floor(Math.random() * colors.length)] });
  }

  function renderConfetti() {
    cctx.clearRect(0, 0, cnvs.width, cnvs.height);
    let alive = false;
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.5; // gravity
      if (p.y < cnvs.height) { alive = true; cctx.fillStyle = p.color; cctx.beginPath(); cctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); cctx.fill(); }
    });
    if (alive) requestAnimationFrame(renderConfetti);
    else cctx.clearRect(0, 0, cnvs.width, cnvs.height);
  }
  renderConfetti();
}

let pendingRole = null;

window.showLoginStep2 = function(role) {
    pendingRole = role;
    document.getElementById('login-step-1').style.display = 'none';
    document.getElementById('login-step-2').style.display = 'block';
    
    // Reset borders & errors
    document.getElementById('explorer-name').style.borderColor = '';
    document.getElementById('login-teacher-username').style.borderColor = '';
    document.getElementById('login-teacher-password').style.borderColor = '';
    document.getElementById('pin-error').style.display = 'none';

    // Toggle field visibility depending on role
    if (role === 'Student') {
        document.getElementById('login-student-fields').style.display = 'flex';
        document.getElementById('login-teacher-group').style.display = 'none';
    } else {
        document.getElementById('login-student-fields').style.display = 'none';
        document.getElementById('login-teacher-group').style.display = 'block';
    }

    const title = document.getElementById('step2-title');
    if (title) {
        title.innerHTML = role === 'Student' ? '🎓 Student Details' : '📝 Educator Details';
    }
};

window.cancelLogin = function() {
    pendingRole = null;
    document.getElementById('login-step-2').style.display = 'none';
    document.getElementById('login-step-1').style.display = 'block';
    document.getElementById('pin-error').style.display = 'none';
    document.getElementById('explorer-name').style.borderColor = '';
    document.getElementById('explorer-class').style.borderColor = '';
    document.getElementById('explorer-section').style.borderColor = '';
    document.getElementById('login-teacher-username').style.borderColor = '';
    document.getElementById('login-teacher-password').style.borderColor = '';
};

// Open/Close Dashboard Modal
window.openDashboardModal = function() {
    refreshDashboard();
    document.getElementById('dashboard-overlay').style.display = 'flex';
};

window.closeDashboardModal = function() {
    document.getElementById('dashboard-overlay').style.display = 'none';
};

// Teacher Dashboard Logic
window.refreshDashboard = async function() {
    let tbody = document.getElementById('dashboard-table-body');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem;">Loading data from server...</td></tr>';
    
    let students = [];
    let synced = false;
    try {
        const response = await fetch(getApiUrl('/api/get-students'));
        students = await response.json();
        synced = true;
        localStorage.setItem('nyaaysetu_students', JSON.stringify(students));
    } catch (e) {
        console.warn("Failed to fetch students from server, falling back to local cache:", e);
        try {
            students = JSON.parse(localStorage.getItem('nyaaysetu_students') || '[]');
            if (!Array.isArray(students)) students = [];
        } catch (err) {
            students = [];
        }
    }
    
    tbody.innerHTML = '';
    if(students.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 2rem;">No students have played yet. ${synced ? '' : '(Server offline)'}</td></tr>`;
        return;
    }
    
    students.forEach(s => {
        let tr = document.createElement('tr');
        tr.style.borderBottom = '2px solid rgba(0,0,0,0.1)';
        tr.innerHTML = `
            <td style="padding: 1rem; text-align: left;">${s.name}</td>
            <td style="padding: 1rem; text-align: left;">${s.class || '-'}</td>
            <td style="padding: 1rem; text-align: left;">${s.section || '-'}</td>
            <td style="padding: 1rem; text-align: left; font-weight: bold; color: var(--color-green);">${s.score || 0}</td>
            <td style="padding: 1rem; text-align: left;">${(s.score || 0) >= 5 ? '🌟 Champion' : '📚 Learning'}</td>
        `;
        tbody.appendChild(tr);
    });
};

// Re-start game upon overlay form submit
async function startExplorerGame() {
  let name = "";
  let dbEntry = { name: "", score: 0, class: '-', section: '-', role: pendingRole };

  // Reset input borders
  document.getElementById('explorer-name').style.borderColor = '';
  document.getElementById('login-teacher-username').style.borderColor = '';
  document.getElementById('login-teacher-password').style.borderColor = '';
  document.getElementById('pin-error').style.display = 'none';

  if (pendingRole === 'Staff') {
      const usernameInput = document.getElementById('login-teacher-username');
      const passwordInput = document.getElementById('login-teacher-password');
      const u = usernameInput.value.trim();
      const p = passwordInput.value;

      if (!u) {
          usernameInput.style.borderColor = 'var(--color-pink)';
          return;
      }
      if (!p) {
          passwordInput.style.borderColor = 'var(--color-pink)';
          return;
      }

      // Validate via API
      let success = false;
      try {
          const response = await fetch(getApiUrl('/api/teacher-login'), {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ username: u, password: p })
          });
          const result = await response.json();
          success = result.success;
      } catch (e) {
          console.warn("Auth server offline, falling back to local verification:", e);
          // Local fallback matching credentials
          success = (u === "educator_setu_admin" && p === "NyaaySetu_Secure_2026_Educator");
      }

      if (!success) {
          passwordInput.style.borderColor = 'var(--color-pink)';
          document.getElementById('pin-error').style.display = 'block';
          return;
      }

      name = u;
      dbEntry.name = u;
  } else {
      const nameInput = document.getElementById('explorer-name');
      name = nameInput.value.trim();
      if (!name) {
          nameInput.style.borderColor = 'var(--color-pink)';
          return; 
      }
      dbEntry.name = name;
      dbEntry.class = document.getElementById('explorer-class').value || '-';
      dbEntry.section = document.getElementById('explorer-section').value || '-';
  }
  
  window.currentUser = dbEntry;

  // Greeting Message & UI elements visibility depending on role
  let greetingTxt = "";
  const navDash = document.getElementById('nav-dashboard');
  
  if (pendingRole === 'Staff') {
      greetingTxt = `Hello Teacher ${name} 👋`;
      if (navDash) navDash.style.display = 'inline-block';
      openDashboardModal();
  } else {
      greetingTxt = `Hello ${name}, Class ${dbEntry.class} Sec ${dbEntry.section} 🚀`;
      if (navDash) navDash.style.display = 'none';
      
      // Save student profile to localStorage if they don't exist
      let students = [];
      try {
          students = JSON.parse(localStorage.getItem('nyaaysetu_students') || '[]');
          if (!Array.isArray(students)) students = [];
      } catch (err) {
          students = [];
      }
      let exists = students.find(s => s.name === name);
      if (!exists) {
          students.push(dbEntry);
          localStorage.setItem('nyaaysetu_students', JSON.stringify(students));
      } else {
          window.currentUser.score = exists.score;
          solvedQuizzes = exists.score;
          document.getElementById('score-num').textContent = solvedQuizzes;
      }
      
      // Sync to database
      await window.syncStudentProgress(window.currentUser);
  }
  
  document.getElementById('nav-greeting').textContent = greetingTxt;
  document.getElementById('start-overlay').style.display = 'none';

  // Set up player initial position
  player.x = 0; player.y = 0; player.vx = 0; player.vy = 0; player.angle = 0;
  cameraX = 0; cameraY = 0;
  
  // Re-spawn NPCs to ensure active positioning
  spawnNPCs();
  spawnStrangers();
  spawnWindLines();
  
  if (pendingRole !== 'Staff') {
      resetGame();
  }
  
  // Trigger game loop
  gameStarted = true;
  lastTime = performance.now();
  requestAnimationFrame(animate);

  // Clear inputs and cancel step states
  document.getElementById('explorer-name').value = '';
  document.getElementById('explorer-class').value = '5';
  document.getElementById('explorer-section').value = 'A';
  document.getElementById('login-teacher-username').value = '';
  document.getElementById('login-teacher-password').value = '';
  cancelLogin();
}
window.startExplorerGame = startExplorerGame;

function logoutExplorer() {
  window.stopAudioStory();
  
  window.currentUser = null;
  
  // Hide educator items
  const navDash = document.getElementById('nav-dashboard');
  if (navDash) navDash.style.display = 'none';
  
  document.getElementById('explorer-name').value = '';
  document.getElementById('explorer-class').value = '5';
  document.getElementById('explorer-section').value = 'A';
  document.getElementById('login-teacher-username').value = '';
  document.getElementById('login-teacher-password').value = '';
  
  cancelLogin();
  
  document.getElementById('start-overlay').style.display = 'flex';
  gameStarted = false;
  resetGame();
}
window.logoutExplorer = logoutExplorer;

// Theme Toggles
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    if (newTheme === 'dark') {
        document.body.classList.add('dark-mode');
        localStorage.setItem('nyaaysetu_theme', 'dark');
        const btn = document.getElementById('theme-btn');
        if(btn) btn.innerHTML = '<i class="ri-sun-fill"></i>';
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('nyaaysetu_theme', 'light');
        const btn = document.getElementById('theme-btn');
        if(btn) btn.innerHTML = '<i class="ri-moon-fill"></i>';
    }
}
window.toggleTheme = toggleTheme;

function initTheme() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('nyaaysetu_theme');
    const isDark = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
        html.setAttribute('data-theme', 'dark');
        document.body.classList.add('dark-mode');
        const btn = document.getElementById('theme-btn');
        if(btn) btn.innerHTML = '<i class="ri-sun-fill"></i>';
    } else {
        html.setAttribute('data-theme', 'light');
        document.body.classList.remove('dark-mode');
        const btn = document.getElementById('theme-btn');
        if(btn) btn.innerHTML = '<i class="ri-moon-fill"></i>';
    }
}

// -------------------------------------------------------------
// STANDALONE RIGHTS LIBRARY & STORIES MODAL HANDLERS
// -------------------------------------------------------------
function openLibraryModal() {
    renderRights();
    document.getElementById('library-overlay').style.display = 'flex';
}
window.openLibraryModal = openLibraryModal;

function closeLibraryModal() {
    document.getElementById('library-overlay').style.display = 'none';
}
window.closeLibraryModal = closeLibraryModal;

function openStoriesModal() {
    renderStories();
    document.getElementById('stories-overlay').style.display = 'flex';
}
window.openStoriesModal = openStoriesModal;

function closeStoriesModal() {
    window.stopAudioStory();
    document.getElementById('stories-overlay').style.display = 'none';
}
window.closeStoriesModal = closeStoriesModal;

// Render Rights Library Flip Cards
function renderRights() {
    const grid = document.getElementById('rights-grid');
    if (!grid) return;
    grid.innerHTML = '';

    window.activeRightsData.forEach((right, index) => {
        const cardHtml = `
            <div class="right-card" onclick="if(!event.target.closest('button')) this.classList.toggle('flipped')">
                <div class="card-inner">
                    <div class="card-front" style="border-color: ${right.color}">
                        <div class="card-cover" style="background-image: url('../assets/${right.id === 1 ? "education" : right.id === 2 ? "safety" : right.id === 3 ? "childline" : "freedom"}_cover.png')"></div>
                        <div class="card-content-area">
                            <div class="card-icon" style="background-color: ${right.color}; box-shadow: 0 10px 20px ${right.color}66;">
                                <i class="${right.icon}"></i>
                            </div>
                            <h3>${right.title}</h3>
                            <p>${right.shortDesc}</p>
                            <p class="text-muted mt-4" style="font-size: 0.9rem; font-weight: bold;"><i class="ri-refresh-line"></i> Click to flip</p>
                        </div>
                    </div>
                    <div class="card-back" style="background-color: ${right.color}; border: 4px solid white; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <h3>${right.title}</h3>
                            <p class="mt-3" style="color: white; font-size: 1.1rem; line-height: 1.5;">${right.detail}</p>
                        </div>
                        <button class="btn" style="margin-top: 1rem; width: 100%; border: 3px solid white; color: white; background: rgba(0,0,0,0.15); font-weight: 800; border-radius: 12px; box-shadow: none;" onclick="event.stopPropagation(); openLearningQuiz(${index})">
                            Take Quiz <i class="ri-quill-pen-line"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += cardHtml;
    });
}
window.renderRights = renderRights;

// Learning Quiz logic inside overlay
let currentLearningData = null;
let currentLearningIndex = 0;
let learningScore = 0;

function openLearningQuiz(rightIndex) {
    currentLearningData = window.activeRightsData[rightIndex];
    currentLearningIndex = 0;
    learningScore = 0;
    
    document.getElementById('learning-quiz-island-badge').style.background = currentLearningData.color;
    document.getElementById('learning-quiz-island-badge').innerHTML = `<i class="${currentLearningData.icon}"></i> ${currentLearningData.title}`;
    
    document.getElementById('learning-victory-screen').style.display = 'none';
    document.getElementById('learning-quiz-box').style.display = 'block';
    document.getElementById('learning-quiz-overlay').style.display = 'flex';
    
    loadLearningQuestion();
}
window.openLearningQuiz = openLearningQuiz;

function loadLearningQuestion() {
    const qz = currentLearningData.flashcardQuiz[currentLearningIndex];
    
    document.getElementById('learning-quiz-tag').textContent = `Question ${currentLearningIndex + 1} of ${currentLearningData.flashcardQuiz.length}`;
    document.getElementById('learning-quiz-question').textContent = qz.q;

    const opts = document.getElementById('learning-quiz-options');
    opts.innerHTML = '';

    qz.options.forEach((opt, idx) => {
        const b = document.createElement('button');
        b.className = 'q-opt';
        b.textContent = opt;
        b.onclick = () => selectLearningAnswer(idx, b, qz);
        opts.appendChild(b);
    });

    document.getElementById('learning-quiz-feedback').textContent = '';
    
    const nextBtn = document.getElementById('learning-quiz-next-btn');
    nextBtn.style.display = 'none';
    nextBtn.onclick = () => nextLearningQuestion();
}

function selectLearningAnswer(idx, btn, qz) {
    const allBtns = document.getElementById('learning-quiz-options').querySelectorAll('.q-opt');
    allBtns.forEach(b => b.disabled = true);

    const fb = document.getElementById('learning-quiz-feedback');

    if (idx === qz.a) {
        btn.classList.add('correct');
        fb.textContent = "✨ Correct!";
        fb.style.color = "#00b894";
        learningScore++;
    } else {
        btn.classList.add('wrong');
        allBtns[qz.a].classList.add('correct');
        fb.textContent = "❌ Not quite!";
        fb.style.color = "#d63031";
    }

    const nextBtn = document.getElementById('learning-quiz-next-btn');
    if (currentLearningIndex < currentLearningData.flashcardQuiz.length - 1) {
        nextBtn.textContent = "➡️ Next Question";
    } else {
        nextBtn.textContent = "🏁 See Results";
    }
    nextBtn.style.display = 'block';
}

function nextLearningQuestion() {
    currentLearningIndex++;
    if (currentLearningIndex < currentLearningData.flashcardQuiz.length) {
        loadLearningQuestion();
    } else {
        finishLearningQuiz();
    }
}

function finishLearningQuiz() {
    document.getElementById('learning-quiz-box').style.display = 'none';
    document.getElementById('learning-victory-screen').style.display = 'flex';
    
    const percentage = learningScore / currentLearningData.flashcardQuiz.length;
    let msg = "Great Try!";
    if (percentage === 1) msg = "Perfect Score! 🏆";
    else if (percentage >= 0.5) msg = "Good Job! 🌟";
    
    document.getElementById('learning-victory-title').textContent = msg;
    document.getElementById('learning-victory-score').textContent = `You scored ${learningScore} out of ${currentLearningData.flashcardQuiz.length}`;
}

function closeLearningQuiz() {
    document.getElementById('learning-quiz-overlay').style.display = 'none';
}
window.closeLearningQuiz = closeLearningQuiz;

// Render Audio Stories cards
function renderStories() {
    const grid = document.getElementById('stories-grid');
    if(!grid) return;
    grid.innerHTML = '';
    
    window.activeRightsData.forEach((right, index) => {
        const hasStory = right.story && right.story.trim() !== "";
        if(!hasStory) return;

        const cardHtml = `
        <div class="right-card" onclick="openAudioPlayer(${index})">
            <div class="card-inner" style="transform: rotateY(0deg);">
                <div class="card-front" style="border-color: ${right.color}; box-shadow: 0 10px 30px ${right.color}40; display: flex; flex-direction: column;">
                    <div class="card-cover" style="background-image: url('../assets/${right.id === 1 ? "education" : right.id === 2 ? "safety" : right.id === 3 ? "childline" : "freedom"}_cover.png')"></div>
                    <div class="card-content-area">
                        <div class="card-icon" style="background-color: ${right.color}; box-shadow: 0 10px 20px ${right.color}66;">
                            <i class="ri-headphone-fill"></i>
                        </div>
                        <h3>${right.title}</h3>
                        <p>${right.shortDesc}</p>
                        <button class="btn btn-primary mt-4" style="width: 100%; background: ${right.color}; border-radius: 12px; box-shadow: none; border-color: ${right.color}">▶️ Listen to Story</button>
                    </div>
                </div>
            </div>
        </div>
        `;
        grid.innerHTML += cardHtml;
    });
}
window.renderStories = renderStories;

// Audio Story Player Logic using TTS
let currentUtterance = null;
let currentStoryText = "";
let currentStoryIndex = 0;

function openAudioPlayer(index) {
    const right = window.activeRightsData[index];
    if (!right || !right.story) return;

    currentStoryText = right.story;
    currentStoryIndex = index;
    document.getElementById('audio-title').textContent = "📖 " + right.title;
    document.getElementById('audio-text').textContent = currentStoryText;

    // Set the cover image in the split player UI
    const coverUrl = `../assets/${right.id === 1 ? "education" : right.id === 2 ? "safety" : right.id === 3 ? "childline" : "freedom"}_cover.png`;
    document.getElementById('audio-player-cover').style.backgroundImage = `url('${coverUrl}')`;

    document.getElementById('audio-player-overlay').style.display = 'flex';
    
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel(); 
    }
}
window.openAudioPlayer = openAudioPlayer;

function closeAudioPlayer() {
    stopAudioStory();
    document.getElementById('audio-player-overlay').style.display = 'none';
}
window.closeAudioPlayer = closeAudioPlayer;

function playAudioStory() {
    if (!window.speechSynthesis) {
        alert("Sorry, your browser doesn't support audio reading!");
        return;
    }
    
    if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        return;
    }

    window.speechSynthesis.cancel();
    
    const voices = window.speechSynthesis.getVoices();
    const activeLang = localStorage.getItem('nyaaysetu_lang') || 'english';
    
    let locale = 'en-US';
    let voiceKeyword = 'female';
    if (activeLang === 'hindi') {
        locale = 'hi-IN';
        voiceKeyword = 'hindi';
    } else if (activeLang === 'kannada') {
        locale = 'kn-IN';
        voiceKeyword = 'kannada';
    }
    
    let hasVoice = false;
    let match = null;
    if (activeLang !== 'english') {
        match = voices.find(v => {
            const vLang = v.lang.toLowerCase();
            const vName = v.name.toLowerCase();
            return vLang.includes(locale.toLowerCase()) || 
                   vLang.includes(locale.split('-')[0]) || 
                   vName.includes(voiceKeyword);
        });
        if (match) hasVoice = true;
    }
    
    let speakText = currentStoryText;
    if (activeLang !== 'english' && !hasVoice) {
        console.warn(`No native voice found for ${activeLang}. Falling back to English audio story.`);
        locale = 'en-US';
        voiceKeyword = 'female';
        
        const mainRights = window.rightsData || (typeof rightsData !== 'undefined' ? rightsData : null);
        if (mainRights && mainRights[currentStoryIndex]) {
            speakText = mainRights[currentStoryIndex].story;
        }
        
        match = voices.find(v => {
            const vLang = v.lang.toLowerCase();
            const vName = v.name.toLowerCase();
            return vLang.includes('en-us') || vLang.includes('en') || vName.includes('female') || vName.includes('zira') || vName.includes('david');
        });
    }

    currentUtterance = new SpeechSynthesisUtterance(speakText);
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1.1;
    currentUtterance.lang = locale;
    if (match) currentUtterance.voice = match;

    window.speechSynthesis.speak(currentUtterance);
}
window.playAudioStory = playAudioStory;

function pauseAudioStory() {
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
    }
}
window.pauseAudioStory = pauseAudioStory;

function stopAudioStory() {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
}
window.stopAudioStory = stopAudioStory;

// Make sure voices are cached early on DOM load
document.addEventListener('DOMContentLoaded', () => {
    if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = () => {
                window.speechSynthesis.getVoices();
            };
        }
    }
});

window.addEventListener('load', initGame);

window.changeLanguage = function(lang) {
    window.setLanguage(lang);
    
    // Update dropdown select value
    const dropdown = document.getElementById('lang-select');
    if (dropdown) dropdown.value = lang;
    
    // Re-render library and stories
    if (typeof renderRights === 'function') renderRights();
    if (typeof renderStories === 'function') renderStories();
    
    // Re-build islands and update score total
    if (typeof buildAllIslands === 'function') {
        buildAllIslands();
        let t = 0;
        window.activeIslandsData.forEach(isl => { t += isl.sections.length; });
        totalQuizzes = t;
        const scoreTotal = document.getElementById('score-total');
        if (scoreTotal) scoreTotal.textContent = t;
    }
    
    // Translate static DOM elements
    translateDOM(lang);
};

function translateDOM(lang) {
    const dict = {
        english: {
            badge: "🛡️ CITY EXPLORER 🛡️",
            title1: "NYAAYSETU",
            sub1: "Tell us who you are to begin!",
            btnStudent: "<i class=\"ri-user-smile-fill\"></i> I AM A STUDENT",
            btnTeacher: "<i class=\"ri-file-user-fill\"></i> I AM A TEACHER",
            title2Student: "🎓 Student Details",
            title2Teacher: "📝 Educator Details",
            labelName: "<i class=\"ri-user-smile-fill\"></i> Explorer Name",
            labelClass: "<i class=\"ri-building-4-fill\"></i> Class / Grade",
            labelSec: "<i class=\"ri-group-fill\"></i> Section",
            labelUser: "<i class=\"ri-user-smile-fill\"></i> Educator Username",
            labelPass: "<i class=\"ri-lock-2-fill\"></i> Educator Password",
            btnPlay: "<i class=\"ri-rocket-fill\"></i> PLAY NOW",
            greeting: "Welcome, Explorer!",
            sync: "<i class=\"ri-checkbox-circle-fill\"></i> Server Synced",
            scorePrefix: "⚖️ Mastered: ",
            hud: "W/A/S/D to Move · E to Explore",
            btnDashboard: "<i class=\"ri-dashboard-fill\"></i> Educator Dashboard",
            btnLib: "<i class=\"ri-book-read-fill\"></i> Library",
            btnStory: "<i class=\"ri-headphone-fill\"></i> Stories",
            btnExit: "<i class=\"ri-logout-box-r-line\"></i> Exit",
            strangerTitle: "Stranger Alert!",
            strangerClose: "🏃 Stay Safe!",
            classOptions: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"],
            secOptions: ["Sec A", "Sec B", "Sec C", "Sec D", "Sec E"]
        },
        hindi: {
            badge: "🛡️ सिटी एक्सप्लोरर 🛡️",
            title1: "न्यायसेतु",
            sub1: "शुरू करने के लिए हमें बताएं कि आप कौन हैं!",
            btnStudent: "<i class=\"ri-user-smile-fill\"></i> मैं एक छात्र हूँ",
            btnTeacher: "<i class=\"ri-file-user-fill\"></i> मैं एक शिक्षक हूँ",
            title2Student: "🎓 छात्र का विवरण",
            title2Teacher: "📝 शिक्षक का विवरण",
            labelName: "<i class=\"ri-user-smile-fill\"></i> खोजकर्ता का नाम",
            labelClass: "<i class=\"ri-building-4-fill\"></i> कक्षा / ग्रेड",
            labelSec: "<i class=\"ri-group-fill\"></i> सेक्शन",
            labelUser: "<i class=\"ri-user-smile-fill\"></i> शिक्षक उपयोगकर्ता नाम",
            labelPass: "<i class=\"ri-lock-2-fill\"></i> शिक्षक पासवर्ड",
            btnPlay: "<i class=\"ri-rocket-fill\"></i> अभी खेलें",
            greeting: "स्वागत है, खोजकर्ता!",
            sync: "<i class=\"ri-checkbox-circle-fill\"></i> सर्वर सिंक किया गया",
            scorePrefix: "⚖️ मास्टर्ड: ",
            hud: "चलने के लिए W/A/S/D · तलाशने के लिए E",
            btnDashboard: "<i class=\"ri-dashboard-fill\"></i> शिक्षक डैशबोर्ड",
            btnLib: "<i class=\"ri-book-read-fill\"></i> पुस्तकालय",
            btnStory: "<i class=\"ri-headphone-fill\"></i> कहानियां",
            btnExit: "<i class=\"ri-logout-box-r-line\"></i> बाहर निकलें",
            strangerTitle: "अजनबी चेतावनी!",
            strangerClose: "🏃 सुरक्षित रहें!",
            classOptions: ["कक्षा 1", "कक्षा 2", "कक्षा 3", "कक्षा 4", "कक्षा 5", "कक्षा 6", "कक्षा 7", "कक्षा 8", "कक्षा 9", "कक्षा 10", "कक्षा 11", "कक्षा 12"],
            secOptions: ["सेक्शन A", "सेक्शन B", "सेक्शन C", "सेक्शन D", "सेक्शन E"]
        },
        kannada: {
            badge: "🛡️ ನಗರ ಅನ್ವೇಷಕ 🛡️",
            title1: "ನ್ಯಾಯಸೇತು",
            sub1: "ಪ್ರಾರಂಭಿಸಲು ನೀವು ಯಾರೆಂದು ನಮಗೆ ತಿಳಿಸಿ!",
            btnStudent: "<i class=\"ri-user-smile-fill\"></i> ನಾನು ವಿದ್ಯಾರ್ಥಿ",
            btnTeacher: "<i class=\"ri-file-user-fill\"></i> ನಾನು ಶಿಕ್ಷಕ",
            title2Student: "🎓 ವಿದ್ಯಾರ್ಥಿ ವಿವರ",
            title2Teacher: "📝 ಶಿಕ್ಷಕ ವಿವರ",
            labelName: "<i class=\"ri-user-smile-fill\"></i> ಅನ್ವೇಷಕನ ಹೆಸರು",
            labelClass: "<i class=\"ri-building-4-fill\"></i> ತರಗತಿ / ಗ್ರೇಡ್",
            labelSec: "<i class=\"ri-group-fill\"></i> ವಿಭಾಗ",
            labelUser: "<i class=\"ri-user-smile-fill\"></i> ಶಿಕ್ಷಕರ ಬಳಕೆದಾರ ಹೆಸರು",
            labelPass: "<i class=\"ri-lock-2-fill\"></i> ಶಿಕ್ಷಕರ ಪಾಸ್‌ವರ್ಡ್",
            btnPlay: "<i class=\"ri-rocket-fill\"></i> ಈಗ ಆಟವಾಡಿ",
            greeting: "ಸ್ವಾಗತ, ಅನ್ವೇಷಕ!",
            sync: "<i class=\"ri-checkbox-circle-fill\"></i> ಸರ್ವರ್ ಸಿಂಕ್ ಆಗಿದೆ",
            scorePrefix: "ಮಾಸ್ಟರಿಂಗ್: ",
            hud: "ಚಲಿಸಲು W/A/S/D · ಅನ್ವೇಷಿಸಲು E",
            btnDashboard: "<i class=\"ri-dashboard-fill\"></i> ಶಿಕ್ಷಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            btnLib: "<i class=\"ri-book-read-fill\"></i> ಗ್ರಂಥಾಲಯ",
            btnStory: "<i class=\"ri-headphone-fill\"></i> ಕಥೆಗಳು",
            btnExit: "<i class=\"ri-logout-box-r-line\"></i> ನಿರ್ಗಮಿಸಿ",
            strangerTitle: "ಅಪರಿಚಿತರ ಎಚ್ಚರಿಕೆ!",
            strangerClose: "🏃 ಸುರಕ್ಷಿತವಾಗಿರಿ!",
            classOptions: ["ತರಗತಿ 1", "ತರಗತಿ 2", "ತರಗತಿ 3", "ತರಗತಿ 4", "ತರಗತಿ 5", "ತರಗತಿ 6", "ತರಗತಿ 7", "ತರಗತಿ 8", "ತರಗತಿ 9", "ತರಗತಿ 10", "ತರಗತಿ 11", "ತರಗತಿ 12"],
            secOptions: ["ವಿಭಾಗ A", "ವಿಭಾಗ B", "ವಿಭಾಗ C", "ವಿಭಾಗ D", "ವಿಭಾಗ E"]
        }
    };

    const t = dict[lang] || dict.english;

    // Start overlay
    const overlay = document.getElementById('start-overlay');
    if (overlay) {
        const badge = overlay.querySelector('.badge-pill');
        if (badge) badge.textContent = t.badge;
        
        const h1 = overlay.querySelector('h1');
        if (h1) h1.textContent = t.title1;
        
        const p = overlay.querySelector('p');
        if (p) p.textContent = t.sub1;

        const buttons1 = document.querySelectorAll('#login-step-1 button');
        if (buttons1[0]) buttons1[0].innerHTML = t.btnStudent;
        if (buttons1[1]) buttons1[1].innerHTML = t.btnTeacher;

        // Step 2
        const step2Title = document.getElementById('step2-title');
        if (step2Title) {
            const isStudent = document.getElementById('login-student-fields').style.display !== 'none';
            step2Title.textContent = isStudent ? t.title2Student : t.title2Teacher;
        }

        const studentFields = document.getElementById('login-student-fields');
        if (studentFields) {
            const labels = studentFields.querySelectorAll('label');
            if (labels[0]) labels[0].innerHTML = t.labelName;
            if (labels[1]) labels[1].innerHTML = t.labelClass;
            if (labels[2]) labels[2].innerHTML = t.labelSec;
        }

        const teacherFields = document.getElementById('login-teacher-group');
        if (teacherFields) {
            const labels = teacherFields.querySelectorAll('label');
            if (labels[0]) labels[0].innerHTML = t.labelUser;
            if (labels[1]) labels[1].innerHTML = t.labelPass;
        }

        const playBtn = document.querySelector('#login-step-2 button[onclick*="startExplorerGame"]');
        if (playBtn) playBtn.innerHTML = t.btnPlay;
    }

    // Navbar
    const greeting = document.getElementById('nav-greeting');
    if (greeting) greeting.textContent = t.greeting;

    const sync = document.getElementById('sync-status-badge');
    if (sync) sync.innerHTML = t.sync;

    const scoreDisplay = document.getElementById('score-display');
    if (scoreDisplay) {
        const numSpan = document.getElementById('score-num');
        const totalSpan = document.getElementById('score-total');
        scoreDisplay.innerHTML = `${t.scorePrefix} <span id="score-num">${numSpan ? numSpan.textContent : '0'}</span> / <span id="score-total">${totalSpan ? totalSpan.textContent : '0'}</span>`;
    }

    const hud = document.querySelector('.hud-instructions');
    if (hud) hud.textContent = t.hud;

    const dashboardBtn = document.getElementById('nav-dashboard');
    if (dashboardBtn) dashboardBtn.innerHTML = t.btnDashboard;

    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        const btns = navLinks.querySelectorAll('button');
        btns.forEach(b => {
            const onClickStr = b.getAttribute('onclick') || '';
            if (onClickStr.includes('openLibraryModal')) {
                b.innerHTML = t.btnLib;
            } else if (onClickStr.includes('openStoriesModal')) {
                b.innerHTML = t.btnStory;
            } else if (onClickStr.includes('logoutExplorer')) {
                b.innerHTML = t.btnExit;
            }
        });
    }

    // Stranger Popup
    const strangerOverlay = document.getElementById('stranger-overlay');
    if (strangerOverlay) {
        const h2 = strangerOverlay.querySelector('h2');
        if (h2) h2.textContent = t.strangerTitle;

        const closeBtn = document.getElementById('stranger-close-btn');
        if (closeBtn) closeBtn.textContent = t.strangerClose;
    }

    // Class Options Dropdown
    const classSelect = document.getElementById('explorer-class');
    if (classSelect) {
        const val = classSelect.value;
        classSelect.innerHTML = '';
        for (let i = 1; i <= 12; i++) {
            const opt = document.createElement('option');
            opt.value = i;
            opt.textContent = t.classOptions[i - 1];
            if (Number(val) === i) opt.selected = true;
            classSelect.appendChild(opt);
        }
    }

    // Section Options Dropdown
    const secSelect = document.getElementById('explorer-section');
    if (secSelect) {
        const val = secSelect.value;
        secSelect.innerHTML = '';
        const secLetters = ["A", "B", "C", "D", "E"];
        secLetters.forEach((letter, idx) => {
            const opt = document.createElement('option');
            opt.value = letter;
            opt.textContent = t.secOptions[idx];
            if (val === letter) opt.selected = true;
            secSelect.appendChild(opt);
        });
    }
}

