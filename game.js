
<!DOCTYPE html>
<html lang="en">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<title>Cyber Runner: Race & Party Edition</title>
<script src="https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js"></script>
<style>
  *{box-sizing:border-box;margin:0;padding:0;user-select:none;-webkit-user-select:none;}
 
body, html {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden; /* Prevents web page scrolling */
  user-select: none; /* Prevents text highlighting */
  -webkit-user-select: none;
  touch-action: none; /* Stops default browser swipe gestures */
}
 body{background:#090910;color:#fff;font-family:system-ui,-apple-system,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;overflow:hidden;}
  .top-bar{width:860px;max-width:96vw;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;}
  .btn-home{background:#262b54;color:#00f3ff;border:1px solid #00f3ff;padding:5px 10px;border-radius:6px;font-weight:bold;cursor:pointer;font-size:12px;}
  .btn-sfx{background:#1b1d36;color:#00ff88;border:1px solid #00ff88;padding:5px 10px;border-radius:6px;font-weight:bold;cursor:pointer;font-size:12px;}
  .timer-box{background:#141629;border:1px solid #00ff88;color:#00ff88;padding:4px 10px;border-radius:6px;font-family:monospace;font-size:13px;font-weight:bold;}
  .stats{font-weight:bold;color:#ffbe0b;font-size:12px;text-align:right;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .game-box{position:relative;width:860px;max-width:96vw;height:440px;border:2px solid #00f3ff;border-radius:10px;overflow:hidden;box-shadow:0 0 24px rgba(0,243,255,0.25);}
  canvas{display:block;width:100%;height:100%;background:linear-gradient(180deg,#080814 0%,#151230 100%);}
  .screen{position:absolute;inset:0;background:rgba(8,8,16,0.96);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;text-align:center;z-index:10;}
  .hidden{display:none !important;}
  h1{font-size:28px;color:#00f3ff;text-shadow:0 0 14px #00f3ff;margin-bottom:10px;letter-spacing:2px;}
  .mc-stack{display:flex;flex-direction:column;gap:10px;width:270px;margin-top:6px;}
  .mc-btn{padding:12px;font-size:15px;letter-spacing:1px;border-radius:8px;font-weight:bold;cursor:pointer;}
  .tab-panel{width:100%;max-width:810px;display:flex;flex-direction:column;align-items:center;gap:7px;}
  .records-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;font-size:10px;color:#b8b8d9;background:#141629;padding:4px 8px;border-radius:6px;border:1px solid #2d3159;}
  .mode-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;}
  .btn-play{background:#00f3ff;color:#090910;border:none;padding:7px 14px;border-radius:7px;font-weight:bold;cursor:pointer;font-size:12px;}
  .btn-easy{background:#00ff88;color:#090910;border:none;padding:7px 12px;border-radius:7px;font-weight:bold;cursor:pointer;font-size:12px;}
  .btn-hard{background:#ffbe0b;color:#090910;border:none;padding:7px 12px;border-radius:7px;font-weight:bold;cursor:pointer;font-size:12px;}
  .btn-imp{background:#ff0055;color:#fff;border:none;padding:7px 12px;border-radius:7px;font-weight:bold;cursor:pointer;font-size:12px;}
  .btn-code{background:#9b5de5;color:#fff;border:1px solid #e0aaff;padding:6px 11px;border-radius:7px;font-weight:bold;cursor:pointer;font-size:12px;}
  .opt-btn{background:#191b33;color:#ccc;border:1px solid #3a3f70;padding:5px 9px;border-radius:6px;font-size:11px;font-weight:bold;cursor:pointer;}
  .opt-btn.selected{background:#262b54;color:#00f3ff;border:2px solid #00f3ff;}
  .sec-title{font-size:10px;color:#ffbe0b;text-transform:uppercase;letter-spacing:1px;font-weight:bold;}
  .lvl-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;width:100%;}
  .lvl-btn{background:#191b33;color:#fff;border:1px solid #3a3f70;padding:5px 3px;border-radius:5px;font-size:10px;cursor:pointer;font-weight:bold;line-height:1.2;}
  .lvl-btn.cleared{border-color:#00ff88;color:#00ff88;}
  .lvl-time{display:block;font-size:9px;color:#8c92b8;font-family:monospace;}
  .skin-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;width:100%;}
  .skin-btn{background:#141629;color:#aaa;border:1px solid #2d3159;padding:5px 4px;border-radius:5px;font-size:9px;cursor:pointer;display:flex;align-items:center;gap:4px;overflow:hidden;}
  .skin-btn.unlocked{color:#fff;border-color:#555c99;}
  .skin-btn.equipped{border:2px solid #00f3ff;background:#1f2447;}
  .skin-btn.locked{opacity:0.45;cursor:not-allowed;}
  .dot{width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0;}
  .party-box{background:#141629;border:1px solid #9b5de5;border-radius:8px;padding:6px 10px;width:100%;max-width:600px;}
  .toast{position:absolute;top:12px;left:50%;transform:translateX(-50%);background:#00ff88;color:#090910;padding:6px 14px;border-radius:20px;font-weight:bold;font-size:12px;z-index:20;box-shadow:0 0 15px #00ff88;}
  .touch-bar{width:860px;max-width:96vw;display:flex;justify-content:space-between;margin-top:8px;gap:10px;}
  .touch-btn{background:#191b33;color:#00f3ff;border:2px solid #00f3ff;border-radius:10px;padding:12px 22px;font-weight:bold;font-size:15px;flex:1;text-align:center;}
  .touch-btn:active{background:#00f3ff;color:#090910;}
</style>
</head>
<body>
  <div class="top-bar">
    <div style="display:flex;gap:6px;">
      <button type="button" class="btn-home" id="homeBtn">⌂ HOME</button>
      <button type="button" class="btn-sfx" id="sfxBtn">🔊 SFX: ON</button>
    </div>
    <div class="timer-box" id="timerDisplay">⏱ 00:00.00</div>
    <div class="stats" id="hud">CYBER RUNNER</div>
  </div>
  <div class="game-box">
    <canvas id="c" width="860" height="440"></canvas>
    <div class="toast hidden" id="toast">NEW SKIN UNLOCKED!</div>
    <div class="screen" id="homeScreen">
      <h1>CYBER RUNNER</h1>
      <!-- LAYER 0: MINECRAFT-STYLE MAIN STACK -->
      <div class="mc-stack" id="homeMain">
        <button type="button" class="btn-play mc-btn" id="openSingleBtn">▶ SINGLEPLAYER</button>
        <button type="button" class="btn-easy mc-btn" id="openRaceBtn">🏁 MULTIPLAYER</button>
        <button type="button" class="btn-code mc-btn" id="openSkinsBtn">★ SKIN LOCKER</button>
      </div>
      <!-- LAYER 1: SINGLEPLAYER -->
      <div class="tab-panel hidden" id="panelSingle">
        <div class="mode-row" style="justify-content:space-between;width:100%;">
          <button type="button" class="btn-home" id="backFromSingle">← BACK</button>
          <div class="records-bar" id="recordsBar" style="margin:0;"></div>
        </div>
        <div class="mode-row">
          <button type="button" class="btn-play" id="playBtn">▶ FULL CAMPAIGN</button>
          <button type="button" class="btn-easy" id="endEasyBtn">∞ EASY</button>
          <button type="button" class="btn-hard" id="endHardBtn">∞ HARD</button>
          <button type="button" class="btn-imp" id="endImpBtn">∞ IMPOSSIBLE</button>
        </div>
        <div class="sec-title">Campaign Levels & Personal Best Times</div>
        <div class="lvl-grid" id="lvlGrid"></div>
      </div>
      <!-- LAYER 2: MULTIPLAYER -->
      <div class="tab-panel hidden" id="panelRace">
        <div class="mode-row" style="justify-content:space-between;width:100%;">
          <button type="button" class="btn-home" id="backFromRace">← BACK</button>
          <span class="sec-title" style="font-size:12px;color:#00f3ff;">Multiplayer Race Setup</span>
          <span style="width:60px;"></span>
        </div>
        <div class="mode-row">
          <span class="sec-title">Mode:</span>
          <button type="button" class="opt-btn selected" id="oppBotBtn">🤖 VS BOT</button>
          <button type="button" class="opt-btn" id="oppPartyBtn">🌐 ONLINE PARTY</button>
          <span class="sec-title" style="margin-left:6px;">Max Players:</span>
          <button type="button" class="opt-btn selected" id="cnt2Btn">2P</button>
          <button type="button" class="opt-btn" id="cnt3Btn">3P</button>
          <button type="button" class="opt-btn" id="cnt4Btn">4P</button>
          <button type="button" class="opt-btn" id="cnt5Btn">5P</button>
        </div>
        <div class="mode-row" id="botDiffRow">
          <span class="sec-title">Bot Skill:</span>
          <button type="button" class="opt-btn selected" id="botBadBtn">BAD</button>
          <button type="button" class="opt-btn" id="botGoodBtn">GOOD</button>
          <button type="button" class="opt-btn" id="botOverBtn">OVERLORD</button>
        </div>
        <div class="party-box hidden" id="partyPanel">
          <div class="mode-row" style="margin-bottom:4px;">
            <button type="button" class="btn-code" id="createPartyBtn">CREATE PARTY</button>
            <button type="button" class="btn-play" id="joinPartyBtn">JOIN PARTY</button>
            <button type="button" class="btn-imp hidden" id="disbandPartyBtn">DISBAND PARTY</button>
            <button type="button" class="btn-hard hidden" id="leavePartyBtn">LEAVE PARTY</button>
          </div>
          <div id="partyStatus" style="font-family:monospace;font-weight:bold;color:#00ff88;font-size:12px;">NOT IN A PARTY</div>
          <div style="font-size:10px;color:#b8b8d9;margin-top:2px;">Party stays active across races until the host disbands it. Guests can leave anytime.</div>
        </div>
        <div class="sec-title">Custom Random Race (Shows Live Opponent Meters)</div>
        <div class="mode-row">
          <span class="sec-title">Goal Meters:</span>
          <input type="number" id="customMetersInput" value="500" min="100" max="10000" step="50" style="width:74px;padding:5px;border-radius:6px;border:1px solid #00f3ff;background:#141629;color:#fff;font-weight:bold;text-align:center;">
          <button type="button" class="btn-easy" id="raceCustEasy">🏁 EASY</button>
          <button type="button" class="btn-hard" id="raceCustHard">🏁 HARD</button>
          <button type="button" class="btn-imp" id="raceCustImp">🏁 IMPOSSIBLE</button>
        </div>
        <div class="sec-title">Or Race on Any of the 20 Campaign Levels (Opponent Meters Hidden)</div>
        <div class="lvl-grid" id="raceLvlGrid"></div>
      </div>
      <!-- LAYER 3: 50/50 SPLIT SKIN LOCKER -->
      <div class="tab-panel hidden" id="panelSkins">
        <div class="mode-row" style="justify-content:space-between;width:100%;">
          <button type="button" class="btn-home" id="backFromSkins">← BACK</button>
          <div class="sec-title" style="font-size:12px;">Skin Locker & Runner Preview</div>
          <button type="button" class="btn-code" id="codeBtn">🔑 SECRET CODE</button>
        </div>
        <div style="display:flex;gap:12px;width:100%;height:290px;align-items:stretch;">
          <!-- LEFT 50%: LIVE RUNNER PREVIEW + USERNAME EDITOR -->
          <div style="flex:1;background:#141629;border:1px solid #00f3ff;border-radius:8px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
            <div class="sec-title" id="previewSkinName" style="color:#00f3ff;font-size:11px;">CYBER CYAN</div>
            <canvas id="previewCanvas" width="220" height="175" style="width:220px;height:175px;border-radius:6px;border:1px solid #2d3159;background:#0a0b16;"></canvas>
            <div class="mode-row" style="width:100%;">
              <input type="text" id="usernameInput" maxlength="14" value="player" placeholder="Username..." style="width:130px;padding:5px 8px;border-radius:6px;border:1px solid #00ff88;background:#090910;color:#fff;font-weight:bold;font-size:12px;text-align:center;">
              <button type="button" class="btn-easy" id="saveNameBtn" style="padding:5px 10px;font-size:11px;">SAVE NAME</button>
            </div>
          </div>
          <!-- RIGHT 50%: 25 SKINS GRID -->
          <div style="flex:1;background:#141629;border:1px solid #2d3159;border-radius:8px;padding:8px;overflow-y:auto;">
            <div class="skin-grid" id="skinGrid" style="grid-template-columns:repeat(2,1fr);gap:5px;"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="screen hidden" id="endScreen" style="justify-content:center;">
      <h1 id="endTitle" style="color:#00ff88;font-size:32px;">RUN COMPLETE!</h1>
      <p id="endStats" style="font-size:15px;margin:12px 0;line-height:1.6;"></p>
      <div class="mode-row">
        <button type="button" class="btn-play" id="retryBtn">↻ PLAY AGAIN</button>
        <button type="button" class="btn-home" id="endHomeBtn">⌂ HOME MENU</button>
      </div>
    </div>
  </div>
  <div class="touch-bar">
    <button type="button" class="touch-btn" id="touchLeft">◀ LEFT</button>
    <button type="button" class="touch-btn" id="touchRight">RIGHT ▶</button>
    <button type="button" class="touch-btn" id="touchJump" style="border-color:#00ff88;color:#00ff88;">▲ JUMP (x2)</button>
  </div>
<script>
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const pCanvas = document.getElementById('previewCanvas');
const pCtx = pCanvas.getContext('2d');
const hud = document.getElementById('hud');
const timerDisplay = document.getElementById('timerDisplay');
const homeScreen = document.getElementById('homeScreen');
const endScreen = document.getElementById('endScreen');
const lvlGrid = document.getElementById('lvlGrid');
const raceLvlGrid = document.getElementById('raceLvlGrid');
const skinGrid = document.getElementById('skinGrid');
const toast = document.getElementById('toast');
let sfxOn = true, audioCtx = null;
function playSfx(type) {
  if (!sfxOn) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  if (type === 'jump') {
    osc.type = 'sawtooth'; osc.frequency.setValueAtTime(180, now); osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
    osc.start(now); osc.stop(now + 0.14);
  } else if (type === 'djump') {
    osc.type = 'triangle'; osc.frequency.setValueAtTime(340, now); osc.frequency.exponentialRampToValueAtTime(760, now + 0.16);
    gain.gain.setValueAtTime(0.14, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
    osc.start(now); osc.stop(now + 0.16);
  } else if (type === 'crumble') {
    osc.type = 'square'; osc.frequency.setValueAtTime(140, now); osc.frequency.exponentialRampToValueAtTime(55, now + 0.22);
    gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
    osc.start(now); osc.stop(now + 0.22);
  } else if (type === 'die') {
    osc.type = 'sawtooth'; osc.frequency.setValueAtTime(220, now); osc.frequency.exponentialRampToValueAtTime(45, now + 0.35);
    gain.gain.setValueAtTime(0.18, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    osc.start(now); osc.stop(now + 0.35);
  } else if (type === 'win' || type === 'unlock') {
    osc.type = 'sine'; osc.frequency.setValueAtTime(440, now); osc.frequency.setValueAtTime(660, now + 0.12); osc.frequency.setValueAtTime(880, now + 0.24);
    gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.start(now); osc.stop(now + 0.4);
  }
}
document.getElementById('sfxBtn').onclick = () => {
  sfxOn = !sfxOn;
  const btn = document.getElementById('sfxBtn');
  btn.textContent = sfxOn ? '🔊 SFX: ON' : '🔇 SFX: OFF';
  btn.style.color = sfxOn ? '#00ff88' : '#ff0055';
  btn.style.borderColor = sfxOn ? '#00ff88' : '#ff0055';
};
const skins = [
  { name:"Cyber Cyan", body:"#00f3ff", scarf:"#ff0055", visor:"#ffffff", armor:"#0077b6", shape:"std", req:"Default" },
  { name:"Crimson Strike", body:"#ff0055", scarf:"#ffbe0b", visor:"#00f3ff", armor:"#9b0033", shape:"std", req:"Clear Lvl 1" },
  { name:"Toxic Viper", body:"#00ff88", scarf:"#9b5de5", visor:"#ffffff", armor:"#008044", shape:"std", req:"Clear Lvl 2" },
  { name:"Solar Flare", body:"#ffbe0b", scarf:"#ff0055", visor:"#00f3ff", armor:"#b37400", shape:"std", req:"Clear Lvl 3" },
  { name:"Phantom Violet", body:"#9b5de5", scarf:"#00f3ff", visor:"#ffbe0b", armor:"#4a1c82", shape:"hood", req:"Clear Lvl 4" },
  { name:"Arctic Frost", body:"#ffffff", scarf:"#00bbf9", visor:"#00f3ff", armor:"#a2d2ff", shape:"std", req:"Clear Lvl 5" },
  { name:"Magma Core", body:"#ff5400", scarf:"#ffbd00", visor:"#ffffff", armor:"#801a00", shape:"spikes", req:"Clear Lvl 6" },
  { name:"Emerald Matrix", body:"#10b981", scarf:"#34d399", visor:"#000000", armor:"#064e3b", shape:"std", req:"Clear Lvl 7" },
  { name:"Electric Pink", body:"#f15bb5", scarf:"#00f5d4", visor:"#ffffff", armor:"#831843", shape:"std", req:"Clear Lvl 8" },
  { name:"Cobalt Titan", body:"#3a86ff", scarf:"#ff006e", visor:"#ffbe0b", armor:"#1d3557", shape:"spikes", req:"Clear Lvl 9" },
  { name:"Shadow Ninja", body:"#4a4e69", scarf:"#ff0055", visor:"#ff0055", armor:"#22223b", shape:"ninja", req:"Clear Lvl 10" },
  { name:"Acid Lime", body:"#ccff00", scarf:"#00f3ff", visor:"#090910", armor:"#556b2f", shape:"std", req:"Clear Lvl 11" },
  { name:"Royal Gold", body:"#ffd700", scarf:"#ffffff", visor:"#ff0055", armor:"#b8860b", shape:"crown", req:"Clear Lvl 12" },
  { name:"Blood Moon", body:"#d90429", scarf:"#8d99ae", visor:"#edf2f4", armor:"#590d22", shape:"horns", req:"Clear Lvl 13" },
  { name:"Cyber Mint", body:"#64dfdf", scarf:"#7400b8", visor:"#ffffff", armor:"#2b9348", shape:"std", req:"Clear Lvl 14" },
  { name:"Plasma Rose", body:"#ff70a6", scarf:"#70d6ff", visor:"#ffd670", armor:"#9d4edd", shape:"halo", req:"Clear Lvl 15" },
  { name:"Void Walker", body:"#7209b7", scarf:"#4cc9f0", visor:"#f72585", armor:"#3a0ca3", shape:"hood", req:"Clear Lvl 16" },
  { name:"Sunset Drift", body:"#ff9e00", scarf:"#ff0054", visor:"#390099", armor:"#9e0059", shape:"std", req:"Clear Lvl 17" },
  { name:"Holo Prism", body:"#00f5d4", scarf:"#fee440", visor:"#f15bb5", armor:"#00bbf9", shape:"wings", req:"Clear Lvl 18" },
  { name:"Omega Core", body:"#ff2a85", scarf:"#00f3ff", visor:"#ffffff", armor:"#560bad", shape:"spikes", req:"Clear Lvl 19" },
  { name:"★ Cyber Deity", body:"#ffd700", scarf:"#00ff88", visor:"#00f3ff", armor:"#ffffff", shape:"deity", req:"Clear Lvl 20" },
  { name:"∞ Void Striker", body:"#00ff88", scarf:"#00f3ff", visor:"#090910", armor:"#006633", shape:"ninja", req:"∞ Easy 500m" },
  { name:"∞ Valkyrie", body:"#ffbe0b", scarf:"#ffffff", visor:"#ff0055", armor:"#9b5de5", shape:"valkyrie", req:"∞ Hard 500m" },
  { name:"∞ Abyss Reaper", body:"#ff0055", scarf:"#9b5de5", visor:"#ffbe0b", armor:"#1a1a2e", shape:"reaper", req:"∞ Imp 500m" },
  { name:"⚡ OVERLORD X", body:"#00f3ff", scarf:"#ffd700", visor:"#ff0055", armor:"#ffffff", shape:"overlord", req:"Code: dash" }
];
const levels = [
{ name:"1: Neon Entry", spawn:{x:60,y:260}, goal:{x:2150,y:170,w:40,h:70},
plats:[{x:0,y:340,w:450,h:80},{x:540,y:340,w:350,h:80},{x:960,y:280,w:220,h:25},{x:1260,y:220,w:200,h:25},{x:1550,y:310,w:280,h:110},{x:1920,y:240,w:320,h:180}],
spikes:[{x:310,y:320,w:60,h:20},{x:700,y:320,w:80,h:20},{x:1650,y:290,w:60,h:20}],
drones:[{x:1020,y:245,min:970,max:1140,spd:2.5}] },
{ name:"2: Laser Gap", spawn:{x:60,y:260}, goal:{x:2620,y:110,w:40,h:70},
plats:[{x:0,y:340,w:320,h:80},{x:430,y:290,w:140,h:20},{x:680,y:230,w:140,h:20},{x:950,y:330,w:380,h:90},{x:1440,y:260,w:130,h:20},{x:1690,y:200,w:130,h:20},{x:1940,y:150,w:130,h:20},{x:2180,y:250,w:220,h:25},{x:2500,y:180,w:220,h:240}],
spikes:[{x:1060,y:310,w:60,h:20},{x:1200,y:310,w:60,h:20},{x:2260,y:230,w:60,h:20}],
drones:[{x:450,y:255,min:420,max:550,spd:2.8},{x:1100,y:260,min:960,max:1300,spd:4.2},{x:1700,y:165,min:1670,max:1800,spd:3.2}] },
{ name:"3: Gauntlet", spawn:{x:60,y:260}, goal:{x:2980,y:130,w:40,h:70},
plats:[{x:0,y:340,w:280,h:80},{x:390,y:280,w:100,h:20},{x:600,y:220,w:100,h:20},{x:820,y:320,w:420,h:100},{x:1360,y:250,w:110,h:20},{x:1590,y:180,w:110,h:20},{x:1840,y:290,w:360,h:130},{x:2320,y:230,w:100,h:20},{x:2550,y:170,w:100,h:20},{x:2800,y:200,w:280,h:220}],
spikes:[{x:920,y:300,w:60,h:20},{x:1080,y:300,w:60,h:20},{x:1930,y:270,w:60,h:20},{x:2080,y:270,w:60,h:20}],
drones:[{x:400,y:245,min:370,max:480,spd:3.5},{x:1000,y:250,min:830,max:1200,spd:5.0},{x:1590,y:145,min:1560,max:1690,spd:3.8},{x:2000,y:235,min:1850,max:2170,spd:5.2},{x:2550,y:135,min:2520,max:2640,spd:4.0}] },
{ name:"4: Skyline", spawn:{x:60,y:260}, goal:{x:3320,y:90,w:40,h:70},
plats:[{x:0,y:340,w:240,h:80},{x:380,y:310,w:90,h:20},{x:630,y:260,w:90,h:20},{x:880,y:210,w:90,h:20},{x:1120,y:340,w:460,h:80},{x:1710,y:270,w:100,h:20},{x:1960,y:200,w:100,h:20},{x:2210,y:140,w:100,h:20},{x:2450,y:280,w:380,h:140},{x:2960,y:210,w:95,h:20},{x:3200,y:160,w:220,h:260}],
spikes:[{x:1220,y:320,w:60,h:20},{x:1360,y:320,w:60,h:20},{x:1490,y:320,w:60,h:20},{x:2560,y:260,w:80,h:20},{x:2710,y:260,w:60,h:20}],
drones:[{x:640,y:225,min:600,max:730,spd:3.6},{x:1300,y:255,min:1130,max:1550,spd:5.5},{x:1970,y:165,min:1930,max:2060,spd:4.2},{x:2600,y:215,min:2460,max:2800,spd:5.8}] },
{ name:"5: Meltdown", spawn:{x:60,y:260}, goal:{x:3780,y:110,w:40,h:70},
plats:[{x:0,y:340,w:220,h:80},{x:360,y:280,w:85,h:20},{x:600,y:220,w:85,h:20},{x:840,y:160,w:85,h:20},{x:1080,y:330,w:500,h:90},{x:1720,y:260,w:85,h:20},{x:1960,y:190,w:85,h:20},{x:2200,y:280,w:420,h:140},{x:2760,y:220,w:85,h:20},{x:3000,y:160,w:85,h:20},{x:3250,y:240,w:260,h:180},{x:3650,y:180,w:240,h:240}],
spikes:[{x:1180,y:310,w:60,h:20},{x:1320,y:310,w:60,h:20},{x:1460,y:310,w:60,h:20},{x:2300,y:260,w:80,h:20},{x:2460,y:260,w:80,h:20},{x:3340,y:220,w:80,h:20}],
drones:[{x:370,y:245,min:340,max:450,spd:4.0},{x:850,y:125,min:810,max:930,spd:4.2},{x:1300,y:245,min:1090,max:1560,spd:6.0},{x:1970,y:155,min:1930,max:2050,spd:4.5},{x:2400,y:205,min:2210,max:2600,spd:6.2},{x:3010,y:125,min:2970,max:3090,spd:4.6},{x:3380,y:175,min:3260,max:3490,spd:5.5}] },
{ name:"6: Pulse Grid", spawn:{x:60,y:260}, goal:{x:2900,y:100,w:40,h:70},
plats:[{x:0,y:340,w:250,h:80},{x:390,y:320,w:110,h:20},{x:640,y:270,w:110,h:20},{x:890,y:220,w:110,h:20},{x:1140,y:170,w:110,h:20},{x:1400,y:310,w:440,h:110},{x:1980,y:250,w:110,h:20},{x:2230,y:190,w:110,h:20},{x:2480,y:140,w:110,h:20},{x:2750,y:170,w:240,h:250}],
spikes:[{x:1500,y:290,w:80,h:20},{x:1680,y:290,w:80,h:20}],
drones:[{x:650,y:235,min:620,max:760,spd:4.0},{x:1150,y:135,min:1120,max:1260,spd:4.2},{x:1600,y:235,min:1420,max:1810,spd:5.8},{x:2240,y:155,min:2210,max:2350,spd:4.4}] },
{ name:"7: Void Steps", spawn:{x:60,y:260}, goal:{x:3150,y:150,w:40,h:70},
plats:[{x:0,y:340,w:200,h:80},{x:340,y:290,w:75,h:20},{x:580,y:240,w:75,h:20},{x:820,y:190,w:75,h:20},{x:1060,y:260,w:75,h:20},{x:1300,y:330,w:380,h:90},{x:1820,y:270,w:75,h:20},{x:2060,y:210,w:75,h:20},{x:2300,y:150,w:75,h:20},{x:2560,y:250,w:280,h:170},{x:3000,y:220,w:240,h:200}],
spikes:[{x:1400,y:310,w:60,h:20},{x:1550,y:310,w:60,h:20},{x:2660,y:230,w:80,h:20}],
drones:[{x:590,y:205,min:550,max:670,spd:4.1},{x:1070,y:225,min:1030,max:1150,spd:4.3},{x:1480,y:250,min:1320,max:1650,spd:6.0},{x:2070,y:175,min:2030,max:2150,spd:4.5},{x:2700,y:180,min:2570,max:2820,spd:5.6}] },
{ name:"8: Drone Swarm", spawn:{x:60,y:260}, goal:{x:3200,y:190,w:40,h:70},
plats:[{x:0,y:340,w:650,h:80},{x:790,y:280,w:120,h:20,type:'move',mx:790,mw:110,spd:2},{x:1050,y:220,w:120,h:20},{x:1320,y:320,w:750,h:100},{x:2210,y:250,w:120,h:20,type:'move',my:250,mh:70,spd:1.8},{x:2470,y:190,w:120,h:20},{x:2740,y:280,w:220,h:140},{x:3080,y:260,w:220,h:160}],
spikes:[{x:250,y:320,w:60,h:20},{x:460,y:320,w:60,h:20},{x:1480,y:300,w:60,h:20},{x:1690,y:300,w:60,h:20},{x:1900,y:300,w:60,h:20}],
drones:[{x:350,y:265,min:180,max:600,spd:5.5},{x:1550,y:245,min:1340,max:1750,spd:6.2},{x:1850,y:245,min:1650,max:2040,spd:-6.2}] },
{ name:"9: High Voltage", spawn:{x:60,y:260}, goal:{x:3400,y:80,w:40,h:70},
plats:[{x:0,y:340,w:220,h:80},{x:360,y:270,w:95,h:20},{x:600,y:200,w:95,h:20,type:'move',mx:580,mw:90,spd:2.2},{x:840,y:130,w:95,h:20},{x:1100,y:290,w:420,h:130},{x:1660,y:220,w:95,h:20,type:'move',my:220,mh:80,spd:2},{x:1900,y:150,w:95,h:20},{x:2160,y:310,w:420,h:110},{x:2720,y:240,w:95,h:20},{x:2960,y:170,w:95,h:20},{x:3240,y:150,w:240,h:270}],
spikes:[{x:1200,y:270,w:80,h:20},{x:1360,y:270,w:80,h:20},{x:2260,y:290,w:80,h:20},{x:2420,y:290,w:80,h:20}],
drones:[{x:1300,y:215,min:1120,max:1500,spd:6.0},{x:2360,y:235,min:2180,max:2560,spd:6.4},{x:2970,y:135,min:2940,max:3070,spd:4.8}] },
{ name:"10: Spike Alley", spawn:{x:60,y:260}, goal:{x:3500,y:170,w:40,h:70},
plats:[{x:0,y:340,w:300,h:80},{x:440,y:310,w:180,h:25},{x:760,y:260,w:180,h:25,type:'move',mx:740,mw:100,spd:2.4},{x:1080,y:210,w:180,h:25},{x:1400,y:330,w:560,h:90},{x:2100,y:270,w:180,h:25},{x:2420,y:210,w:180,h:25,type:'move',my:210,mh:75,spd:2.2},{x:2740,y:290,w:460,h:130},{x:3340,y:240,w:240,h:180}],
spikes:[{x:500,y:290,w:60,h:20},{x:1140,y:190,w:60,h:20},{x:1520,y:310,w:80,h:20},{x:1740,y:310,w:80,h:20},{x:2160,y:250,w:60,h:20},{x:2880,y:270,w:80,h:20},{x:3040,y:270,w:60,h:20}],
drones:[{x:1650,y:245,min:1420,max:1930,spd:6.5},{x:2960,y:215,min:2760,max:3180,spd:6.2}] },
{ name:"11: Cyber Abyss", spawn:{x:60,y:260}, goal:{x:3680,y:110,w:40,h:70},
plats:[{x:0,y:340,w:200,h:80},{x:350,y:300,w:70,h:20},{x:600,y:240,w:70,h:20,type:'move',mx:580,mw:90,spd:2.5},{x:850,y:180,w:70,h:20},{x:1100,y:130,w:70,h:20},{x:1360,y:310,w:360,h:110},{x:1870,y:250,w:70,h:20},{x:2120,y:190,w:70,h:20,type:'move',my:190,mh:80,spd:2.4},{x:2370,y:130,w:70,h:20},{x:2640,y:280,w:360,h:140},{x:3150,y:220,w:70,h:20},{x:3400,y:160,w:70,h:20},{x:3600,y:180,w:200,h:240}],
spikes:[{x:1460,y:290,w:60,h:20},{x:1580,y:290,w:60,h:20},{x:2740,y:260,w:60,h:20},{x:2860,y:260,w:60,h:20}],
drones:[{x:1110,y:95,min:1070,max:1190,spd:4.8},{x:1540,y:235,min:1380,max:1700,spd:6.4},{x:2820,y:205,min:2660,max:2980,spd:6.5},{x:3410,y:125,min:3370,max:3490,spd:5.2}] },
{ name:"12: Overdrive", spawn:{x:60,y:260}, goal:{x:3850,y:140,w:40,h:70},
plats:[{x:0,y:340,w:220,h:80},{x:360,y:280,w:80,h:20},{x:600,y:210,w:80,h:20,type:'move',mx:580,mw:100,spd:2.8},{x:840,y:280,w:80,h:20},{x:1080,y:210,w:80,h:20},{x:1340,y:320,w:480,h:100},{x:1960,y:250,w:80,h:20},{x:2200,y:180,w:80,h:20,type:'move',my:180,mh:85,spd:2.6},{x:2440,y:250,w:80,h:20},{x:2680,y:180,w:80,h:20},{x:2940,y:300,w:460,h:120},{x:3540,y:230,w:80,h:20},{x:3750,y:210,w:220,h:210}],
spikes:[{x:1460,y:300,w:80,h:20},{x:1640,y:300,w:80,h:20},{x:3060,y:280,w:80,h:20},{x:3240,y:280,w:80,h:20}],
drones:[{x:960,y:220,min:830,max:1160,spd:5.8},{x:1580,y:240,min:1360,max:1800,spd:6.8},{x:3160,y:220,min:2960,max:3380,spd:6.8}] },
{ name:"13: Reactor Core", spawn:{x:60,y:260}, goal:{x:3950,y:90,w:40,h:70},
plats:[{x:0,y:340,w:200,h:80},{x:350,y:290,w:75,h:20},{x:600,y:220,w:75,h:20,type:'move',mx:580,mw:110,spd:3.0},{x:850,y:150,w:75,h:20},{x:1120,y:330,w:520,h:90},{x:1780,y:260,w:75,h:20},{x:2030,y:190,w:75,h:20,type:'move',my:190,mh:90,spd:2.8},{x:2280,y:120,w:75,h:20},{x:2550,y:300,w:500,h:120},{x:3200,y:230,w:75,h:20},{x:3450,y:160,w:75,h:20,type:'move',mx:3430,mw:100,spd:3.0},{x:3700,y:110,w:75,h:20},{x:3880,y:160,w:200,h:260}],
spikes:[{x:1220,y:310,w:60,h:20},{x:1360,y:310,w:60,h:20},{x:1500,y:310,w:60,h:20},{x:2660,y:280,w:60,h:20},{x:2800,y:280,w:60,h:20},{x:2940,y:280,w:60,h:20}],
drones:[{x:360,y:255,min:320,max:440,spd:5.0},{x:1380,y:245,min:1140,max:1610,spd:7.0},{x:2800,y:215,min:2570,max:3020,spd:7.2}] },
{ name:"14: Shadow Apex", spawn:{x:60,y:260}, goal:{x:4120,y:120,w:40,h:70},
plats:[{x:0,y:340,w:190,h:80},{x:340,y:280,w:65,h:20},{x:590,y:210,w:65,h:20,type:'move',mx:570,mw:110,spd:3.2},{x:840,y:140,w:65,h:20},{x:1100,y:280,w:65,h:20},{x:1360,y:330,w:440,h:90},{x:1950,y:260,w:65,h:20},{x:2200,y:190,w:65,h:20,type:'move',my:190,mh:90,spd:3.0},{x:2450,y:120,w:65,h:20},{x:2720,y:290,w:440,h:130},{x:3310,y:220,w:65,h:20},{x:3560,y:150,w:65,h:20,type:'move',mx:3540,mw:110,spd:3.2},{x:3810,y:210,w:65,h:20},{x:4020,y:190,w:220,h:230}],
spikes:[{x:1480,y:310,w:60,h:20},{x:1640,y:310,w:60,h:20},{x:2840,y:270,w:60,h:20},{x:3000,y:270,w:60,h:20}],
drones:[{x:1105,y:245,min:1070,max:1180,spd:5.6},{x:1580,y:245,min:1380,max:1780,spd:7.4},{x:2940,y:210,min:2740,max:3140,spd:7.5}] },
{ name:"15: Omega Core", spawn:{x:60,y:260}, goal:{x:4450,y:100,w:40,h:70},
plats:[{x:0,y:340,w:180,h:80},{x:330,y:280,w:60,h:20},{x:580,y:210,w:60,h:20,type:'crumble'},{x:830,y:140,w:60,h:20},{x:1080,y:220,w:60,h:20,type:'move',mx:1060,mw:110,spd:3.2},{x:1340,y:330,w:540,h:90},{x:2030,y:260,w:60,h:20},{x:2280,y:190,w:60,h:20,type:'crumble'},{x:2530,y:120,w:60,h:20},{x:2800,y:310,w:520,h:110},{x:3470,y:240,w:60,h:20},{x:3720,y:170,w:60,h:20,type:'crumble'},{x:3970,y:110,w:60,h:20},{x:4200,y:190,w:60,h:20},{x:4360,y:170,w:220,h:250}],
spikes:[{x:1440,y:310,w:60,h:20},{x:1580,y:310,w:60,h:20},{x:1720,y:310,w:60,h:20},{x:2900,y:290,w:60,h:20},{x:3040,y:290,w:60,h:20},{x:3180,y:290,w:60,h:20}],
drones:[{x:335,y:245,min:300,max:410,spd:5.8},{x:1600,y:245,min:1360,max:1850,spd:7.8},{x:3060,y:225,min:2820,max:3290,spd:8.0},{x:4205,y:155,min:4170,max:4280,spd:6.8}] },
{ name:"16: Plasma Rift", spawn:{x:60,y:260}, goal:{x:4100,y:90,w:40,h:70},
plats:[{x:0,y:340,w:180,h:80},{x:340,y:270,w:65,h:20,type:'crumble'},{x:610,y:200,w:65,h:20},{x:880,y:290,w:65,h:20,type:'move',my:290,mh:80,spd:3.0},{x:1150,y:210,w:65,h:20},{x:1420,y:140,w:65,h:20,type:'crumble'},{x:1700,y:320,w:480,h:100},{x:2340,y:250,w:65,h:20},{x:2610,y:180,w:65,h:20,type:'crumble'},{x:2880,y:270,w:480,h:150},{x:3520,y:200,w:65,h:20},{x:3790,y:140,w:65,h:20,type:'crumble'},{x:4020,y:160,w:200,h:260}],
spikes:[{x:1820,y:300,w:80,h:20},{x:2020,y:300,w:80,h:20},{x:3000,y:250,w:80,h:20},{x:3200,y:250,w:80,h:20}],
drones:[{x:1940,y:245,min:1720,max:2150,spd:7.8},{x:3120,y:195,min:2900,max:3330,spd:8.0}] },
{ name:"17: Neon Fortress", spawn:{x:60,y:260}, goal:{x:4350,y:130,w:40,h:70},
plats:[{x:0,y:340,w:200,h:80},{x:350,y:290,w:80,h:20},{x:600,y:230,w:80,h:20,type:'crumble'},{x:850,y:170,w:80,h:20,type:'crumble'},{x:1100,y:110,w:80,h:20},{x:1380,y:330,w:560,h:90},{x:2100,y:260,w:80,h:20,type:'move',mx:2080,mw:110,spd:3.4},{x:2360,y:190,w:80,h:20},{x:2620,y:120,w:80,h:20,type:'crumble'},{x:2900,y:300,w:540,h:120},{x:3600,y:230,w:80,h:20,type:'crumble'},{x:3860,y:170,w:80,h:20},{x:4120,y:200,w:320,h:220}],
spikes:[{x:1480,y:310,w:60,h:20},{x:1640,y:310,w:60,h:20},{x:1800,y:310,w:60,h:20},{x:3000,y:280,w:60,h:20},{x:3160,y:280,w:60,h:20},{x:3320,y:280,w:60,h:20}],
drones:[{x:1660,y:250,min:1400,max:1910,spd:8.2},{x:3160,y:220,min:2920,max:3410,spd:8.4},{x:3870,y:135,min:3830,max:3950,spd:6.8}] },
{ name:"18: Hyper Vault", spawn:{x:60,y:260}, goal:{x:4500,y:80,w:40,h:70},
plats:[{x:0,y:340,w:170,h:80},{x:330,y:280,w:55,h:20,type:'crumble'},{x:590,y:210,w:55,h:20},{x:850,y:140,w:55,h:20,type:'crumble'},{x:1120,y:270,w:55,h:20},{x:1380,y:200,w:55,h:20,type:'move',my:200,mh:90,spd:3.4},{x:1650,y:330,w:460,h:90},{x:2270,y:260,w:55,h:20,type:'crumble'},{x:2530,y:190,w:55,h:20},{x:2790,y:120,w:55,h:20,type:'crumble'},{x:3060,y:290,w:460,h:130},{x:3680,y:220,w:55,h:20},{x:3940,y:150,w:55,h:20,type:'crumble'},{x:4200,y:100,w:55,h:20},{x:4420,y:150,w:200,h:270}],
spikes:[{x:1760,y:310,w:80,h:20},{x:1940,y:310,w:80,h:20},{x:3170,y:270,w:80,h:20},{x:3350,y:270,w:80,h:20}],
drones:[{x:1125,y:235,min:1090,max:1190,spd:6.6},{x:1880,y:250,min:1670,max:2080,spd:8.5},{x:3290,y:210,min:3080,max:3490,spd:8.6}] },
{ name:"19: Zero Gravity", spawn:{x:60,y:260}, goal:{x:4750,y:100,w:40,h:70},
plats:[{x:0,y:340,w:160,h:80},{x:330,y:270,w:55,h:20,type:'crumble'},{x:600,y:190,w:55,h:20,type:'crumble'},{x:870,y:110,w:55,h:20},{x:1140,y:240,w:55,h:20,type:'move',mx:1120,mw:110,spd:3.6},{x:1410,y:160,w:55,h:20},{x:1690,y:320,w:520,h:100},{x:2380,y:250,w:55,h:20,type:'crumble'},{x:2650,y:170,w:55,h:20},{x:2920,y:100,w:55,h:20,type:'crumble'},{x:3200,y:290,w:520,h:130},{x:3890,y:220,w:55,h:20,type:'crumble'},{x:4160,y:150,w:55,h:20},{x:4430,y:100,w:55,h:20,type:'crumble'},{x:4660,y:170,w:200,h:250}],
spikes:[{x:1800,y:300,w:60,h:20},{x:1950,y:300,w:60,h:20},{x:2100,y:300,w:60,h:20},{x:3310,y:270,w:60,h:20},{x:3460,y:270,w:60,h:20},{x:3610,y:270,w:60,h:20}],
drones:[{x:1950,y:240,min:1710,max:2180,spd:8.8},{x:3460,y:210,min:3220,max:3690,spd:9.0},{x:4165,y:115,min:4130,max:4230,spd:7.5}] },
{ name:"20: Cyber God", spawn:{x:60,y:260}, goal:{x:5100,y:90,w:40,h:70},
plats:[{x:0,y:340,w:160,h:80},{x:340,y:270,w:50,h:20,type:'crumble'},{x:620,y:190,w:50,h:20},{x:900,y:110,w:50,h:20,type:'crumble'},{x:1180,y:250,w:50,h:20,type:'move',my:250,mh:95,spd:3.8},{x:1460,y:170,w:50,h:20},{x:1740,y:100,w:50,h:20,type:'crumble'},{x:2040,y:330,w:580,h:90},{x:2800,y:260,w:50,h:20,type:'crumble'},{x:3080,y:180,w:50,h:20},{x:3360,y:100,w:50,h:20,type:'crumble'},{x:3660,y:300,w:560,h:120},{x:4400,y:230,w:50,h:20,type:'crumble'},{x:4680,y:160,w:50,h:20},{x:4980,y:160,w:240,h:260}],
spikes:[{x:2160,y:310,w:80,h:20},{x:2340,y:310,w:80,h:20},{x:2500,y:310,w:80,h:20},{x:3780,y:280,w:80,h:20},{x:3960,y:280,w:80,h:20},{x:4120,y:280,w:80,h:20}],
drones:[{x:1465,y:135,min:1430,max:1530,spd:7.6},{x:2330,y:245,min:2060,max:2590,spd:9.2},{x:3940,y:215,min:3680,max:4190,spd:9.5},{x:4685,y:125,min:4650,max:4750,spd:8.0}] }
];
const store = {
  get: (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
let state = 'HOME', mode = 'CAMPAIGN', endDiff = 'EASY';
let curLvl = 0, deaths = 0, camX = 0, camY = 0, frame = 0, keys = {}, parts = [];
let plats = [], spikes = [], drones = [], goal = null;
let unlocked = JSON.parse(store.get('cr_skins', 'null')) || Array.of(0);
let cleared = JSON.parse(store.get('cr_cleared', '[]'));
let lvlTimes = JSON.parse(store.get('cr_lvl_times', '{}'));
let eqSkin = parseInt(store.get('cr_eq', '0'), 10);
let username = store.get('cr_user', 'player');
let bestTime = parseFloat(store.get('cr_best_time', '0'));
let bestMeters = JSON.parse(store.get('cr_meters', '{"EASY":0,"HARD":0,"IMPOSSIBLE":0}'));
let isFullCamp = false, runStart = 0, lvlStart = 0, elapsed = 0, genX = 0, lastY = 340;
// Race & Persistent Party State
let raceOpp = 'BOT', raceCount = 2, botSkill = 'BAD';
let rivals = [], lastRaceCfg = null;
let peer = null, isHost = false, partyCode = '', partyConns = [], hostConn = null, partyPeers = {};
const diffCfg = {
  EASY: { label:"EASY (Lvl 5)", minGap:100, maxGap:165, minW:90, maxW:160, spikeProb:0.35, droneProb:0.25, moveProb:0, crumbleProb:0, goalM:500, skinIdx:21 },
  HARD: { label:"HARD (Lvl 12)", minGap:135, maxGap:205, minW:70, maxW:120, spikeProb:0.55, droneProb:0.45, moveProb:0.25, crumbleProb:0, goalM:500, skinIdx:22 },
  IMPOSSIBLE: { label:"IMPOSSIBLE (Lvl 20)", minGap:170, maxGap:240, minW:50, maxW:95, spikeProb:0.75, droneProb:0.65, moveProb:0.28, crumbleProb:0.35, goalM:500, skinIdx:23 }
};
function fmtTime(ms) {
  let s = Math.floor(ms / 1000);
  let cs = Math.floor((ms % 1000) / 10);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') + '.' + String(cs).padStart(2, '0');
}
function showToast(msg) {
  toast.textContent = msg; toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2600);
}
// Unlock skin WITHOUT auto-selecting it
function unlockSkin(idx) {
  if (!unlocked.includes(idx)) {
    unlocked.push(idx);
    store.set('cr_skins', JSON.stringify(unlocked));
    playSfx('unlock');
    showToast('★ UNLOCKED: ' + skins[idx].name.toUpperCase() + '!');
    renderMenus();
  }
}
// Minecraft-Style Layered Navigation
function openHomeLayer(layerId) {
  document.getElementById('homeMain').classList.toggle('hidden', layerId !== 'homeMain');
  ['panelSingle', 'panelRace', 'panelSkins'].forEach(id => {
    document.getElementById(id).classList.toggle('hidden', id !== layerId);
  });
}
document.getElementById('openSingleBtn').onclick = () => openHomeLayer('panelSingle');
document.getElementById('openRaceBtn').onclick = () => openHomeLayer('panelRace');
document.getElementById('openSkinsBtn').onclick = () => { openHomeLayer('panelSkins'); renderMenus(); };
document.getElementById('backFromSingle').onclick = () => openHomeLayer('homeMain');
document.getElementById('backFromRace').onclick = () => openHomeLayer('homeMain');
document.getElementById('backFromSkins').onclick = () => openHomeLayer('homeMain');
// Username Editor in Skin Locker
const usernameInput = document.getElementById('usernameInput');
usernameInput.value = username;
document.getElementById('saveNameBtn').onclick = () => {
  const clean = usernameInput.value.trim();
  username = clean || 'player';
  usernameInput.value = username;
  store.set('cr_user', username);
  showToast('✓ NAME SAVED: ' + username);
};
// Race Options UI
document.getElementById('oppBotBtn').onclick = () => {
  raceOpp = 'BOT';
  document.getElementById('oppBotBtn').classList.add('selected');
  document.getElementById('oppPartyBtn').classList.remove('selected');
  document.getElementById('botDiffRow').classList.remove('hidden');
  document.getElementById('partyPanel').classList.add('hidden');
};
document.getElementById('oppPartyBtn').onclick = () => {
  raceOpp = 'PARTY';
  document.getElementById('oppPartyBtn').classList.add('selected');
  document.getElementById('oppBotBtn').classList.remove('selected');
  document.getElementById('botDiffRow').classList.add('hidden');
  document.getElementById('partyPanel').classList.remove('hidden');
};
Array.of(2, 3, 4, 5).forEach(n => {
  document.getElementById('cnt' + n + 'Btn').onclick = () => {
    raceCount = n;
    Array.of(2, 3, 4, 5).forEach(k => document.getElementById('cnt' + k + 'Btn').classList.toggle('selected', k === n));
    updatePartyUI();
  };
});
[['botBadBtn', 'BAD'], ['botGoodBtn', 'GOOD'], ['botOverBtn', 'OVERLORD']].forEach(([id, sk]) => {
  document.getElementById(id).onclick = () => {
    botSkill = sk;
    ['botBadBtn', 'botGoodBtn', 'botOverBtn'].forEach(b => document.getElementById(b).classList.remove('selected'));
    document.getElementById(id).classList.add('selected');
  };
});
// Persistent Party Lobby Controls + STUN Cross-Network Sync + Chat & Emotes
const peerIceConfig = {
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      {
        urls: 'turn:openrelay.metered.ca:80',
        username: 'openrelayproject',
        credential: 'openrelayproject'
      },
      {
        urls: 'turn:openrelay.metered.ca:443',
        username: 'openrelayproject',
        credential: 'openrelayproject'
      }
    ]
  }
};

let partyInRoom = false;
let activeEmotes = {}; // { id: { icon, timer } }
const milestoneEmotes = [
  { id: 'gg', icon: '😎', label: 'GG', reqText: 'Default', check: () => true },
  { id: 'wave', icon: '👋', label: 'HI!', reqText: 'Clear Lvl 1', check: () => cleared.includes(0) },
  { id: 'fire', icon: '🔥', label: 'FIRE', reqText: 'Clear Lvl 10', check: () => cleared.includes(9) },
  { id: 'crown', icon: '👑', label: 'KING', reqText: 'Clear Lvl 20', check: () => cleared.includes(19) },
  { id: 'skull', icon: '💀', label: 'RIP', reqText: 'Beat Prestige 1', check: () => typeof prestigeCleared !== 'undefined' && prestigeCleared.includes(0) },
  { id: 'cosmic', icon: '🌌', label: 'GOD', reqText: 'Beat Trial 60 / Boss', check: () => store.get('cr_eternal_legit', '') === '1' || store.get('cr_final_boss_defeated', '') === '1' }
];
function isEmoteUnlocked(em) {
  return username === '4DM1N' || em.check();
}
function updatePartyUI() {
  const statusEl = document.getElementById('partyStatus');
  const createBtn = document.getElementById('createPartyBtn');
  const joinBtn = document.getElementById('joinPartyBtn');
  const disbandBtn = document.getElementById('disbandPartyBtn');
  const leaveBtn = document.getElementById('leavePartyBtn');
  if (isHost && partyCode) {
    createBtn.classList.add('hidden'); joinBtn.classList.add('hidden');
    disbandBtn.classList.remove('hidden'); leaveBtn.classList.add('hidden');
    const names = [username + ' (HOST)', ...Object.values(partyPeers).map(p => p.name || 'player')];
    statusEl.textContent = 'CODE: ' + partyCode + ' (' + (partyConns.length + 1) + '/' + raceCount + ') — ' + names.join(', ');
  } else if (!isHost && partyInRoom) {
    createBtn.classList.add('hidden'); joinBtn.classList.add('hidden');
    disbandBtn.classList.add('hidden'); leaveBtn.classList.remove('hidden');
    const names = [username, ...Object.values(partyPeers).map(p => p.name || 'player')];
    statusEl.textContent = 'IN PARTY ' + partyCode + ' — ' + names.join(', ');
  } else {
    createBtn.classList.remove('hidden'); joinBtn.classList.remove('hidden');
    disbandBtn.classList.add('hidden'); leaveBtn.classList.add('hidden');
    statusEl.textContent = 'NOT IN A PARTY';
  }
}
function broadcastParty(msg) {
  if (isHost) {
    partyConns.forEach(cn => { if (cn.open) cn.send(msg); });
  } else if (hostConn && hostConn.open) {
    hostConn.send(msg);
  }
}
function appendPartyChat(sender, text, isEmote) {
  const log = document.getElementById('partyChatLog');
  if (!log) return;
  const line = document.createElement('div');
  line.style.cssText = isEmote ? 'color:#ffd700;font-weight:bold;' : 'color:#e0e0ff;';
  line.textContent = sender + ': ' + text;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}
function triggerPartyEmote(em) {
  if (!isEmoteUnlocked(em)) {
    showToast('🔒 UNLOCK: ' + em.reqText);
    return;
  }
  const myId = peer ? peer.id : 'host';
  activeEmotes[myId] = { icon: em.icon + ' ' + em.label, timer: 130 };
  appendPartyChat(username, em.icon + ' ' + em.label, true);
  if (partyCode) {
    broadcastParty({ type: 'EMOTE', id: myId, name: username, icon: em.icon + ' ' + em.label });
  }
}
function closePartySession(reasonMsg) {
  if (isHost) partyConns.forEach(cn => { if (cn.open) cn.send({ type: 'DISBAND' }); });
  if (peer) { try { peer.destroy(); } catch (e) {} peer = null; }
  isHost = false; partyInRoom = false; partyCode = ''; partyConns = []; hostConn = null; partyPeers = {};
  updatePartyUI();
  if (reasonMsg) showToast(reasonMsg);
}
function handleIncomingPartyPacket(data, fromConn) {
  if (!data || !data.type) return;
  if (data.type === 'HELLO' || data.type === 'POS') {
    const senderId = data.id || (fromConn ? fromConn.peer : 'guest');
    partyPeers[senderId] = {
      id: senderId,
      name: data.name || 'player',
      x: data.x !== undefined ? data.x : 60,
      y: data.y !== undefined ? data.y : 260,
      dir: data.dir || 1,
      walk: data.walk || 0,
      ground: data.ground !== false,
      skinIdx: data.skinIdx || 0,
      skinData: data.skinData || null,
      accData: data.accData || null,
      isEternalUser: !!data.isEternalUser,
      isEternalAcc: !!data.isEternalAcc
    };
    if (isHost) {
      partyConns.forEach(other => { if (other !== fromConn && other.open) other.send({ ...data, id: senderId }); });
      if (data.type === 'HELLO') {
        showToast('✓ ' + (data.name || 'PLAYER') + ' JOINED!');
        appendPartyChat('SYSTEM', (data.name || 'Player') + ' joined the party!', true);
        broadcastParty({ type: 'ROSTER', hostName: username, hostId: peer.id, peers: partyPeers });
      }
    }
    updatePartyUI();
  } else if (data.type === 'ROSTER') {
    partyInRoom = true;
    partyPeers = data.peers || {};
    if (peer) delete partyPeers[peer.id];
    partyPeers[data.hostId || 'host'] = { id: data.hostId || 'host', name: data.hostName || 'HOST', x: 60, y: 260, dir: 1, walk: 0, ground: true, skinIdx: 0 };
    updatePartyUI();
  } else if (data.type === 'START') {
    raceOpp = 'PARTY';
    startRace(data.cfg);
  } else if (data.type === 'PVP_START') {
    raceOpp = 'PARTY';
    if (typeof startPvpArena === 'function') startPvpArena();
  } else if (data.type === 'PVP_SHOT' && mode === 'PVP') {
    if (isHost) partyConns.forEach(other => { if (other !== fromConn && other.open) other.send(data); });
    if (typeof pvpProjectiles !== 'undefined') {
      pvpProjectiles.push({ owner: data.id, ownerName: data.name, x: data.x, y: data.y, w: 14, h: 6, vx: data.vx, col: '#ff0055' });
    }
  } else if (data.type === 'CHAT') {
    if (isHost) partyConns.forEach(other => { if (other !== fromConn && other.open) other.send(data); });
    appendPartyChat(data.name || 'Player', data.text, false);
    if (state === 'PLAY') showToast('💬 ' + (data.name || 'Player') + ': ' + data.text);
  } else if (data.type === 'EMOTE') {
    if (isHost) partyConns.forEach(other => { if (other !== fromConn && other.open) other.send(data); });
    activeEmotes[data.id] = { icon: data.icon, timer: 130 };
    appendPartyChat(data.name || 'Player', data.icon, true);
  } else if (data.type === 'WIN') {
    if (isHost) partyConns.forEach(other => { if (other !== fromConn && other.open) other.send(data); });
    if (state === 'PLAY' && mode === 'RACE') finishRace(false, data.name || 'OPPONENT');
  } else if (data.type === 'DISBAND') {
    closePartySession('HOST DISBANDED PARTY');
  }
}
document.getElementById('createPartyBtn').onclick = () => {
  if (typeof Peer === 'undefined') { showToast('PEERJS STILL LOADING — TRY AGAIN'); return; }
  closePartySession();
  isHost = true; partyInRoom = true; partyConns = []; partyPeers = {};
  partyCode = String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById('partyStatus').textContent = 'CREATING PARTY...';
  peer = new Peer('cr-party-' + partyCode, peerIceConfig);
  peer.on('open', () => {
    updatePartyUI();
    showToast('PARTY CREATED: ' + partyCode);
    appendPartyChat('SYSTEM', 'Party ' + partyCode + ' created. Waiting for friends...', true);
  });
  peer.on('error', err => {
    showToast('PARTY ERROR: ' + err.type);
    closePartySession();
  });
  peer.on('connection', conn => {
    if (partyConns.length >= raceCount - 1) { conn.close(); return; }
    partyConns.push(conn);
    conn.on('open', () => {
      conn.send({ type: 'ROSTER', hostName: username, hostId: peer.id, peers: partyPeers });
      updatePartyUI();
    });
    conn.on('data', data => handleIncomingPartyPacket(data, conn));
    conn.on('close', () => {
      partyConns = partyConns.filter(c => c !== conn);
      const leftName = partyPeers[conn.peer] ? partyPeers[conn.peer].name : 'Player';
      delete partyPeers[conn.peer];
      updatePartyUI();
      appendPartyChat('SYSTEM', leftName + ' left the party.', true);
      broadcastParty({ type: 'ROSTER', hostName: username, hostId: peer.id, peers: partyPeers });
    });
  });
};
document.getElementById('joinPartyBtn').onclick = () => {
  if (typeof Peer === 'undefined') { showToast('PEERJS STILL LOADING — TRY AGAIN'); return; }
  const code = prompt('Enter 4-digit Party Code:');
  if (!code || !code.trim()) return;
  closePartySession();
  isHost = false; partyInRoom = false; partyPeers = {}; partyCode = code.trim();
  document.getElementById('partyStatus').textContent = 'CONNECTING TO ' + partyCode + '...';
  peer = new Peer(peerIceConfig);
  peer.on('open', () => {
    hostConn = peer.connect('cr-party-' + partyCode, { reliable: true });
    setTimeout(function() {
      if (!partyInRoom && partyCode) {
        closePartySession('CONNECTION TIMED OUT — CHECK WI-FI / HTTPS');
      }
    }, 6000);
    hostConn.on('open', () => {
      partyInRoom = true;
      updatePartyUI();
      hostConn.send({ type: 'HELLO', id: peer.id, name: username, x: 60, y: 260, dir: 1, walk: 0, ground: true, skinIdx: eqSkin });
      showToast('✓ JOINED PARTY ' + partyCode + '!');
      appendPartyChat('SYSTEM', 'Connected to party ' + partyCode + '!', true);
    });
    hostConn.on('data', data => handleIncomingPartyPacket(data, hostConn));
    hostConn.on('close', () => closePartySession('DISCONNECTED FROM PARTY'));
    hostConn.on('error', () => closePartySession('COULD NOT REACH PARTY ' + partyCode));
  });
  peer.on('error', () => closePartySession('PARTY ' + partyCode + ' NOT FOUND'));
};
document.getElementById('disbandPartyBtn').onclick = () => closePartySession('PARTY DISBANDED');
document.getElementById('leavePartyBtn').onclick = () => closePartySession('LEFT PARTY');
function renderMenus() {
  document.getElementById('recordsBar').innerHTML =
    '<span>🏆 BEST CAMPAIGN: ' + (bestTime > 0 ? fmtTime(bestTime) : '--:--.--') + '</span>' +
    '<span>| ∞ EASY: ' + bestMeters.EASY + 'm</span>' +
    '<span>| ∞ HARD: ' + bestMeters.HARD + 'm</span>' +
    '<span>| ∞ IMPOSSIBLE: ' + bestMeters.IMPOSSIBLE + 'm</span>';
  lvlGrid.innerHTML = '';
  raceLvlGrid.innerHTML = '';
  levels.forEach((l, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lvl-btn' + (cleared.includes(i) ? ' cleared' : '');
    const bestL = lvlTimes[i] ? (lvlTimes[i] / 1000).toFixed(2) + 's' : '--';
    b.innerHTML = (cleared.includes(i) ? '✓ ' : '') + l.name + '<span class="lvl-time">' + bestL + '</span>';
    b.onclick = () => startCampaign(i, true, false);
    lvlGrid.appendChild(b);
    const rb = document.createElement('button');
    rb.type = 'button';
    rb.className = 'lvl-btn';
    rb.innerHTML = '🏁 ' + l.name;
    rb.onclick = () => launchRace({ type: 'LVL', lvl: i });
    raceLvlGrid.appendChild(rb);
  });
  document.getElementById('previewSkinName').textContent = skins[eqSkin].name.toUpperCase();
  skinGrid.innerHTML = '';
  skins.forEach((s, i) => {
    const isUn = unlocked.includes(i);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'skin-btn ' + (isUn ? 'unlocked' : 'locked') + (eqSkin === i ? ' equipped' : '');
    if (isUn) {
      b.innerHTML = '<span class="dot" style="background:' + s.body + ';border:1px solid ' + s.scarf + '"></span>' + s.name;
      b.onclick = () => {
        eqSkin = i;
        localStorage.setItem('cr_eq', eqSkin);
        renderMenus();
        if (partyCode) broadcastParty({ type: 'POS', id: peer ? peer.id : 'host', name: username, x: 60, y: 260, dir: 1, walk: 0, ground: true, skinIdx: eqSkin });
      };
    } else {
      b.textContent = '🔒 ' + s.req;
    }
    skinGrid.appendChild(b);
  });
}
function showHome() {
  state = 'HOME';
  timerDisplay.textContent = '⏱ 00:00.00';
  hud.textContent = 'CYBER RUNNER';
  openHomeLayer('homeMain');
  renderMenus();
  updatePartyUI();
  homeScreen.classList.remove('hidden');
  endScreen.classList.add('hidden');
}
function startCampaign(idx, resetRun, fullRun) {
  mode = 'CAMPAIGN';
  if (resetRun) { deaths = 0; isFullCamp = fullRun; runStart = performance.now(); elapsed = 0; }
  lvlStart = performance.now();
  curLvl = idx;
  const l = levels[idx];
  plats = JSON.parse(JSON.stringify(l.plats));
  spikes = JSON.parse(JSON.stringify(l.spikes));
  drones = JSON.parse(JSON.stringify(l.drones));
  goal = { ...l.goal };
  p.x = l.spawn.x; p.y = l.spawn.y; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  camX = 0; keys = {};
  hud.textContent = 'LVL ' + (curLvl + 1) + '/20 | DEATHS: ' + deaths;
  homeScreen.classList.add('hidden'); endScreen.classList.add('hidden');
  state = 'PLAY';
}
function startEndless(diff) {
  mode = 'ENDLESS'; endDiff = diff; isFullCamp = false;
  isPrestigeMode = false;
  if (typeof isPrestige2Mode !== 'undefined') isPrestige2Mode = false;
  if (typeof gravFlipped !== 'undefined') gravFlipped = false;
  if (typeof activeLasers !== 'undefined') {
    activeLasers = []; activePads = []; activePortals = [];
    activeSwitches = []; activeDoors = []; activeGravZones = [];
    activePhasePlats = []; activeTurrets = []; turretBullets = [];
  }
  runStart = performance.now(); elapsed = 0;
  plats = [{ x: 0, y: 340, w: 360, h: 100 }];
  spikes = []; drones = []; goal = null;
  genX = 360; lastY = 340;
  p.x = 60; p.y = 260; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  camX = 0; keys = {};
  hud.textContent = '∞ ' + diffCfg[diff].label + ' | BEST: ' + bestMeters[diff] + 'm';
  homeScreen.classList.add('hidden'); endScreen.classList.add('hidden');
  state = 'PLAY';
}
function seededRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function buildCustomRaceTrack(diff, seed, goalMeters = 500) {
  const cfg = diffCfg[diff];
  const rng = seededRng(seed);
  const targetX = 60 + goalMeters * 18;
  plats = [{ x: 0, y: 340, w: 360, h: 100 }];
  spikes = []; drones = [];
  let gx = 360, ly = 340;
  while (gx < targetX - 220) {
    let gap = cfg.minGap + rng() * (cfg.maxGap - cfg.minGap);
    let w = cfg.minW + rng() * (cfg.maxW - cfg.minW);
    let dy = (rng() - 0.52) * 120;
    let ny = Math.max(130, Math.min(350, ly + dy));
    let px = Math.floor(gx + gap);
    let pw = Math.floor(w);
    let py = Math.floor(ny);
    let hasDrone = rng() < cfg.droneProb;
    let platObj = { x: px, y: py, w: pw, h: 440 - py };
    if (!hasDrone && rng() < cfg.moveProb) {
      platObj.type = 'move'; platObj.h = 22;
      if (rng() > 0.5) { platObj.mx = px; platObj.mw = 95; platObj.spd = diff === 'IMPOSSIBLE' ? 2.8 : 1.9; gx += 95; }
      else { platObj.my = py; platObj.mh = 80; platObj.spd = diff === 'IMPOSSIBLE' ? 2.4 : 1.6; }
    } else if (!hasDrone && diff === 'IMPOSSIBLE' && rng() < cfg.crumbleProb) {
      platObj.type = 'crumble'; platObj.h = 22;
    }
    plats.push(platObj);
    if (!platObj.type && pw >= 110 && rng() < cfg.spikeProb) {
      spikes.push({ x: px + Math.floor(pw / 2) - 20, y: py - 20, w: 40, h: 20 });
    }
    if (hasDrone) {
      drones.push({ x: px + pw / 2, y: py - 45, min: px - 35, max: px + pw + 35, spd: diff === 'IMPOSSIBLE' ? 4.8 : 3.2 });
    }
    gx = Math.max(gx, px + pw);
    ly = py;
  }
  let finX = Math.max(targetX, gx + 120);
  plats.push({ x: finX - 80, y: 260, w: 280, h: 180 });
  goal = { x: finX + 40, y: 190, w: 40, h: 70 };
}
function launchRace(cfg) {
  if (raceOpp === 'PARTY') {
    if (!isHost || !partyCode) { showToast('CREATE A PARTY OR WAIT FOR HOST!'); return; }
    broadcastParty({ type: 'START', cfg: cfg });
  }
  startRace(cfg);
}
function startRace(cfg) {
  mode = 'RACE';
  isPrestigeMode = false;
  if (typeof isPrestige2Mode !== 'undefined') isPrestige2Mode = false;
  if (typeof gravFlipped !== 'undefined') gravFlipped = false;
  if (typeof activeLasers !== 'undefined') {
    activeLasers = []; activePads = []; activePortals = [];
    activeSwitches = []; activeDoors = []; activeGravZones = [];
    activePhasePlats = []; activeTurrets = []; turretBullets = [];
  }
  lastRaceCfg = cfg;
  deaths = 0; runStart = performance.now(); elapsed = 0;
  if (cfg.type === 'CUSTOM') {
    buildCustomRaceTrack(cfg.diff, cfg.seed, cfg.goalMeters || 500);
  } else {
    const l = levels[cfg.lvl];
    plats = JSON.parse(JSON.stringify(l.plats));
    spikes = JSON.parse(JSON.stringify(l.spikes));
    drones = JSON.parse(JSON.stringify(l.drones));
    goal = { ...l.goal };
  }
  rivals = [];
  if (raceOpp === 'BOT') {
    const botSkins = Array.of(1, 2, 4, 8);
    for (let i = 1; i < raceCount; i++) {
      rivals.push({
        name: botSkill + ' BOT ' + i,
        x: 60, y: 260, w: 28, h: 46,
        vy: 0, jumps: 2, ground: false,
        dir: 1, walk: 0,
        spd: 5.2, // Exact same speed as player!
        skinIdx: botSkins[(i - 1) % botSkins.length],
        finished: false
      });
    }
  }
  p.x = 60; p.y = 260; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  camX = 0; keys = {};
  homeScreen.classList.add('hidden'); endScreen.classList.add('hidden');
  state = 'PLAY';
}
function finishRace(youWon, winnerName) {
  if (state === 'OVER') return;
  state = 'OVER';
  if (youWon) {
    playSfx('win');
    if (raceOpp === 'PARTY') broadcastParty({ type: 'WIN', name: username });
  } else {
    playSfx('die');
  }
  document.getElementById('endTitle').textContent = youWon ? '🏆 YOU WON THE RACE!' : '💀 YOU LOST!';
  document.getElementById('endTitle').style.color = youWon ? '#00ff88' : '#ff0055';
  document.getElementById('endStats').innerHTML =
    'Winner: <b>' + winnerName + '</b><br>' +
    'Your Time: <b>' + fmtTime(elapsed) + '</b> | Your Crashes: <b>' + deaths + '</b>';
  endScreen.classList.remove('hidden');
}
function getCustomGoalM() {
  const v = parseInt(document.getElementById('customMetersInput').value, 10);
  return Math.max(100, Math.min(10000, isNaN(v) ? 500 : v));
}
document.getElementById('codeBtn').onclick = () => {
  const code = prompt('Enter Secret Code:');
  if (code && code.trim().toLowerCase() === 'dash') {
    unlockSkin(24);
  } else if (code !== null) {
    showToast('❌ INVALID SECRET CODE');
  }
};
document.getElementById('homeBtn').onclick = showHome;
document.getElementById('endHomeBtn').onclick = showHome;
document.getElementById('playBtn').onclick = () => startCampaign(0, true, true);
document.getElementById('endEasyBtn').onclick = () => startEndless('EASY');
document.getElementById('endHardBtn').onclick = () => startEndless('HARD');
document.getElementById('endImpBtn').onclick = () => startEndless('IMPOSSIBLE');
document.getElementById('raceCustEasy').onclick = () => launchRace({ type: 'CUSTOM', diff: 'EASY', goalMeters: getCustomGoalM(), seed: Date.now() });
document.getElementById('raceCustHard').onclick = () => launchRace({ type: 'CUSTOM', diff: 'HARD', goalMeters: getCustomGoalM(), seed: Date.now() });
document.getElementById('raceCustImp').onclick = () => launchRace({ type: 'CUSTOM', diff: 'IMPOSSIBLE', goalMeters: getCustomGoalM(), seed: Date.now() });
document.getElementById('retryBtn').onclick = () => {
  if (mode === 'RACE' && lastRaceCfg) launchRace({ ...lastRaceCfg, seed: Date.now() });
  else if (mode === 'ENDLESS') startEndless(endDiff);
  else startCampaign(0, true, true);
};
const touchBar = document.querySelector('.touch-bar');
if (touchBar) {
  touchBar.classList.add('hidden');
  const bindTouch = (id, keyCode) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('touchstart', e => {
      e.preventDefault();
      if (keyCode === 'Jump') triggerJump();
      else keys[keyCode] = true;
    }, { passive: false });
    btn.addEventListener('touchend', e => {
      e.preventDefault();
      if (keyCode !== 'Jump') keys[keyCode] = false;
    }, { passive: false });
    btn.addEventListener('touchcancel', () => {
      if (keyCode !== 'Jump') keys[keyCode] = false;
    });
  };
  bindTouch('touchLeft', 'ArrowLeft');
  bindTouch('touchRight', 'ArrowRight');
  bindTouch('touchJump', 'Jump');
}
let lastTouchTime = 0;
window.addEventListener('touchstart', () => {
  lastTouchTime = performance.now();
  if (touchBar) touchBar.classList.remove('hidden');
}, { passive: true });
window.addEventListener('mousemove', () => {
  if (performance.now() - lastTouchTime > 500 && touchBar) {
    touchBar.classList.add('hidden');
  }
});
function triggerJump() {
  if (state !== 'PLAY' || p.jumps <= 0) return;
  const flipped = (typeof gravFlipped !== 'undefined' && gravFlipped);
  playSfx(p.jumps === 2 ? 'jump' : 'djump');
  p.vy = flipped ? 11.5 : -11.5;
  p.jumps--;
  p.ground = false;
  spawnParts(p.x + 14, flipped ? p.y : p.y + 46, skins[eqSkin].body, 8);
}
window.addEventListener('keydown', e => {
  if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT')) return;
  if (touchBar) touchBar.classList.add('hidden');
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', , 'ArrowRight'].includes(e.code)) e.preventDefault();
  keys[e.code] = true;
  if (e.code === 'Escape') showHome();
 
if ((e.code === 'Space' || e.code === 'Enter') && state === 'OVER' && document.activeElement !== usernameInput) {
    if (mode === 'RACE' && lastRaceCfg) launchRace({ ...lastRaceCfg, seed: Date.now() });
    else if (mode === 'ENDLESS') startEndless(endDiff);
    else startCampaign(0, true, true);
    return;
  }
  if (state === 'PLAY' && !e.repeat) {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') triggerJump();
    if (e.code === 'KeyR') die();
  }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
const p = { x: 60, y: 260, w: 28, h: 46, vx: 0, vy: 0, jumps: 2, dir: 1, ground: false, walk: 0 };
function hit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
function spawnParts(x, y, col, n) {
  for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, col, a: 1 });
}
function die() {
  playSfx('die');
  spawnParts(p.x + 14, p.y + 23, '#ff0055', 22);
  let meters = Math.max(0, Math.floor((p.x - 60) / 18));
  if (mode === 'ENDLESS') {
    state = 'OVER';
    let rec = '';
    if (meters > bestMeters[endDiff]) {
      bestMeters[endDiff] = meters;
      localStorage.setItem('cr_meters', JSON.stringify(bestMeters));
      rec = '<br><span style="color:#00ff88;font-weight:bold;">★ NEW RECORD!</span>';
    }
    document.getElementById('endTitle').textContent = 'ENDLESS RUN ENDED';
    document.getElementById('endTitle').style.color = '#ff0055';
    document.getElementById('endStats').innerHTML =
      'Difficulty: <b>' + diffCfg[endDiff].label + '</b><br>Distance: <b>' + meters + 'm</b> (Best: ' + bestMeters[endDiff] + 'm)' + rec;
    endScreen.classList.remove('hidden');
  } else if (mode === 'RACE') {
    deaths++;
    p.x = 60; p.y = 260; p.vx = 0; p.vy = 0; p.jumps = 2;
    camX = 0;
    showToast('💥 CRASHED! RESPAWNED AT START');
  } else {
    deaths++;
    startCampaign(curLvl, false, isFullCamp);
  }
}
function update() {
  frame++;
  if (state !== 'PLAY') return;
  elapsed = performance.now() - runStart;
  let meters = Math.max(0, Math.floor((p.x - 60) / 18));
  if (mode === 'ENDLESS') {
    timerDisplay.textContent = '📏 ' + meters + 'm | ⏱ ' + fmtTime(elapsed);
    const cfg = diffCfg[endDiff];
    if (meters >= cfg.goalM && !unlocked.includes(cfg.skinIdx)) unlockSkin(cfg.skinIdx);
    while (genX < p.x + 1500) {
      let gap = cfg.minGap + Math.random() * (cfg.maxGap - cfg.minGap);
      let w = cfg.minW + Math.random() * (cfg.maxW - cfg.minW);
      let dy = (Math.random() - 0.52) * 120;
      let ny = Math.max(130, Math.min(350, lastY + dy));
      let px = Math.floor(genX + gap), pw = Math.floor(w), py = Math.floor(ny);
      let hasDrone = Math.random() < cfg.droneProb;
      let platObj = { x: px, y: py, w: pw, h: 440 - py };
      if (!hasDrone && Math.random() < cfg.moveProb) {
        platObj.type = 'move'; platObj.h = 22;
        if (Math.random() > 0.5) { platObj.mx = px; platObj.mw = 95; platObj.spd = endDiff === 'IMPOSSIBLE' ? 2.8 : 1.9; genX += 95; }
        else { platObj.my = py; platObj.mh = 80; platObj.spd = endDiff === 'IMPOSSIBLE' ? 2.4 : 1.6; }
      } else if (!hasDrone && endDiff === 'IMPOSSIBLE' && Math.random() < cfg.crumbleProb) {
        platObj.type = 'crumble'; platObj.h = 22;
      }
      plats.push(platObj);
      if (!platObj.type && pw >= 110 && Math.random() < cfg.spikeProb) {
        spikes.push({ x: px + Math.floor(pw / 2) - 20, y: py - 20, w: 40, h: 20 });
      }
      if (hasDrone) {
        drones.push({ x: px + pw / 2, y: py - 45, min: px - 35, max: px + pw + 35, spd: endDiff === 'IMPOSSIBLE' ? 4.8 : 3.2 });
      }
      genX = Math.max(genX, px + pw);
      lastY = py;
    }
  } else if (mode === 'RACE') {
    if (lastRaceCfg && lastRaceCfg.type === 'CUSTOM') {
      const goalM = lastRaceCfg.goalMeters || 500;
      timerDisplay.textContent = '🏁 ' + username + ': ' + meters + '/' + goalM + 'm | ⏱ ' + fmtTime(elapsed);
      let oppStr = rivals.map(r => r.name + ': ' + Math.max(0, Math.floor((r.x - 60) / 18)) + 'm').join(' | ');
      hud.textContent = oppStr || 'WAITING FOR OPPONENTS...';
    } else {
      timerDisplay.textContent = '🏁 LEVEL RACE | ⏱ ' + fmtTime(elapsed);
      hud.textContent = (lastRaceCfg && levels[lastRaceCfg.lvl] ? levels[lastRaceCfg.lvl].name : 'LEVEL RACE') + ' (METERS HIDDEN)';
    }
    if (raceOpp === 'BOT') {
      for (let r of rivals) {
        if (r.finished) continue;

        r.x += r.dir * r.spd;
        let lookDist = r.spd * 24;
let aheadX = r.x + r.w / 2 + r.dir * lookDist;

let groundUnder = false;
let landingPlatform = null;
let stepUpAhead = false;

// Find the platform the bot is standing on and the next platform ahead.
for (let pl of plats) {
  if (pl.falling) continue;

  const overlapsNow = r.x + r.w > pl.x && r.x < pl.x + pl.w;
  if (overlapsNow && Math.abs((r.y + r.h) - pl.y) <= 18) {
    groundUnder = true;
  }

  if (aheadX >= pl.x - 12 && aheadX <= pl.x + pl.w + 12) {
    if (!landingPlatform || Math.abs(pl.y - (r.y + r.h)) < Math.abs(landingPlatform.y - (r.y + r.h))) {
      landingPlatform = pl;
    }
    if (pl.y < r.y + r.h - 18) stepUpAhead = true;
  }
}

const groundAhead = !!landingPlatform;
const gapAhead = groundUnder && !groundAhead;

// Predict where drones will be when the bot reaches them.
let droneThreat = false;
let droneJumpNow = false;

for (const d of drones) {
  const timeToReach = Math.max(0, (d.x - (r.x + r.w / 2)) / Math.max(1, r.spd));
  const predictedDroneX = d.x + d.spd * timeToReach;

  const sameRoute =
    Math.abs(predictedDroneX - aheadX) < 62 ||
    Math.abs(d.x - (r.x + r.w / 2)) < 38;

  const sameHeight = Math.abs(d.y - (r.y + 23)) < 58;

  if (sameRoute && sameHeight) {
    droneThreat = true;

    // Jump as the drone is approaching, rather than waiting until contact.
    if (timeToReach < 18 && timeToReach > 1) droneJumpNow = true;
  }
}

// Check for spikes far enough ahead to react before reaching them.
let spikeAhead = false;
for (const s of spikes) {
  const spikeNearPath =
    s.x < aheadX + 35 &&
    s.x + s.w > r.x &&
    Math.abs((s.y + s.h) - (r.y + r.h)) < 58;

  if (spikeNearPath) spikeAhead = true;
}

// Difficulty and race-level scaling: higher campaign levels react earlier.
const levelIndex =
  lastRaceCfg && lastRaceCfg.type === 'LVL' ? lastRaceCfg.lvl : 0;

const levelBonus = Math.min(0.12, levelIndex * 0.006);
const reactChance = Math.min(
  0.995,
  (botSkill === 'BAD' ? 0.72 : botSkill === 'GOOD' ? 0.91 : 0.99) + levelBonus
);

const shouldJump =
  gapAhead || stepUpAhead || spikeAhead || droneThreat || droneJumpNow;

if (shouldJump && r.ground && Math.random() < reactChance) {
  r.vy = -11.5;
  r.jumps = 1;
  r.ground = false;
  spawnParts(r.x + 14, r.y + 46, skins[r.skinIdx || 1].body, 5);
} else if (
  !r.ground &&
  r.jumps === 1 &&
  r.vy > 1 &&
  (droneThreat || spikeAhead || !groundAhead) &&
  Math.random() < reactChance
) {
  r.vy = -11.5;
  r.jumps = 0;
  spawnParts(r.x + 14, r.y + 46, skins[r.skinIdx || 1].body, 5);
}
        r.y += r.vy;
        r.ground = false;
        for (let pl of plats) {
          if (!pl.falling && hit(r, pl)) {
            if (r.vy > 0 && (r.y + r.h - r.vy) <= pl.y + 14) {
              r.y = pl.y - r.h; r.vy = 0; r.ground = true; r.jumps = 2;
              if (pl.type === 'move') { r.x = Math.max(0, r.x + pl.dx); r.y += pl.dy; }
            } else if (r.vy < 0) {
              r.y = pl.y + pl.h; r.vy = 0;
            }
          }
        }
        r.walk = r.ground ? r.walk + 0.28 : 0;
        let botDied = r.y > 490;
        for (let s of spikes) if (hit(r, { x: s.x + 4, y: s.y + 6, w: s.w - 8, h: s.h - 6 })) botDied = true;
        for (let d of drones) if (hit(r, { x: d.x - 11, y: d.y - 11, w: 22, h: 22 })) botDied = true;
        if (botDied) {
          spawnParts(r.x + 14, r.y + 23, '#ff0055', 18);
          r.x = 60; r.y = 260; r.vy = 0; r.jumps = 2; r.ground = false;
          continue;
        }
        if (goal && r.x + 28 >= goal.x) {
          r.finished = true;
          return finishRace(false, r.name);
        }
      }
    } else {
      if (frame % 3 === 0) {
        broadcastParty({ type: 'POS', id: peer ? peer.id : 'host', name: username, x: p.x, y: p.y, dir: p.dir, walk: p.walk, ground: p.ground, skinIdx: eqSkin });
      }
      rivals = Object.keys(partyPeers).map((pid, idx) => {
        const d = partyPeers[pid];
        return { id: pid, name: d.name || ('P' + (idx + 2)), x: d.x || 60, y: d.y || 260, dir: d.dir || 1, walk: d.walk || 0, ground: d.ground !== false, skinIdx: d.skinIdx || 0 };
      });
    }
  } else {
    timerDisplay.textContent = (isFullCamp ? '⏱ ' : '⏱ [PRAC] ') + fmtTime(elapsed);
  }
  for (let pl of plats) {
    pl.dx = 0; pl.dy = 0;
    if (pl.type === 'move') {
      if (pl.mx !== undefined) {
        let oldX = pl.x; pl.x += pl.spd;
        if (pl.x > pl.mx + pl.mw || pl.x < pl.mx) { pl.spd *= -1; pl.x += pl.spd; }
        pl.dx = pl.x - oldX;
      }
      if (pl.my !== undefined) {
        let oldY = pl.y; pl.y += pl.spd;
        if (pl.y > pl.my + pl.mh || pl.y < pl.my - pl.mh) { pl.spd *= -1; pl.y += pl.spd; }
        pl.dy = pl.y - oldY;
      }
    } else if (pl.type === 'crumble' && pl.triggered) {
      pl.timer--;
      if (pl.timer <= 0) { pl.falling = true; pl.y += 13; }
    }
  }
if (keys['ArrowLeft'] || keys['KeyA']) { p.vx = -5.2; p.dir = -1; }
else if (keys['ArrowRight'] || keys['KeyD']) { p.vx = 5.2; p.dir = 1; }
else { p.vx *= 0.75; if (Math.abs(p.vx) < 0.2) p.vx = 0; }
p.x = Math.max(0, p.x + p.vx);
for (let pl of plats) if (!pl.falling && hit(p, pl)) p.x = p.vx > 0 ? pl.x - p.w : pl.x + pl.w;
p.vy = Math.min(14, p.vy + 0.62);
p.y += p.vy;
p.ground = false;
for (let pl of plats) {
if (!pl.falling && hit(p, pl)) {
if (p.vy > 0) {
p.y = pl.y - p.h; p.vy = 0; p.ground = true; p.jumps = 2;
if (pl.type === 'move') { p.x = Math.max(0, p.x + pl.dx); p.y += pl.dy; }
if (pl.type === 'crumble' && !pl.triggered) {
pl.triggered = true; pl.timer = 15; playSfx('crumble');
spawnParts(pl.x + pl.w / 2, pl.y, '#ffbe0b', 6);
}
} else if (p.vy < 0) {
p.y = pl.y + pl.h; p.vy = 0;
}
}
}
p.walk = (Math.abs(p.vx) > 0.5 && p.ground) ? p.walk + 0.28 : 0;
if (p.y > 490) return die();
camX = Math.max(0, camX + ((p.x - 290) - camX) * 0.1);
if (typeof mode !== 'undefined' && mode === 'BOSS') {
  camY = 0; // Keep the 860x440 Final Boss arena locked in full view
} else {
  // Smoothly pan upward whenever the player climbs higher than y = 190, clamping at ground level (0)
  let targetCamY = Math.min(0, p.y - 190);
  camY = camY + (targetCamY - camY) * 0.12;
}
for (let s of spikes) if (hit(p, { x: s.x + 4, y: s.y + 6, w: s.w - 8, h: s.h - 6 })) return die();
for (let d of drones) {
d.x += d.spd;
if (d.x > d.max || d.x < d.min) d.spd *= -1;
if (hit(p, { x: d.x - 11, y: d.y - 11, w: 22, h: 22 })) return die();
}
if (mode === 'RACE' && goal && hit(p, goal)) {
spawnParts(goal.x + 20, goal.y + 35, '#00ff88', 30);
return finishRace(true, username);
}
if (mode === 'CAMPAIGN' && goal && hit(p, goal)) {
  const completedLvl = curLvl;
  goal = null; // Prevent double-triggering on the same frame
  playSfx('win');
  spawnParts(p.x + 14, p.y + 23, '#00ff88', 25);
  const stageMs = performance.now() - lvlStart;
  if (!lvlTimes[completedLvl] || stageMs < lvlTimes[completedLvl]) {
    lvlTimes[completedLvl] = stageMs;
    localStorage.setItem('cr_lvl_times', JSON.stringify(lvlTimes));
  }
  if (!cleared.includes(completedLvl)) {
    cleared.push(completedLvl);
    localStorage.setItem('cr_cleared', JSON.stringify(cleared));
  }
  // Only unlock standard campaign skins (indices 1 to 20)
  if (completedLvl < 20) {
    unlockSkin(completedLvl + 1);
  }
  const maxLvl = (typeof isPrestigeMode !== 'undefined' && isPrestigeMode) ? levels.length : 20;
  if (completedLvl + 1 >= maxLvl) {
    state = 'OVER';
    let finalStr = 'Campaign Time: <b>' + fmtTime(elapsed) + '</b> | Total Deaths: <b>' + deaths + '</b>';
    if (isFullCamp && !isPrestigeMode && (bestTime === 0 || elapsed < bestTime)) {
      bestTime = elapsed;
      store.set('cr_best_time', bestTime);
      finalStr += '<br><span style="color:#00ff88;font-weight:bold;">★ NEW FULL RUN RECORD!</span>';
    }
    document.getElementById('endTitle').textContent = isPrestigeMode ? 'ALL 30 PRESTIGE TRIALS CLEARED!' : 'ALL 20 LEVELS CLEARED!';
    document.getElementById('endTitle').style.color = '#00ff88';
    document.getElementById('endStats').innerHTML = finalStr;
    endScreen.classList.remove('hidden');
  } else {
    // Call the latest wrapped startCampaign cleanly
    window.startCampaign ? window.startCampaign(completedLvl + 1, false, isFullCamp) : startCampaign(completedLvl + 1, false, isFullCamp);
  }
}
for (let i = parts.length - 1; i >= 0; i--) {
let pt = parts[i]; pt.x += pt.vx; pt.y += pt.vy; pt.a -= 0.04;
if (pt.a <= 0) parts.splice(i, 1);
}
}
function getPrestigeTheme() {
  if (typeof isPrestige2Mode !== 'undefined' && isPrestige2Mode) {
    return {
      platFill: '#130b2e', platEdge: '#00f5d4',
      moveFill: '#290d3b', moveEdge: '#f15bb5',
      crumbFill: '#2b140e', crumbEdge: '#ffbe0b',
      bldgFill: '#0c0721', bldgStroke: 'rgba(241, 91, 181, 0.28)',
      winA: 'rgba(0, 245, 212, 0.32)', winB: 'rgba(241, 91, 181, 0.28)'
    };
  }
  if (typeof isPrestigeMode === 'undefined' || !isPrestigeMode) return null;
  const pNum = (curLvl - 20) + 1;
  if (pNum <= 10) {
    return {
      platFill: '#241436', platEdge: '#ffd700',
      moveFill: '#102b22', moveEdge: '#00ff88',
      crumbFill: '#2e101d', crumbEdge: '#ff0055',
      bldgFill: '#180e29', bldgStroke: 'rgba(255, 215, 0, 0.22)',
      winA: 'rgba(255, 215, 0, 0.28)', winB: 'rgba(155, 93, 229, 0.25)'
    };
  } else if (pNum <= 20) {
    return {
      platFill: '#2b0d14', platEdge: '#ff0055',
      moveFill: '#2b1c0d', moveEdge: '#ffbe0b',
      crumbFill: '#1f0808', crumbEdge: '#ff5400',
      bldgFill: '#210a10', bldgStroke: 'rgba(255, 0, 85, 0.24)',
      winA: 'rgba(255, 84, 0, 0.30)', winB: 'rgba(255, 190, 11, 0.22)'
    };
  } else {
    return {
      platFill: '#0b2420', platEdge: '#00f5d4',
      moveFill: '#1f0d36', moveEdge: '#e0aaff',
      crumbFill: '#260b2e', crumbEdge: '#f15bb5',
      bldgFill: '#0a1c1a', bldgStroke: 'rgba(0, 245, 212, 0.22)',
      winA: 'rgba(0, 245, 212, 0.28)', winB: 'rgba(224, 170, 255, 0.24)'
    };
  }
}
function drawCity() {
  const theme = getPrestigeTheme();
  const bW = 90;
  const startIdx = Math.floor((camX * 0.25) / bW);
  for (let i = startIdx; i < startIdx + 12; i++) {
    let bx = i * bW - (camX * 0.25);
    let bh = 110 + ((i * 73) % 160);
    let by = 440 - bh;
    ctx.fillStyle = theme ? theme.bldgFill : '#0e0f24';
    ctx.fillRect(bx, by, bW - 10, bh);
    ctx.strokeStyle = theme ? theme.bldgStroke : 'rgba(0, 243, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, bW - 10, bh);
    if (theme) {
      ctx.fillStyle = (i % 3 === 0) ? theme.winA : theme.winB;
    } else {
      ctx.fillStyle = (i % 3 === 0) ? 'rgba(255, 0, 85, 0.22)' : 'rgba(0, 243, 255, 0.16)';
    }
    for (let wy = by + 14; wy < 410; wy += 24) {
      ctx.fillRect(bx + 12, wy, 10, 6);
      ctx.fillRect(bx + 46, wy, 10, 6);
    }
  }
}
function drawRunner(c, sk, rx, ry, rdir, rwalk, isGround, label) {
let cx = rx + 14, cy = ry, leg = isGround ? Math.sin(rwalk) * 7 : 5;
let sh = sk.shape;
if (sh === 'wings' || sh === 'valkyrie' || sh === 'deity' || sh === 'overlord') {
let flap = Math.sin(frame * 0.18) * 6;
c.fillStyle = sh === 'overlord' ? 'rgba(0,243,255,0.35)' : 'rgba(255,255,255,0.28)';
c.beginPath(); c.moveTo(cx - 6, cy + 18); c.lineTo(cx - 26, cy + 6 + flap); c.lineTo(cx - 18, cy + 28); c.fill();
c.beginPath(); c.moveTo(cx + 6, cy + 18); c.lineTo(cx + 26, cy + 6 + flap); c.lineTo(cx + 18, cy + 28); c.fill();
}
c.strokeStyle = sk.scarf; c.lineWidth = (sh === 'reaper' || sh === 'overlord') ? 6 : 4;
c.beginPath(); c.moveTo(cx - rdir * 4, cy + 16);
c.lineTo(cx - rdir * 24, cy + 20 + Math.sin(frame * 0.2) * 5); c.stroke();
c.strokeStyle = sk.body; c.lineWidth = 5;
c.beginPath(); c.moveTo(cx, cy + 30); c.lineTo(cx - leg, cy + 45); c.stroke();
c.beginPath(); c.moveTo(cx, cy + 30); c.lineTo(cx + leg, cy + 45); c.stroke();
c.fillStyle = sk.armor; c.fillRect(cx - 8, cy + 15, 16, 17);
c.strokeStyle = sk.body; c.lineWidth = 2; c.strokeRect(cx - 8, cy + 15, 16, 17);
if (sh === 'spikes' || sh === 'reaper' || sh === 'overlord') {
c.fillStyle = sk.scarf;
c.beginPath(); c.moveTo(cx - 12, cy + 15); c.lineTo(cx - 8, cy + 10); c.lineTo(cx - 5, cy + 15); c.fill();
c.beginPath(); c.moveTo(cx + 12, cy + 15); c.lineTo(cx + 8, cy + 10); c.lineTo(cx + 5, cy + 15); c.fill();
}
c.fillStyle = sk.visor; c.beginPath(); c.arc(cx, cy + 9, 9, 0, 6.28); c.fill();
c.fillStyle = sk.body; c.fillRect(rdir === 1 ? cx + 1 : cx - 9, cy + 6, 8, 4);
if (sh === 'ninja') {
c.fillStyle = sk.scarf; c.fillRect(cx - 9, cy + 3, 18, 3);
} else if (sh === 'hood' || sh === 'reaper') {
c.strokeStyle = sk.body; c.lineWidth = 3;
c.beginPath(); c.arc(cx, cy + 9, 10, 3.14, 0); c.stroke();
} else if (sh === 'horns') {
c.fillStyle = sk.scarf;
c.beginPath(); c.moveTo(cx - 5, cy + 2); c.lineTo(cx - 9, cy - 7); c.lineTo(cx - 1, cy + 1); c.fill();
c.beginPath(); c.moveTo(cx + 5, cy + 2); c.lineTo(cx + 9, cy - 7); c.lineTo(cx + 1, cy + 1); c.fill();
} else if (sh === 'halo' || sh === 'deity') {
c.strokeStyle = '#ffd700'; c.lineWidth = 2;
c.beginPath(); c.ellipse(cx, cy - 4, 9, 3, 0, 0, 6.28); c.stroke();
} else if (sh === 'crown' || sh === 'valkyrie' || sh === 'overlord') {
c.fillStyle = '#ffd700';
c.beginPath(); c.moveTo(cx - 7, cy + 1); c.lineTo(cx - 7, cy - 6); c.lineTo(cx - 3, cy - 2);
c.lineTo(cx, cy - 8); c.lineTo(cx + 3, cy - 2); c.lineTo(cx + 7, cy - 6); c.lineTo(cx + 7, cy + 1); c.fill();
}
if (label) {
c.fillStyle = '#fff';
c.font = 'bold 11px monospace';
c.textAlign = 'center';
c.fillText(label, cx, cy - 13);
}
}
function draw() {
ctx.clearRect(0, 0, 860, 440);
drawCity();
ctx.save(); ctx.translate(-camX, -camY);
const pTheme = getPrestigeTheme();
for (let pl of plats) {
  let px = pl.x + (pl.type === 'crumble' && pl.triggered && !pl.falling ? (Math.random() - 0.5) * 4 : 0);
  let edgeCol, fillCol;
  if (pTheme) {
    edgeCol = pl.type === 'move' ? pTheme.moveEdge : (pl.type === 'crumble' ? pTheme.crumbEdge : pTheme.platEdge);
    fillCol = pl.type === 'crumble' ? pTheme.crumbFill : (pl.type === 'move' ? pTheme.moveFill : pTheme.platFill);
  } else {
    edgeCol = pl.type === 'move' ? '#b5179e' : (pl.type === 'crumble' ? '#ff9e00' : '#00f3ff');
    fillCol = pl.type === 'crumble' ? '#2b1c10' : (pl.type === 'move' ? '#241236' : '#16182e');
  }
  ctx.fillStyle = fillCol;
  ctx.fillRect(px, pl.y, pl.w, pl.h);
  ctx.strokeStyle = edgeCol;
  ctx.lineWidth = 2;
  ctx.strokeRect(px, pl.y, pl.w, pl.h);
  ctx.fillStyle = edgeCol;
  ctx.fillRect(px, pl.y, pl.w, 4);
}
ctx.fillStyle = '#ff0055';
for (let s of spikes) {
  for (let i = 0; i < Math.floor(s.w / 20); i++) {
    let sx = s.x + i * 20;
    ctx.beginPath();
    if (s.ceiling) {
      // Pointing downward from ceiling
      ctx.moveTo(sx, s.y);
      ctx.lineTo(sx + 10, s.y + s.h);
      ctx.lineTo(sx + 20, s.y);
    } else {
      // Pointing upward from floor
      ctx.moveTo(sx, s.y + s.h);
      ctx.lineTo(sx + 10, s.y);
      ctx.lineTo(sx + 20, s.y + s.h);
    }
    ctx.fill();
  }
}
for (let d of drones) {
ctx.fillStyle = '#ffbe0b'; ctx.beginPath(); ctx.arc(d.x, d.y, 12, 0, 6.28); ctx.fill();
ctx.fillStyle = '#ff0055'; ctx.fillRect(d.x - 8, d.y - 3, 16, 6);
}
if ((mode === 'CAMPAIGN' || mode === 'RACE') && goal) {
ctx.fillStyle = 'rgba(0,255,136,0.25)'; ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 3;
ctx.fillRect(goal.x, goal.y, goal.w, goal.h); ctx.strokeRect(goal.x, goal.y, goal.w, goal.h);
}
if (mode === 'RACE') {
ctx.globalAlpha = 0.85;
for (let r of rivals) {
drawRunner(ctx, skins[r.skinIdx || 0], r.x, r.y, r.dir || 1, r.walk || 0, r.ground !== false, r.name);
}
ctx.globalAlpha = 1;
}
if (typeof gravFlipped !== 'undefined' && gravFlipped) {
  ctx.save();
  ctx.translate(0, p.y * 2 + p.h);
  ctx.scale(1, -1);
  drawRunner(ctx, skins[eqSkin], p.x, p.y, p.dir, p.walk, p.ground, '');
  ctx.restore();
} else {
  if (typeof gravFlipped !== 'undefined' && gravFlipped) {
  ctx.save();
  ctx.translate(0, p.y * 2 + p.h);
  ctx.scale(1, -1);
  drawRunner(ctx, skins[eqSkin], p.x, p.y, p.dir, p.walk, p.ground, '');
  ctx.restore();
} else {
  drawRunner(ctx, skins[eqSkin], p.x, p.y, p.dir, p.walk, p.ground, mode === 'RACE' ? username : '');
}
}
for (let pt of parts) {
ctx.globalAlpha = pt.a; ctx.fillStyle = pt.col; ctx.fillRect(pt.x, pt.y, 4, 4); ctx.globalAlpha = 1;
}
ctx.restore();
// Live Skin Locker 50/50 Preview Canvas
if (state === 'HOME' && !document.getElementById('panelSkins').classList.contains('hidden')) {
pCtx.clearRect(0, 0, 220, 175);
pCtx.fillStyle = '#16182e'; pCtx.fillRect(40, 130, 140, 14);
pCtx.strokeStyle = '#00f3ff'; pCtx.lineWidth = 2; pCtx.strokeRect(40, 130, 140, 14);
let liveName = usernameInput.value.trim() || 'player';
drawRunner(pCtx, skins[eqSkin], 96, 84, 1, frame * 0.14, true, liveName);
}
}
// Auto-Regenerating Crumble Platforms & Race Reset Patch
const _origDie = die;
die = function() {
  _origDie();
  if (mode === 'RACE') {
    for (let pl of plats) {
      if (pl.type === 'crumble') {
        if (pl.origY !== undefined) pl.y = pl.origY;
        pl.triggered = false; pl.falling = false; pl.timer = 0; pl.regen = 0;
      }
    }
  }
};
const _origUpdate = update;
update = function() {
  for (let pl of plats) {
    if (pl.type === 'crumble') {
      if (pl.origY === undefined) pl.origY = pl.y;
      if (pl.falling) {
        pl.regen = (pl.regen || 150) - 1;
        if (pl.regen <= 0) {
          pl.y = pl.origY;
          pl.triggered = false;
          pl.falling = false;
          spawnParts(pl.x + pl.w / 2, pl.y + 10, '#00f3ff', 10);
        }
      }
    }
  }
  _origUpdate();
};
// === LEVEL 10+ COSMETIC SHOP (PART 1 OF 3) ===
var coins = parseInt(store.get('cr_coins', '0'), 10);
var ownedTrails = JSON.parse(store.get('cr_trails', '["none"]'));
var eqTrail = store.get('cr_eq_trail', 'none');
var ownedAccs = JSON.parse(store.get('cr_accs', '["none"]'));
var eqAcc = store.get('cr_eq_acc', 'none');
var shards = [];
var shopSkins = [
  { name:"⚡ Glitch Spectre", body:"#00f3ff", scarf:"#ff0055", visor:"#090910", armor:"#1a1a2e", shape:"hood", fx:"glitch", price:150 },
  { name:"🌌 Astral Monarch", body:"#9b5de5", scarf:"#00f5d4", visor:"#ffd700", armor:"#240046", shape:"deity", fx:"astral", price:250 },
  { name:"🔥 Inferno Seraph", body:"#ff5400", scarf:"#ffd700", visor:"#ffffff", armor:"#800000", shape:"valkyrie", fx:"inferno", price:350 },
  { name:"⚔️ Ronin Shogun", body:"#ff0055", scarf:"#ffffff", visor:"#00f3ff", armor:"#111111", shape:"horns", fx:"shogun", price:450 },
  { name:"🌈 Hyperion God", body:"#00ff88", scarf:"#ffbe0b", visor:"#ffffff", armor:"#3a0ca3", shape:"overlord", fx:"chroma", price:600 }
];
var shopSkinStartIdx = skins.length;
for (var skI = 0; skI < shopSkins.length; skI++) {
  skins.push({
    name: shopSkins[skI].name, body: shopSkins[skI].body, scarf: shopSkins[skI].scarf,
    visor: shopSkins[skI].visor, armor: shopSkins[skI].armor, shape: shopSkins[skI].shape,
    fx: shopSkins[skI].fx, req: 'Shop: ' + shopSkins[skI].price + '🪙'
  });
}
var shopTrails = [
  { id:"none", name:"No Trail", price:0, cols:["#888"] },
  { id:"sparks", name:"Cyan Sparks", price:100, cols:["#00f3ff", "#ffffff"] },
  { id:"sunset", name:"Cyber Sunset (3-Col)", price:180, cols:["#ff0055", "#ff9e00", "#ffd700"] },
  { id:"plasma", name:"Toxic Plasma (2-Col)", price:250, cols:["#00ff88", "#9b5de5"] },
  { id:"frostfire", name:"Frostfire (2-Col)", price:340, cols:["#00bbf9", "#ff5400", "#ffffff"] },
  { id:"rainbow", name:"Hyper Rainbow", price:480, cols:["rainbow"] }
];
var shopAccs = [
  { id:"none", theme:"Default", name:"No Accessory", price:0 },
  { id:"katana", theme:"Samurai", name:"[Samurai] Neon Katana", price:140 },
  { id:"oni", theme:"Samurai", name:"[Samurai] Oni Horns", price:190 },
  { id:"jetpack", theme:"Mecha", name:"[Mecha] Dual Jetpack", price:240 },
  { id:"pet", theme:"Mecha", name:"[Mecha] Orbit Drone", price:300 },
  { id:"ears", theme:"Cyberpunk", name:"[Cyber] Holo Cat Ears", price:220 },
  { id:"arvisor", theme:"Cyberpunk", name:"[Cyber] AR Glitch Visor", price:280 },
  { id:"voidwings", theme:"Mystic", name:"[Mystic] Void Wings", price:380 },
  { id:"firehalo", theme:"Mystic", name:"[Mystic] Blazing Halo", price:460 }
];
function addCoins(amt) {
  if (!cleared.includes(9)) return;
  coins += amt;
  store.set('cr_coins', coins);
  updateShopVisibility();
}
var homeMainEl = document.getElementById('homeMain');
var openShopBtn = document.createElement('button');
openShopBtn.type = 'button';
openShopBtn.className = 'btn-hard mc-btn hidden';
openShopBtn.id = 'openShopBtn';
openShopBtn.textContent = '🛒 CYBER SHOP (0🪙)';
homeMainEl.appendChild(openShopBtn);
var panelShop = document.createElement('div');
panelShop.className = 'tab-panel hidden';
panelShop.id = 'panelShop';
panelShop.innerHTML =
  '<div class="mode-row" style="justify-content:space-between;width:100%;">' +
    '<button type="button" class="btn-home" id="backFromShop">← BACK</button>' +
    '<span class="sec-title" style="font-size:12px;color:#ffbe0b;">Cyber Cosmetic Shop</span>' +
    '<span id="shopCoinDisplay" style="font-weight:bold;color:#ffbe0b;font-size:13px;">0 🪙</span>' +
  '</div>' +
  '<div style="display:flex;gap:8px;width:100%;height:285px;overflow-y:auto;text-align:left;">' +
    '<div style="flex:1;background:#141629;border:1px solid #2d3159;border-radius:8px;padding:8px;overflow-y:auto;">' +
      '<div class="sec-title" style="margin-bottom:6px;color:#00f3ff;">Mythic Animated Skins</div>' +
      '<div id="shopSkinsList" style="display:flex;flex-direction:column;gap:5px;"></div>' +
    '</div>' +
    '<div style="flex:1;background:#141629;border:1px solid #2d3159;border-radius:8px;padding:8px;overflow-y:auto;">' +
      '<div class="sec-title" style="margin-bottom:6px;color:#00ff88;">Multi-Color Trails</div>' +
      '<div id="shopTrailsList" style="display:flex;flex-direction:column;gap:5px;"></div>' +
    '</div>' +
    '<div style="flex:1;background:#141629;border:1px solid #2d3159;border-radius:8px;padding:8px;overflow-y:auto;">' +
      '<div class="sec-title" style="margin-bottom:6px;color:#f15bb5;">Themed Accessories</div>' +
      '<div id="shopAccsList" style="display:flex;flex-direction:column;gap:5px;"></div>' +
    '</div>' +
  '</div>';
document.getElementById('homeScreen').appendChild(panelShop);
function updateShopVisibility() {
  var lvl10Cleared = cleared.includes(9);
  openShopBtn.classList.toggle('hidden', !lvl10Cleared);
  openShopBtn.textContent = '🛒 CYBER SHOP (' + coins + '🪙)';
  var sc = document.getElementById('shopCoinDisplay');
  if (sc) sc.textContent = coins + ' 🪙';
}
var _origOpenLayer = openHomeLayer;
openHomeLayer = function(layerId) {
  _origOpenLayer(layerId);
  panelShop.classList.toggle('hidden', layerId !== 'panelShop');
  if (layerId === 'panelShop') renderShop();
  updateShopVisibility();
};
openShopBtn.onclick = function() { openHomeLayer('panelShop'); };
document.getElementById('backFromShop').onclick = function() { openHomeLayer('homeMain'); };
function renderShop() {
  updateShopVisibility();
  var sList = document.getElementById('shopSkinsList');
  var tList = document.getElementById('shopTrailsList');
  var aList = document.getElementById('shopAccsList');
  sList.innerHTML = ''; tList.innerHTML = ''; aList.innerHTML = '';
  shopSkins.forEach(function(sk, idx) {
    var realIdx = shopSkinStartIdx + idx;
    var isOwned = unlocked.includes(realIdx);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn' + (eqSkin === realIdx ? ' selected' : '');
    btn.style.width = '100%'; btn.style.textAlign = 'left';
    btn.textContent = isOwned ? (eqSkin === realIdx ? '✓ ' : '') + sk.name : sk.name + ' — ' + sk.price + '🪙';
    btn.onclick = function() {
      if (isOwned) { eqSkin = realIdx; store.set('cr_eq', eqSkin); renderMenus(); renderShop(); }
      else if (coins >= sk.price) { addCoins(-sk.price); unlockSkin(realIdx); renderShop(); }
      else showToast('NEED ' + sk.price + ' COINS!');
    };
    sList.appendChild(btn);
  });
  shopTrails.forEach(function(tr) {
    var isOwned = ownedTrails.includes(tr.id);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn' + (eqTrail === tr.id ? ' selected' : '');
    btn.style.width = '100%'; btn.style.textAlign = 'left';
    btn.textContent = isOwned ? (eqTrail === tr.id ? '✓ ' : '') + tr.name : tr.name + ' — ' + tr.price + '🪙';
    btn.onclick = function() {
      if (isOwned) { eqTrail = tr.id; store.set('cr_eq_trail', eqTrail); renderShop(); }
      else if (coins >= tr.price) {
        addCoins(-tr.price); ownedTrails.push(tr.id); store.set('cr_trails', JSON.stringify(ownedTrails));
        eqTrail = tr.id; store.set('cr_eq_trail', eqTrail); playSfx('unlock'); renderShop();
      } else showToast('NEED ' + tr.price + ' COINS!');
    };
    tList.appendChild(btn);
  });
  shopAccs.forEach(function(ac) {
    var isOwned = ownedAccs.includes(ac.id);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn' + (eqAcc === ac.id ? ' selected' : '');
    btn.style.width = '100%'; btn.style.textAlign = 'left';
    btn.textContent = isOwned ? (eqAcc === ac.id ? '✓ ' : '') + ac.name : ac.name + ' — ' + ac.price + '🪙';
    btn.onclick = function() {
      if (isOwned) { eqAcc = ac.id; store.set('cr_eq_acc', eqAcc); renderShop(); }
      else if (coins >= ac.price) {
        addCoins(-ac.price); ownedAccs.push(ac.id); store.set('cr_accs', JSON.stringify(ownedAccs));
        eqAcc = ac.id; store.set('cr_eq_acc', eqAcc); playSfx('unlock'); renderShop();
      } else showToast('NEED ' + ac.price + ' COINS!');
    };
    aList.appendChild(btn);
  });
}
// === LEVEL 10+ COSMETIC SHOP (PART 3 OF 3) ===
function spawnLevelShards() {
  shards = [];
  if (!cleared.includes(9)) return;
  if (mode === 'CAMPAIGN' && curLvl < 10) return;
  for (var i = 1; i < plats.length; i++) {
    var pl = plats[i];
    if (pl.w >= 65) {
      shards.push({ x: pl.x + pl.w / 2, y: pl.y - 26, taken: false });
    }
  }
}
var _origStartCamp = startCampaign;
startCampaign = function(idx, resetRun, fullRun) {
  _origStartCamp(idx, resetRun, fullRun);
  spawnLevelShards();
};
var _origStartEnd = startEndless;
startEndless = function(diff) {
  _origStartEnd(diff);
  shards = [];
};
var _origStartRace = startRace;
startRace = function(cfg) {
  _origStartRace(cfg);
  spawnLevelShards();
};
var _origDrawRunner = drawRunner;
drawRunner = function(c, sk, rx, ry, rdir, rwalk, isGround, label, accOverride) {
  var activeAcc = accOverride !== undefined ? accOverride : eqAcc;
  var cx = rx + 14, cy = ry;
  var drawSk = sk;
  if (sk.fx === 'chroma') {
    var hue = (frame * 6) % 360;
    drawSk = { name: sk.name, body: 'hsl(' + hue + ',100%,55%)', scarf: 'hsl(' + ((hue + 120) % 360) + ',100%,60%)', visor: '#ffffff', armor: 'hsl(' + ((hue + 240) % 360) + ',80%,25%)', shape: sk.shape };
  } else if (sk.fx === 'glitch' && frame % 12 < 3) {
    rx += (Math.random() - 0.5) * 5;
    cx = rx + 14;
    drawSk = { name: sk.name, body: '#ff0055', scarf: '#00f3ff', visor: '#ffffff', armor: '#090910', shape: sk.shape };
  }
  if (sk.fx === 'astral' || sk.fx === 'inferno' || sk.fx === 'chroma') {
    var pulse = 18 + Math.sin(frame * 0.15) * 4;
    c.strokeStyle = sk.fx === 'inferno' ? 'rgba(255,84,0,0.45)' : (sk.fx === 'astral' ? 'rgba(155,93,229,0.5)' : 'rgba(0,255,136,0.45)');
    c.lineWidth = 2;
    c.beginPath(); c.arc(cx, cy + 22, pulse, 0, 6.28); c.stroke();
  }
  if (activeAcc === 'katana') {
    c.strokeStyle = '#00f3ff'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(cx - rdir * 5, cy + 28); c.lineTo(cx - rdir * 20, cy); c.stroke();
    c.strokeStyle = '#ffd700'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(cx - rdir * 13, cy + 10); c.lineTo(cx - rdir * 6, cy + 14); c.stroke();
  } else if (activeAcc === 'jetpack') {
    c.fillStyle = '#3a86ff'; c.fillRect(cx - rdir * 14, cy + 13, 8, 16);
    c.fillStyle = '#ff5400'; c.fillRect(cx - rdir * 13, cy + 29, 6, 5 + Math.sin(frame * 0.6) * 3);
  } else if (activeAcc === 'voidwings') {
    var wFlap = Math.sin(frame * 0.2) * 7;
    c.fillStyle = 'rgba(155,93,229,0.55)';
    c.beginPath(); c.moveTo(cx - 5, cy + 16); c.lineTo(cx - 30, cy + 2 + wFlap); c.lineTo(cx - 20, cy + 30); c.fill();
    c.beginPath(); c.moveTo(cx + 5, cy + 16); c.lineTo(cx + 30, cy + 2 + wFlap); c.lineTo(cx + 20, cy + 30); c.fill();
  }
  _origDrawRunner(c, drawSk, rx, ry, rdir, rwalk, isGround, label);
  if (activeAcc === 'ears') {
    c.fillStyle = '#f15bb5';
    c.beginPath(); c.moveTo(cx - 7, cy + 3); c.lineTo(cx - 10, cy - 7); c.lineTo(cx - 2, cy + 1); c.fill();
    c.beginPath(); c.moveTo(cx + 7, cy + 3); c.lineTo(cx + 10, cy - 7); c.lineTo(cx + 2, cy + 1); c.fill();
  } else if (activeAcc === 'oni') {
    c.fillStyle = '#ff0055';
    c.beginPath(); c.moveTo(cx - 5, cy + 2); c.lineTo(cx - 11, cy - 9); c.lineTo(cx - 1, cy + 1); c.fill();
    c.beginPath(); c.moveTo(cx + 5, cy + 2); c.lineTo(cx + 11, cy - 9); c.lineTo(cx + 1, cy + 1); c.fill();
  } else if (activeAcc === 'arvisor') {
    c.fillStyle = 'rgba(0,243,255,0.75)';
    c.fillRect(rdir === 1 ? cx : cx - 11, cy + 5, 11, 5);
  } else if (activeAcc === 'firehalo') {
    c.strokeStyle = '#ff5400'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(cx, cy - 5, 10, 3.5, 0, 0, 6.28); c.stroke();
  } else if (activeAcc === 'pet') {
    var py = cy - 6 + Math.sin(frame * 0.15) * 4;
    var px = cx - rdir * 22;
    c.fillStyle = '#00ff88'; c.beginPath(); c.arc(px, py, 5, 0, 6.28); c.fill();
    c.fillStyle = '#090910'; c.fillRect(px - 3, py - 1, 6, 2);
  }
};
var lvl10Popup = document.createElement('div');
lvl10Popup.className = 'screen hidden';
lvl10Popup.style.zIndex = '25';
lvl10Popup.innerHTML =
  '<h1 style="color:#ffbe0b;text-shadow:0 0 16px #ffbe0b;font-size:28px;">🛒 CYBER SHOP UNLOCKED!</h1>' +
  '<p style="font-size:15px;margin:14px 0;max-width:460px;line-height:1.6;color:#e0e0ff;">' +
    'You cleared <b>Level 10</b>!<br><br>' +
    'From <b>Level 11 onward</b> (and in Endless &amp; Multiplayer), golden <b>Data Shards (🪙)</b> and completion bounties are now active.<br>' +
    'Visit the <b>Cyber Shop</b> on the Home Screen to spend your coins on animated <b>Mythic Skins, Multi-Color Trails, and Themed Accessories</b>!' +
  '</p>' +
  '<button type="button" class="btn-easy" id="closeLvl10Popup" style="padding:10px 22px;font-size:14px;">▶ CONTINUE TO LEVEL 11</button>';
document.querySelector('.game-box').appendChild(lvl10Popup);
document.getElementById('closeLvl10Popup').onclick = function() {
  lvl10Popup.classList.add('hidden');
  lvlStart = performance.now();
  state = 'PLAY';
};
var seenShopPopup = store.get('cr_shop_popup', '0') === '1';
var _shopPrevUpdate = update;
update = function() {
  var prevLvl = curLvl;
  var prevState = state;
  _shopPrevUpdate();
  if (state === 'PLAY') {
    if (eqTrail !== 'none' && frame % 2 === 0) {
      var trObj = shopTrails.find(function(t) { return t.id === eqTrail; });
      var pCol = '#00f3ff';
      if (trObj) {
        if (trObj.cols[0] === 'rainbow') pCol = 'hsl(' + ((frame * 14) % 360) + ',100%,60%)';
        else pCol = trObj.cols[Math.floor(Math.random() * trObj.cols.length)];
      }
      parts.push({
        x: p.x + 14 + (Math.random() - 0.5) * 10,
        y: p.y + 24 + (Math.random() - 0.5) * 14,
        vx: -p.dir * 1.6, vy: (Math.random() - 0.5) * 1.6,
        col: pCol, a: 0.95
      });
    }
    if (mode === 'ENDLESS' && cleared.includes(9) && frame % 45 === 0 && plats.length > 0) {
      var lastPl = plats[plats.length - 1];
      if (!lastPl.hasShard) {
        lastPl.hasShard = true;
        shards.push({ x: lastPl.x + lastPl.w / 2, y: lastPl.y - 26, taken: false });
      }
    }
    for (var s = 0; s < shards.length; s++) {
      var sh = shards[s];
      if (!sh.taken && Math.abs((p.x + 14) - sh.x) < 24 && Math.abs((p.y + 23) - sh.y) < 28) {
        sh.taken = true;
        addCoins(5);
        spawnParts(sh.x, sh.y, '#ffbe0b', 8);
      }
    }
    if (mode === 'CAMPAIGN' && prevLvl === 9 && curLvl === 10 && !seenShopPopup) {
      seenShopPopup = true;
      store.set('cr_shop_popup', '1');
      state = 'POPUP';
      playSfx('unlock');
      lvl10Popup.classList.remove('hidden');
    }
    if (mode === 'CAMPAIGN' && curLvl > prevLvl && prevLvl >= 10) {
      addCoins(25 + prevLvl * 4);
    }
  }
  if (prevState === 'PLAY' && state === 'OVER' && cleared.includes(9)) {
    if (mode === 'ENDLESS') {
      var distCoins = Math.floor(Math.max(0, (p.x - 60) / 18) / 100) * 15;
      if (distCoins > 0) addCoins(distCoins);
    } else if (mode === 'RACE' && document.getElementById('endTitle').textContent.indexOf('WON') !== -1) {
      addCoins(60);
    } else if (mode === 'CAMPAIGN' && curLvl + 1 >= levels.length) {
      addCoins(150);
    }
  }
};
var _shopPrevDraw = draw;
draw = function() {
  _shopPrevDraw();
  if (state === 'PLAY') {
    ctx.save(); ctx.translate(-camX, -camY);
    for (var i = 0; i < shards.length; i++) {
      var sh = shards[i];
      if (sh.taken) continue;
      var bob = Math.sin(frame * 0.12 + i) * 3;
      ctx.fillStyle = '#ffbe0b';
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y - 8 + bob);
      ctx.lineTo(sh.x + 6, sh.y + bob);
      ctx.lineTo(sh.x, sh.y + 8 + bob);
      ctx.lineTo(sh.x - 6, sh.y + bob);
      ctx.fill();
    }
    ctx.restore();
  }
};
updateShopVisibility();
// === 4DM1N CREATOR PANEL === 
var customShopData = JSON.parse(store.get('cr_admin_items', '{"skins":[],"trails":[],"accs":[]}'));
function loadSavedAdminItems() {
  customShopData.skins.forEach(function(sk) {
    if (sk.deleted) return;
    shopSkins.push(sk);
    skins.push({
      name: sk.name, body: sk.body, scarf: sk.scarf,
      visor: sk.visor, armor: sk.armor, shape: sk.shape,
      fx: sk.fx, customColors: sk.customColors || null,
      isAdminCustom: true, req: 'Shop: ' + sk.price + '🪙'
    });
  });
  customShopData.trails.forEach(function(tr) {
    if (!tr.deleted) shopTrails.push(tr);
  });
  customShopData.accs.forEach(function(ac) {
    if (!ac.deleted) shopAccs.push(ac);
  });
}
loadSavedAdminItems();
// Admin Button on Home Screen 
var openAdminBtn = document.createElement('button'); openAdminBtn.type = 'button'; openAdminBtn.className = 'btn-imp mc-btn hidden'; openAdminBtn.id = 'openAdminBtn'; openAdminBtn.textContent = '🛠️ 4DM1N CREATOR'; document.getElementById('homeMain').appendChild(openAdminBtn); 
// Admin Panel UI 
var panelAdmin = document.createElement('div'); panelAdmin.className = 'tab-panel hidden'; panelAdmin.id = 'panelAdmin'; panelAdmin.innerHTML = '<div class="mode-row" style="justify-content:space-between;width:100%;">' + '<button type="button" class="btn-home" id="backFromAdmin">← BACK</button>' + '<span class="sec-title" style="font-size:12px;color:#ff0055;">🛠️ 4DM1N PUBLIC SHOP CREATOR</span>' + '<button type="button" class="btn-easy" id="adminGrantCoins" style="padding:4px 8px;font-size:10px;">+1000 🪙</button>' + '</div>' + '<div class="mode-row">' + '<button type="button" class="opt-btn selected" id="admTabSkin">CREATE SKIN</button>' + '<button type="button" class="opt-btn" id="admTabTrail">CREATE TRAIL</button>' + '<button type="button" class="opt-btn" id="admTabAcc">CREATE ACCESSORY</button>' + '</div>' + 
// 1. SKIN BUILDER 
'<div id="admFormSkin" style="background:#141629;border:1px solid #00f3ff;border-radius:8px;padding:10px;width:100%;max-width:640px;display:flex;flex-direction:column;gap:8px;">' + '<div class="mode-row">' + '<input type="text" id="admSkinName" placeholder="Skin Name..." style="padding:5px;border-radius:5px;border:1px solid #00f3ff;background:#090910;color:#fff;width:150px;">' + '<input type="number" id="admSkinPrice" value="200" min="0" step="50" style="padding:5px;border-radius:5px;border:1px solid #ffbe0b;background:#090910;color:#fff;width:80px;" title="Price"> 🪙' + '<select id="admSkinShape" style="padding:5px;border-radius:5px;background:#090910;color:#fff;border:1px solid #555c99;">' + '<option value="std">Shape: Standard</option><option value="ninja">Ninja</option><option value="hood">Hood</option>' + '<option value="crown">Crown</option><option value="horns">Horns</option><option value="halo">Halo</option>' + '<option value="wings">Wings</option><option value="spikes">Spikes</option><option value="deity">Deity</option>' + '<option value="valkyrie">Valkyrie</option><option value="reaper">Reaper</option><option value="overlord">Overlord</option>' + '</select>' +'</div>' + '<div class="mode-row">' + '<label style="font-size:11px;">Body <input type="color" id="admSkinBody" value="#00f3ff"></label>' + '<label style="font-size:11px;">Scarf <input type="color" id="admSkinScarf" value="#ff0055"></label>' + '<label style="font-size:11px;">Armor <input type="color" id="admSkinArmor" value="#1a1a2e"></label>'+ '<label style="font-size:11px;">Visor <input type="color" id="admSkinVisor" value="#ffffff"></label>' + '</div>' + '<div class="mode-row">' + '<select id="admSkinFx" style="padding:5px;border-radius:5px;background:#090910;color:#00ff88;border:1px solid #00ff88;">' + '<option value="none">Color Mode: Static Colors</option>' + '<option value="multi_shift">Multicolored Pulse (Body ↔ Scarf ↔ Armor)</option>' + '<option value="chroma">Full Rainbow Cycle</option>' + '<option value="glitch">Glitch Spectre FX</option>' + '<option value="astral">Astral Aura FX</option>' + '<option value="inferno">Inferno Aura FX</option>' + '</select>' + '<button type="button" class="btn-play" id="admPublishSkin">＋ ADD SKIN TO SHOP</button>' + '</div>' + '</div>' + 
// 2. TRAIL BUILDER
'<div id="admFormTrail" class="hidden" style="background:#141629;border:1px solid #00ff88;border-radius:8px;padding:10px;width:100%;max-width:640px;display:flex;flex-direction:column;gap:8px;">' + '<div class="mode-row">' + '<input type="text" id="admTrailName" placeholder="Trail Name..." style="padding:5px;border-radius:5px;border:1px solid #00ff88;background:#090910;color:#fff;width:160px;">' + '<input type="number" id="admTrailPrice" value="150" min="0" step="50" style="padding:5px;border-radius:5px;border:1px solid #ffbe0b;background:#090910;color:#fff;width:80px;"> 🪙' +'</div>' + '<div class="mode-row">' + '<select id="admTrailMode" style="padding:5px;border-radius:5px;background:#090910;color:#fff;border:1px solid #00ff88;">' + '<option value="1">1-Color Trail</option>' + '<option value="2">2-Color Multicolor</option>' + '<option value="3">3-Color Multicolor</option>' + '<option value="rainbow">Animated Rainbow</option>'+ '</select>' + '<input type="color" id="admTrailC1" value="#00f3ff">' + '<input type="color" id="admTrailC2" value="#ff0055">' + '<input type="color" id="admTrailC3" value="#ffd700">' +'</div>' + '<div class="mode-row">' + '<button type="button" class="btn-easy" id="admPublishTrail">＋ ADD TRAIL TO SHOP</button>' + '</div>' + '</div>' + 
// 3. ACCESSORY BUILDER 
'<div id="admFormAcc" class="hidden" style="background:#141629;border:1px solid #f15bb5;border-radius:8px;padding:10px;width:100%;max-width:640px;display:flex;flex-direction:column;gap:8px;">' + '<div class="mode-row">' + '<input type="text" id="admAccName" placeholder="Accessory Name..." style="padding:5px;border-radius:5px;border:1px solid #f15bb5;background:#090910;color:#fff;width:160px;">' + '<input type="number" id="admAccPrice" value="200" min="0" step="50" style="padding:5px;border-radius:5px;border:1px solid #ffbe0b;background:#090910;color:#fff;width:80px;"> 🪙' +'</div>' + '<div class="mode-row">' + '<select id="admAccCat" style="padding:5px;border-radius:5px;background:#090910;color:#fff;border:1px solid #f15bb5;">' + '<option value="hat_tophat">Hat: Cyber Top Hat</option>' + '<option value="hat_cap">Hat: Neon Visor Cap</option>' + '<option value="hat_crown">Hat: Royal Crown</option>' + '<option value="hat_horns">Hat: Demon Horns</option>' + '<option value="pack_jet">Backpack: Thruster Jetpack</option>' + '<option value="pack_wings">Backpack: Energy Wings</option>' + '<option value="pack_sword">Backpack: Dual Energy Blades</option>' + '<option value="aura_ring">Aura: Pulsing Energy Ring</option>' + '<option value="aura_sparks">Aura: Orbiting Spark Field</option>' + '<option value="pet_orb">Pet: Floating Cyber Bot</option>' + '<option value="pet_ghost">Pet: Mini Phantom Spirit</option>' + '</select>' + '<select id="admAccColorMode" style="padding:5px;border-radius:5px;background:#090910;color:#00f3ff;border:1px solid #00f3ff;">' + '<option value="solid">Single Color</option>' + '<option value="multi">2-Color Shift</option>' +'<option value="rainbow">Rainbow Animated</option>' + '</select>' + '<input type="color" id="admAccC1" value="#00f3ff">' + '<input type="color" id="admAccC2" value="#ff0055">' +'</div>' + '<div class="mode-row">' + '<button type="button" class="btn-code" id="admPublishAcc">＋ ADD ACCESSORY TO SHOP</button>' + '</div>' + '</div>'; document.getElementById('homeScreen').appendChild(panelAdmin); function checkAdminStatus() {var isAdmin = (username === '4DM1N'); openAdminBtn.classList.toggle('hidden', !isAdmin); } 
// Hook into Save Name & Home Navigation
 var _prevSaveNameClick = document.getElementById('saveNameBtn').onclick; document.getElementById('saveNameBtn').onclick = function() { _prevSaveNameClick(); checkAdminStatus(); if (username === '4DM1N') { playSfx('unlock'); showToast('🛠️ 4DM1N CREATOR UNLOCKED!'); } }; var _prevOpenHomeLayer2 = openHomeLayer; openHomeLayer = function(layerId) { _prevOpenHomeLayer2(layerId); panelAdmin.classList.toggle('hidden', layerId !== 'panelAdmin'); checkAdminStatus(); }; openAdminBtn.onclick = function() { openHomeLayer('panelAdmin'); }; document.getElementById('backFromAdmin').onclick = function() { openHomeLayer('homeMain'); }; document.getElementById('adminGrantCoins').onclick = function() { if (!cleared.includes(9)) { cleared.push(9); store.set('cr_cleared', JSON.stringify(cleared)); } addCoins(1000); showToast('🛠️ +1000 COINS GRANTED'); }; 
// Switch Admin Sub-Tabs
 function setAdminSubTab(tab) { ['admTabSkin', 'admTabTrail', 'admTabAcc'].forEach(function(id) { document.getElementById(id).classList.toggle('selected', id === tab); }); document.getElementById('admFormSkin').classList.toggle('hidden', tab !== 'admTabSkin'); document.getElementById('admFormTrail').classList.toggle('hidden', tab !== 'admTabTrail'); document.getElementById('admFormAcc').classList.toggle('hidden', tab !== 'admTabAcc'); } document.getElementById('admTabSkin').onclick = function() { setAdminSubTab('admTabSkin'); }; document.getElementById('admTabTrail').onclick = function() { setAdminSubTab('admTabTrail'); }; document.getElementById('admTabAcc').onclick = function() { setAdminSubTab('admTabAcc'); }; 
// Publish Custom Skin
document.getElementById('admPublishSkin').onclick = function() {
var name = document.getElementById('admSkinName').value.trim() || 'Admin Skin';
var price = Math.max(0, parseInt(document.getElementById('admSkinPrice').value, 10) || 0);
var shape = document.getElementById('admSkinShape').value;
var body = document.getElementById('admSkinBody').value;
var scarf = document.getElementById('admSkinScarf').value;
var armor = document.getElementById('admSkinArmor').value;
var visor = document.getElementById('admSkinVisor').value;
var fx = document.getElementById('admSkinFx').value;
var newSkin = {
name: '★ ' + name, body: body, scarf: scarf, visor: visor, armor: armor,
shape: shape, fx: fx, customColors: [body, scarf, armor], price: price
};
shopSkins.push(newSkin);
skins.push({
name: newSkin.name, body: body, scarf: scarf, visor: visor, armor: armor,
shape: shape, fx: fx, customColors: newSkin.customColors, req: 'Shop: ' + price + '🪙'
});
customShopData.skins.push(newSkin);
store.set('cr_admin_items', JSON.stringify(customShopData));
playSfx('unlock');
showToast('✓ ADDED SKIN: ' + newSkin.name);
};
// Publish Custom Trail
document.getElementById('admPublishTrail').onclick = function() {
var name = document.getElementById('admTrailName').value.trim() || 'Admin Trail';
var price = Math.max(0, parseInt(document.getElementById('admTrailPrice').value, 10) || 0);
var tMode = document.getElementById('admTrailMode').value;
var c1 = document.getElementById('admTrailC1').value;
var c2 = document.getElementById('admTrailC2').value;
var c3 = document.getElementById('admTrailC3').value;
var cols = [c1];
if (tMode === '2') cols = [c1, c2];
else if (tMode === '3') cols = [c1, c2, c3];
else if (tMode === 'rainbow') cols = ['rainbow'];
var newTrail = { id: 'custom_tr_' + Date.now(), name: '★ ' + name, price: price, cols: cols };
shopTrails.push(newTrail);
customShopData.trails.push(newTrail);
store.set('cr_admin_items', JSON.stringify(customShopData));
playSfx('unlock');
showToast('✓ ADDED TRAIL: ' + newTrail.name);
};
// Publish Custom Accessory
document.getElementById('admPublishAcc').onclick = function() {
var name = document.getElementById('admAccName').value.trim() || 'Admin Accessory';
var price = Math.max(0, parseInt(document.getElementById('admAccPrice').value, 10) || 0);
var cat = document.getElementById('admAccCat').value;
var cMode = document.getElementById('admAccColorMode').value;
var c1 = document.getElementById('admAccC1').value;
var c2 = document.getElementById('admAccC2').value;
var newAcc = {
id: 'custom_acc_' + Date.now(),
theme: 'Admin',
name: '★ ' + name,
price: price,
customType: cat,
colorMode: cMode,
c1: c1,
c2: c2
};
shopAccs.push(newAcc);
customShopData.accs.push(newAcc);
store.set('cr_admin_items', JSON.stringify(customShopData));
playSfx('unlock');
showToast('✓ ADDED ACCESSORY: ' + newAcc.name);
};
// Render Custom Multicolor Skins & Custom Accessories (Hats, Backpacks, Auras, Pets)
var _prevDrawRunner2 = drawRunner;
drawRunner = function(c, sk, rx, ry, rdir, rwalk, isGround, label, accOverride) {
var drawSk = sk;
if (sk.fx === 'multi_shift' && sk.customColors) {
var idx1 = Math.floor(frame / 15) % sk.customColors.length;
var idx2 = (idx1 + 1) % sk.customColors.length;
var idx3 = (idx1 + 2) % sk.customColors.length;
drawSk = {
name: sk.name, body: sk.customColors[idx1], scarf: sk.customColors[idx2],
visor: sk.visor, armor: sk.customColors[idx3], shape: sk.shape
};
}
_prevDrawRunner2(c, drawSk, rx, ry, rdir, rwalk, isGround, label, accOverride);
var activeAccId = accOverride !== undefined ? accOverride : eqAcc;
var accObj = shopAccs.find(function(a) { return a.id === activeAccId; });
if (!accObj || !accObj.customType) return;
var cx = rx + 14, cy = ry;
var colA = accObj.c1, colB = accObj.c2;
if (accObj.colorMode === 'rainbow') {
colA = 'hsl(' + ((frame * 8) % 360) + ',100%,55%)';
colB = 'hsl(' + ((frame * 8 + 140) % 360) + ',100%,60%)';
} else if (accObj.colorMode === 'multi' && Math.floor(frame / 16) % 2 === 1) {
colA = accObj.c2; colB = accObj.c1;
}
var t = accObj.customType;
// HATS
if (t === 'hat_tophat') {
c.fillStyle = colA; c.fillRect(cx - 11, cy - 1, 22, 3); c.fillRect(cx - 7, cy - 13, 14, 12);
c.fillStyle = colB; c.fillRect(cx - 7, cy - 4, 14, 2);
} else if (t === 'hat_cap') {
c.fillStyle = colA; c.beginPath(); c.arc(cx, cy + 2, 9, 3.14, 0); c.fill();
c.fillStyle = colB; c.fillRect(rdir === 1 ? cx : cx - 14, cy, 14, 3);
} else if (t === 'hat_crown') {
c.fillStyle = colA;
c.beginPath(); c.moveTo(cx - 8, cy + 1); c.lineTo(cx - 8, cy - 8); c.lineTo(cx - 4, cy - 3);
c.lineTo(cx, cy - 10); c.lineTo(cx + 4, cy - 3); c.lineTo(cx + 8, cy - 8); c.lineTo(cx + 8, cy + 1); c.fill();
c.fillStyle = colB; c.fillRect(cx - 2, cy - 5, 4, 4);
} else if (t === 'hat_horns') {
c.fillStyle = colA;
c.beginPath(); c.moveTo(cx - 5, cy + 2); c.lineTo(cx - 12, cy - 10); c.lineTo(cx - 1, cy + 1); c.fill();
c.beginPath(); c.moveTo(cx + 5, cy + 2); c.lineTo(cx + 12, cy - 10); c.lineTo(cx + 1, cy + 1); c.fill();
}
// BACKPACKS
else if (t === 'pack_jet') {
c.fillStyle = colA; c.fillRect(cx - rdir * 14, cy + 13, 8, 16);
c.fillStyle = colB; c.fillRect(cx - rdir * 13, cy + 29, 6, 6 + Math.sin(frame * 0.6) * 3);
} else if (t === 'pack_wings') {
var flap = Math.sin(frame * 0.2) * 7;
c.fillStyle = colA;
c.beginPath(); c.moveTo(cx - 5, cy + 16); c.lineTo(cx - 30, cy + 2 + flap); c.lineTo(cx - 18, cy + 28); c.fill();
c.beginPath(); c.moveTo(cx + 5, cy + 16); c.lineTo(cx + 30, cy + 2 + flap); c.lineTo(cx + 18, cy + 28); c.fill();
} else if (t === 'pack_sword') {
c.strokeStyle = colA; c.lineWidth = 3.5;
c.beginPath(); c.moveTo(cx - rdir * 4, cy + 28); c.lineTo(cx - rdir * 22, cy - 2); c.stroke();
c.strokeStyle = colB; c.lineWidth = 2.5;
c.beginPath(); c.moveTo(cx - rdir * 8, cy + 28); c.lineTo(cx - rdir * 26, cy + 4); c.stroke();
}
// AURAS
else if (t === 'aura_ring') {
c.strokeStyle = colA; c.lineWidth = 2.5;
c.beginPath(); c.arc(cx, cy + 22, 20 + Math.sin(frame * 0.15) * 4, 0, 6.28); c.stroke();
} else if (t === 'aura_sparks') {
for (var i = 0; i < 4; i++) {
var ang = frame * 0.1 + i * 1.57;
c.fillStyle = i % 2 === 0 ? colA : colB;
c.fillRect(cx + Math.cos(ang) * 20 - 2, cy + 22 + Math.sin(ang) * 20 - 2, 4, 4);
}
}
// PETS
else if (t === 'pet_orb') {
var py = cy - 6 + Math.sin(frame * 0.15) * 4;
var px = cx - rdir * 23;
c.fillStyle = colA; c.beginPath(); c.arc(px, py, 5.5, 0, 6.28); c.fill();
c.fillStyle = colB; c.fillRect(px - 3, py - 1.5, 6, 3);
} else if (t === 'pet_ghost') {
var gy = cy - 8 + Math.cos(frame * 0.12) * 5;
var gx = cx - rdir * 24;
c.fillStyle = colA;
c.beginPath(); c.arc(gx, gy, 6, 3.14, 0); c.lineTo(gx + 6, gy + 8); c.lineTo(gx, gy + 5); c.lineTo(gx - 6, gy + 8); c.fill();
c.fillStyle = colB; c.fillRect(gx - 3, gy - 2, 2, 2); c.fillRect(gx + 1, gy - 2, 2, 2);
}
};
// === ADD-ON: REMOVE CUSTOM ITEMS ===
(function() {
  // 1. Add the "Remove Items" tab button to the existing Admin tab row
  var tabRow = panelAdmin.querySelectorAll('.mode-row')[1];
  var manageTabBtn = document.createElement('button');
  manageTabBtn.type = 'button';
  manageTabBtn.className = 'opt-btn';
  manageTabBtn.id = 'admTabManage';
  manageTabBtn.style.cssText = 'border-color:#ff0055;color:#ff85a1;';
  manageTabBtn.textContent = '🗑️ REMOVE ITEMS';
  tabRow.appendChild(manageTabBtn);
  // 2. Add the Remove Items container to the Admin Panel
  var manageBox = document.createElement('div');
  manageBox.id = 'admFormManage';
  manageBox.className = 'hidden';
  manageBox.style.cssText = 'background:#141629;border:1px solid #ff0055;border-radius:8px;padding:10px;width:100%;max-width:640px;height:210px;overflow-y:auto;text-align:left;';
  manageBox.innerHTML =
    '<div class="sec-title" style="color:#ff0055;margin-bottom:6px;">Published Custom Shop Items (Click to Delete)</div>' +
    '<div id="admManageList" style="display:flex;flex-direction:column;gap:5px;"></div>';
  panelAdmin.appendChild(manageBox);
  // 3. Hook into tab switching so all 4 tabs toggle properly
  var _origSetTab = setAdminSubTab;
  setAdminSubTab = function(tab) {
    _origSetTab(tab);
    manageTabBtn.classList.toggle('selected', tab === 'admTabManage');
    manageBox.classList.toggle('hidden', tab !== 'admTabManage');
    if (tab === 'admTabManage') renderAdminManageList();
  };
  manageTabBtn.onclick = function() { setAdminSubTab('admTabManage'); };
  // 4. Render the list of custom items
  function renderAdminManageList() {
    var list = document.getElementById('admManageList');
    list.innerHTML = '';
    var total = customShopData.skins.length + customShopData.trails.length + customShopData.accs.length;
    if (total === 0) {
      list.innerHTML = '<div style="color:#8c92b8;font-size:12px;padding:10px;text-align:center;">No custom shop items created yet.</div>';
      return;
    }
    customShopData.skins.forEach(function(sk, idx) {
      addManageRow(list, '[SKIN] ' + sk.name + ' (' + sk.price + '🪙)', '#00f3ff', function() { removeCustomSkin(idx); });
    });
    customShopData.trails.forEach(function(tr, idx) {
      addManageRow(list, '[TRAIL] ' + tr.name + ' (' + tr.price + '🪙)', '#00ff88', function() { removeCustomTrail(idx); });
    });
    customShopData.accs.forEach(function(ac, idx) {
      addManageRow(list, '[ACCESSORY] ' + ac.name + ' (' + ac.price + '🪙)', '#f15bb5', function() { removeCustomAcc(idx); });
    });
  }
  function addManageRow(parent, label, borderCol, onDel) {
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#191b33;padding:5px 8px;border-radius:5px;border:1px solid ' + borderCol + ';';
    row.innerHTML = '<span style="font-size:11px;color:#fff;">' + label + '</span>';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-imp';
    btn.style.cssText = 'padding:3px 8px;font-size:10px;';
    btn.textContent = '🗑️ REMOVE';
    btn.onclick = onDel;
    row.appendChild(btn);
    parent.appendChild(row);
  }
  // 5. Deletion & re-indexing functions
  function removeCustomSkin(customIdx) {
    var target = customShopData.skins[customIdx];
    if (!target) return;
    var sIdx = shopSkins.indexOf(target);
    if (sIdx !== -1) shopSkins.splice(sIdx, 1);
    var mainIdx = skins.findIndex(function(s) { return s.name === target.name && s.req === ('Shop: ' + target.price + '🪙'); });
    if (mainIdx !== -1) {
      skins.splice(mainIdx, 1);
      unlocked = unlocked.filter(function(u) { return u !== mainIdx; }).map(function(u) { return u > mainIdx ? u - 1 : u; });
      store.set('cr_skins', JSON.stringify(unlocked));
      if (eqSkin === mainIdx) eqSkin = 0;
      else if (eqSkin > mainIdx) eqSkin--;
      store.set('cr_eq', eqSkin);
    }
    customShopData.skins.splice(customIdx, 1);
    store.set('cr_admin_items', JSON.stringify(customShopData));
    playSfx('die');
    showToast('🗑️ REMOVED: ' + target.name);
    renderMenus();
    renderAdminManageList();
  }
  function removeCustomTrail(customIdx) {
    var target = customShopData.trails[customIdx];
    if (!target) return;
    var idx = shopTrails.findIndex(function(t) { return t.id === target.id; });
    if (idx !== -1) shopTrails.splice(idx, 1);
    ownedTrails = ownedTrails.filter(function(id) { return id !== target.id; });
    store.set('cr_trails', JSON.stringify(ownedTrails));
    if (eqTrail === target.id) { eqTrail = 'none'; store.set('cr_eq_trail', 'none'); }
    customShopData.trails.splice(customIdx, 1);
    store.set('cr_admin_items', JSON.stringify(customShopData));
    playSfx('die');
    showToast('🗑️ REMOVED: ' + target.name);
    renderAdminManageList();
  }
  function removeCustomAcc(customIdx) {
    var target = customShopData.accs[customIdx];
    if (!target) return;
    var idx = shopAccs.findIndex(function(a) { return a.id === target.id; });
    if (idx !== -1) shopAccs.splice(idx, 1);
    ownedAccs = ownedAccs.filter(function(id) { return id !== target.id; });
    store.set('cr_accs', JSON.stringify(ownedAccs));
    if (eqAcc === target.id) { eqAcc = 'none'; store.set('cr_eq_acc', 'none'); }
    customShopData.accs.splice(customIdx, 1);
    store.set('cr_admin_items', JSON.stringify(customShopData));
    playSfx('die');
    showToast('🗑️ REMOVED: ' + target.name);
    renderAdminManageList();
  }
})();
checkAdminStatus();
// === CROSS-DEVICE PROFILE SYNC & PASSWORD LOGIN ===
(function() {
  // 1. Add "CLOUD SAVE / LOGIN" button to the Home Screen main stack
  var openSyncBtn = document.createElement('button');
  openSyncBtn.type = 'button';
  openSyncBtn.className = 'btn-play mc-btn';
  openSyncBtn.style.cssText = 'background:#3a86ff;color:#fff;';
  openSyncBtn.textContent = '☁️ PROFILE SYNC / LOGIN';
  document.getElementById('homeMain').appendChild(openSyncBtn);
  // 2. Create the Profile Sync / Login Panel
  var panelSync = document.createElement('div');
  panelSync.className = 'tab-panel hidden';
  panelSync.id = 'panelSync';
  panelSync.innerHTML =
    '<div class="mode-row" style="justify-content:space-between;width:100%;">' +
      '<button type="button" class="btn-home" id="backFromSync">← BACK</button>' +
      '<span class="sec-title" style="font-size:12px;color:#3a86ff;">☁️ Cross-Device Profile & Password Login</span>' +
      '<span style="width:60px;"></span>' +
    '</div>' +
    '<div style="display:flex;gap:10px;width:100%;max-width:740px;align-items:stretch;text-align:left;">' +
      // LEFT: EXPORT / SET PASSWORD
      '<div style="flex:1;background:#141629;border:1px solid #00ff88;border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:7px;">' +
        '<div class="sec-title" style="color:#00ff88;">1. Lock & Export Current Profile</div>' +
        '<div style="font-size:10px;color:#b8b8d9;">Set a password for <b id="syncCurUser"></b> to generate a portable save code for any device.</div>' +
        '<input type="password" id="syncExportPass" placeholder="Create / Enter Password..." style="padding:6px;border-radius:5px;border:1px solid #00ff88;background:#090910;color:#fff;font-size:12px;">' +
        '<button type="button" class="btn-easy" id="btnGenSyncCode">🔐 GENERATE & COPY SAVE CODE</button>' +
        '<textarea id="syncExportOut" readonly placeholder="Your encrypted Save Code will appear here..." style="width:100%;height:75px;background:#090910;color:#00ff88;border:1px solid #2d3159;border-radius:5px;padding:5px;font-family:monospace;font-size:10px;resize:none;"></textarea>' +
      '</div>' +
      // RIGHT: LOGIN / LOAD ON ANY DEVICE
      '<div style="flex:1;background:#141629;border:1px solid #00f3ff;border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:7px;">' +
        '<div class="sec-title" style="color:#00f3ff;">2. Login on Any Device</div>' +
        '<div style="font-size:10px;color:#b8b8d9;">Enter your Username, Password, and Save Code to restore all scores, levels, and skins.</div>' +
        '<div class="mode-row" style="width:100%;">' +
          '<input type="text" id="syncLoginUser" placeholder="Username..." style="flex:1;padding:6px;border-radius:5px;border:1px solid #00f3ff;background:#090910;color:#fff;font-size:12px;">' +
          '<input type="password" id="syncLoginPass" placeholder="Password..." style="flex:1;padding:6px;border-radius:5px;border:1px solid #00f3ff;background:#090910;color:#fff;font-size:12px;">' +
        '</div>' +
        '<textarea id="syncLoginCode" placeholder="Paste your Save Code here..." style="width:100%;height:75px;background:#090910;color:#fff;border:1px solid #2d3159;border-radius:5px;padding:5px;font-family:monospace;font-size:10px;resize:none;"></textarea>' +
        '<button type="button" class="btn-play" id="btnLoadSyncCode">🔓 LOGIN & RESTORE PROFILE</button>' +
      '</div>' +
    '</div>';
  document.getElementById('homeScreen').appendChild(panelSync);
  // Hook into layer navigation
  var _prevLayerSync = openHomeLayer;
  openHomeLayer = function(layerId) {
    _prevLayerSync(layerId);
    panelSync.classList.toggle('hidden', layerId !== 'panelSync');
    if (layerId === 'panelSync') {
      document.getElementById('syncCurUser').textContent = username;
      document.getElementById('syncExportPass').value = store.get('cr_pass', '');
    }
  };
  openSyncBtn.onclick = function() { openHomeLayer('panelSync'); };
  document.getElementById('backFromSync').onclick = function() { openHomeLayer('homeMain'); };
  // Password-based XOR + Base64 Cipher (Unicode safe)
  function cipherText(str, key) {
    var out = '';
    for (var i = 0; i < str.length; i++) {
      out += String.fromCharCode(str.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return out;
  }
  function encodeSave(obj, user, pass) {
    var secret = user + '::' + pass + '::CYBER_RUNNER_V1';
    var json = JSON.stringify(obj);
    var utf8 = unescape(encodeURIComponent(json));
    return 'CR1-' + btoa(cipherText(utf8, secret));
  }
  function decodeSave(code, user, pass) {
    if (!code.startsWith('CR1-')) throw new Error('Invalid code format');
    var secret = user + '::' + pass + '::CYBER_RUNNER_V1';
    var raw = atob(code.slice(4).trim());
    var utf8 = cipherText(raw, secret);
    var json = decodeURIComponent(escape(utf8));
    var data = JSON.parse(json);
    if (!data || data.u !== user) throw new Error('Wrong username or password');
    return data;
  }
  // Gather all player progress
  function gatherProfileData() {
    return {
      u: username,
      skins: unlocked,
      cleared: cleared,
      times: lvlTimes,
      eq: eqSkin,
      bestTime: bestTime,
      meters: bestMeters,
      coins: typeof coins !== 'undefined' ? coins : 0,
      trails: typeof ownedTrails !== 'undefined' ? ownedTrails : ['none'],
      eqTrail: typeof eqTrail !== 'undefined' ? eqTrail : 'none',
      accs: typeof ownedAccs !== 'undefined' ? ownedAccs : ['none'],
      eqAcc: typeof eqAcc !== 'undefined' ? eqAcc : 'none',
      popup: seenShopPopup ? '1' : '0',
      adminItems: typeof customShopData !== 'undefined' ? customShopData : { skins: [], trails: [], accs: [] }
    };
  }
 function applyProfileData(data, pass) {
  // 1. Write verified data arrays to LocalStorage strings
  store.set('cr_user', data.u || 'player');
  store.set('cr_pass', pass);
  store.set('cr_skins', JSON.stringify(data.skins || [0]));
  store.set('cr_cleared', JSON.stringify(data.cleared || []));
  store.set('cr_lvl_times', JSON.stringify(data.times || {}));
  store.set('cr_eq', String(data.eq || 0));
  store.set('cr_best_time', String(data.bestTime || 0));
  store.set('cr_meters', JSON.stringify(data.meters || { EASY: 0, HARD: 0, IMPOSSIBLE: 0 }));
  store.set('cr_coins', String(data.coins || 0));
  store.set('cr_trails', JSON.stringify(data.trails || ['none']));
  store.set('cr_eq_trail', data.eqTrail || 'none');
  store.set('cr_accs', JSON.stringify(data.accs || ['none']));
  store.set('cr_eq_acc', data.eqAcc || 'none');
  store.set('cr_shop_popup', data.popup || '0');
  // 2. FORCE CURRENT RUNTIME TO OVERWRITE VARIABLES BEFORE REFRESHING
  if (typeof username !== 'undefined') username = data.u || 'player';
  if (typeof unlocked !== 'undefined') unlocked = data.skins || [0];
  if (typeof cleared !== 'undefined') cleared = data.cleared || [];
  if (typeof lvlTimes !== 'undefined') lvlTimes = data.times || {};
  if (typeof eqSkin !== 'undefined') eqSkin = data.eq || 0;
  if (typeof bestTime !== 'undefined') bestTime = data.bestTime || 0;
  if (typeof bestMeters !== 'undefined') bestMeters = data.meters || { EASY: 0, HARD: 0, IMPOSSIBLE: 0 };
  if (typeof coins !== 'undefined') coins = data.coins || 0;
  if (typeof ownedTrails !== 'undefined') ownedTrails = data.trails || ['none'];
  if (typeof eqTrail !== 'undefined') eqTrail = data.eqTrail || 'none';
  if (typeof ownedAccs !== 'undefined') ownedAccs = data.accs || ['none'];
  if (typeof eqAcc !== 'undefined') eqAcc = data.eqAcc || 'none';
}
  // Generate & Copy Save Code
  document.getElementById('btnGenSyncCode').onclick = function() {
    var pass = document.getElementById('syncExportPass').value.trim();
    if (!pass) { showToast('⚠️ ENTER A PASSWORD FIRST!'); return; }
    store.set('cr_pass', pass);
    var code = encodeSave(gatherProfileData(), username, pass);
    var outBox = document.getElementById('syncExportOut');
    outBox.value = code;
    outBox.select();
    try { navigator.clipboard.writeText(code); } catch (e) {}
    playSfx('win');
    showToast('✓ SAVE CODE GENERATED & COPIED!');
  };
  // Login & Restore Profile
  document.getElementById('btnLoadSyncCode').onclick = function() {
    var u = document.getElementById('syncLoginUser').value.trim();
    var p = document.getElementById('syncLoginPass').value.trim();
    var code = document.getElementById('syncLoginCode').value.trim();
    if (!u || !p || !code) { showToast('⚠️ FILL ALL 3 FIELDS!'); return; }
    try {
      var data = decodeSave(code, u, p);
      applyProfileData(data, p);
      playSfx('unlock');
      showToast('✓ LOGGED IN AS ' + u + '! RELOADING...');
      setTimeout(function() { location.reload(); }, 900);
    } catch (err) {
      playSfx('die');
      showToast('❌ INVALID USERNAME, PASSWORD, OR CODE!');
    }
  };
})();
// === ADD-ON 1: VISUAL-ONLY PARTY SKIN & ACCESSORY SYNC ===
(function() {
  // 1. Attach active skin & accessory appearance to outgoing POS messages
  var _origBroadcast = broadcastParty;
  broadcastParty = function(msg) {
    if (msg && msg.type === 'POS') {
      msg.skinData = skins[eqSkin] || skins;
      msg.accData = shopAccs.find(function(a) { return a.id === eqAcc; }) || null;
    }
    _origBroadcast(msg);
  };
  // 2. Patch draw() so rivals carry their transmitted skinData and accData
  var _origDrawForParty = draw;
  draw = function() {
    if (mode === 'RACE' && Array.isArray(rivals)) {
      for (var i = 0; i < rivals.length; i++) {
        var r = rivals[i];
        var peerInfo = r.id ? partyPeers[r.id] : null;
        if (peerInfo) {
          if (peerInfo.skinData) r._customSk = peerInfo.skinData;
          if (peerInfo.accData) r._customAcc = peerInfo.accData;
        }
      }
    }
    _origDrawForParty();
  };
  // 3. Intercept drawRunner when drawing a rival so friends see your custom skin & accessory
  var _origDrawRunnerParty = drawRunner;
  drawRunner = function(c, sk, rx, ry, rdir, rwalk, isGround, label, accOverride) {
    var tempAccAdded = false;
    var tempAccId = null;
    if (mode === 'RACE' && label && label !== username) {
      var match = rivals.find(function(rv) { return rv.name === label; });
      if (match) {
        if (match._customSk) sk = match._customSk;
        if (match._customAcc) {
          accOverride = match._customAcc.id;
          // Temporarily register custom accessory for rendering if not in friend's shopAccs
          if (!shopAccs.some(function(a) { return a.id === match._customAcc.id; })) {
            shopAccs.push(match._customAcc);
            tempAccAdded = true;
            tempAccId = match._customAcc.id;
          }
        }
      }
    }
    _origDrawRunnerParty(c, sk, rx, ry, rdir, rwalk, isGround, label, accOverride);
    // Clean up temporary accessory so it never appears in friend's shop
    if (tempAccAdded && tempAccId) {
      var idx = shopAccs.findIndex(function(a) { return a.id === tempAccId; });
      if (idx !== -1) shopAccs.splice(idx, 1);
    }
  };
})();
// === ADD-ON 2: SMOOTH AMBIENT CYBERPUNK MUSIC + VOLUME SLIDER ===
(function() {
  var bgmOn = false;
  var bgmTimer = null;
  var step = 0;
  var bgmVol = 0.25; // Default 25% gentle volume
  // Remove old BGM button if re-pasting
  var oldBtn = document.getElementById('bgmBtn');
  if (oldBtn) oldBtn.remove();
  // Add BGM toggle button + compact Volume Slider next to SFX button
  var sfxBtn = document.getElementById('sfxBtn');
  var wrap = document.createElement('span');
  wrap.style.cssText = 'display:inline-flex;align-items:center;gap:4px;';
  var bgmBtn = document.createElement('button');
  bgmBtn.type = 'button';
  bgmBtn.className = 'btn-sfx';
  bgmBtn.id = 'bgmBtn';
  bgmBtn.style.cssText = 'color:#ff0055;border-color:#ff0055;';
  bgmBtn.textContent = '🎵 BGM: OFF';
  var volSlider = document.createElement('input');
  volSlider.type = 'range';
  volSlider.min = '0';
  volSlider.max = '100';
  volSlider.value = '25';
  volSlider.title = 'Music Volume';
  volSlider.style.cssText = 'width:52px;accent-color:#00ff88;cursor:pointer;';
  volSlider.oninput = function() {
    bgmVol = Number(volSlider.value) / 100;
  };
  wrap.appendChild(bgmBtn);
  wrap.appendChild(volSlider);
  sfxBtn.parentNode.insertBefore(wrap, sfxBtn.nextSibling);
  // Warm D-minor 9th / Fmaj7 / Cmaj7 / Bbmaj7 chord progression & pentatonic lead
  var chords = [
    [146.83, 174.61, 220.00, 261.63], // Dm7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [130.81, 164.81, 196.00, 246.94], // Cmaj7
    [116.54, 146.83, 174.61, 220.00]  // Bbmaj7
  ];
  var melody = [
    440.00, 0, 523.25, 587.33, 0, 523.25, 440.00, 392.00,
    349.23, 0, 392.00, 440.00, 0, 329.63, 293.66, 0
  ];
  function playMusicStep() {
    if (!bgmOn || bgmVol <= 0.01) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    var now = audioCtx.currentTime;
    var chordIdx = Math.floor(step / 8) % chords.length;
    // 1. Soft Ambient Pad Chord (plays smoothly every 8 steps)
    if (step % 8 === 0) {
      chords[chordIdx].forEach(function(freq) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.045 * bgmVol, now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 1.9);
      });
    }
    // 2. Warm Sub-Bass Pulse (every 4 steps)
    if (step % 4 === 0) {
      var bOsc = audioCtx.createOscillator();
      var bGain = audioCtx.createGain();
      bOsc.type = 'sine';
      bOsc.frequency.setValueAtTime(chords[chordIdx][0] * 0.5, now);
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.linearRampToValueAtTime(0.14 * bgmVol, now + 0.05);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
      bOsc.connect(bGain);
      bGain.connect(audioCtx.destination);
      bOsc.start(now);
      bOsc.stop(now + 0.9);
    }
    // 3. Gentle Bell/Pluck Melody
    var mFreq = melody[step % melody.length];
    if (mFreq > 0) {
      var mOsc = audioCtx.createOscillator();
      var mGain = audioCtx.createGain();
      mOsc.type = 'triangle';
      // Slightly brighter octave during active play, softer on menus
      mOsc.frequency.setValueAtTime(state === 'PLAY' ? mFreq : mFreq * 0.5, now);
      mGain.gain.setValueAtTime(0.0001, now);
      mGain.gain.linearRampToValueAtTime(0.06 * bgmVol, now + 0.03);
      mGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      mOsc.connect(mGain);
      mGain.connect(audioCtx.destination);
      mOsc.start(now);
      mOsc.stop(now + 0.45);
    }
    step++;
  }
  bgmBtn.onclick = function() {
    bgmOn = !bgmOn;
    bgmBtn.textContent = bgmOn ? '🎵 BGM: ON' : '🎵 BGM: OFF';
    bgmBtn.style.color = bgmOn ? '#00ff88' : '#ff0055';
    bgmBtn.style.borderColor = bgmOn ? '#00ff88' : '#ff0055';
    if (bgmOn) {
      step = 0;
      playMusicStep();
      bgmTimer = setInterval(playMusicStep, 230); // Relaxed ~130 BPM groove
    } else {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  };
})();
// === PRESTIGE EXPANSION (CLEAN PART 1 OF 2) ===
var prestigeCleared = JSON.parse(store.get('cr_prestige_cleared', '[]'));
var seenPrestigeIntro = store.get('cr_prestige_intro', '0') === '1';
var isPrestigeMode = false;
var showingPrestige = false;
var activeLasers = [], activePads = [], activePortals = [];
var activeSwitches = [], activeDoors = [], activeGravZones = [];
var activePhasePlats = [], activeTurrets = [], turretBullets = [];
var spPanel = document.getElementById('panelSingle');
var spHeaderRow = spPanel.querySelector('.mode-row');
var prestigeToggleBtn = document.createElement('button');
prestigeToggleBtn.type = 'button';
prestigeToggleBtn.className = 'btn-imp';
prestigeToggleBtn.id = 'togglePrestigeViewBtn';
prestigeToggleBtn.style.cssText = 'padding:5px 10px;font-size:11px;border:1px solid #ffd700;color:#ffd700;background:#241236;';
prestigeToggleBtn.textContent = '👑 PRESTIGE (LOCKED)';
spHeaderRow.appendChild(prestigeToggleBtn);
var prestigeSection = document.createElement('div');
prestigeSection.id = 'prestigeSection';
prestigeSection.className = 'hidden';
prestigeSection.style.cssText = 'width:100%;display:flex;flex-direction:column;gap:5px;';
prestigeSection.innerHTML =
  '<div class="sec-title" style="color:#ffd700;">👑 Prestige Levels (1–30) • Single Jump Only • Beat P1 to Unlock Free-Select</div>' +
  '<div class="lvl-grid" id="prestigeGrid" style="grid-template-columns:repeat(6,1fr);max-height:210px;overflow-y:auto;padding-right:2px;"></div>';
spPanel.appendChild(prestigeSection);
var prestigePopup = document.createElement('div');
prestigePopup.className = 'screen hidden';
prestigePopup.style.zIndex = '26';
prestigePopup.innerHTML =
  '<h1 style="color:#ffd700;text-shadow:0 0 18px #ffd700;font-size:26px;">👑 ENTERING PRESTIGE TRIALS</h1>' +
  '<p style="font-size:14px;margin:12px 0;max-width:500px;line-height:1.55;color:#e0e0ff;">' +
    'Welcome to the <b>30 Prestige Trials</b>. All drones are removed—these stages test your <b>puzzle solving, timing, and precision</b>.<br><br>' +
    '⚠️ <b>RULE CHANGE:</b> Your <b>Double-Jump is DISABLED</b> (1 jump only). Use jump pads, switches, portals, phase platforms, and gravity zones!<br>' +
    '🔒 Beat <b>Prestige 1</b> to unlock free selection across all 30 Prestige levels.' +
  '</p>' +
  '<button type="button" class="btn-hard" id="startPrestige1Btn" style="padding:10px 22px;font-size:14px;">▶ BEGIN PRESTIGE 1</button>';
document.querySelector('.game-box').appendChild(prestigePopup);
document.getElementById('startPrestige1Btn').onclick = function() {
  prestigePopup.classList.add('hidden');
  seenPrestigeIntro = true;
  store.set('cr_prestige_intro', '1');
  startCampaign(20, true, false);
};
var pTitles = [
  "P1: Single Leap", "P2: Pulse Sync", "P3: Laser Timing", "P4: Gatekeeper", "P5: Phase Shift",
  "P6: Rift Warp", "P7: Low-G Vault", "P8: Sentry Dodge", "P9: Dual Circuit", "P10: Chrono Grid",
  "P11: Mirror Rift", "P12: Laser Cage", "P13: Switch Maze", "P14: Phase Ladder", "P15: Zero-G Rift",
  "P16: Crossfire", "P17: Bounce Matrix", "P18: Rift Loop", "P19: Triple Lock", "P20: Blink Chasm",
  "P21: Gravity Flip", "P22: Turret Gauntlet", "P23: Laser Weave", "P24: Portal Relay", "P25: Ghost Steps",
  "P26: Overload Gate", "P27: Skyward Flux", "P28: Paradox Rift", "P29: Omega Trial", "P30: Ascendant"
];
for (var pIdxGen = 0; pIdxGen < 30; pIdxGen++) {
  var pPlats = [{ x: 0, y: 340, w: 220, h: 100 }];
  var pSpikes = [];
  var pData = { lasers: [], pads: [], portals: [], switches: [], doors: [], gravs: [], phases: [], turrets: [] };
  var curX = 220, curY = 340;
  var segments = 5 + Math.floor(pIdxGen / 5);
  for (var seg = 0; seg < segments; seg++) {
    var available = ['pad', 'laser'];
    if (pIdxGen >= 2) available.push('switch');
    if (pIdxGen >= 4) available.push('phase');
    if (pIdxGen >= 6) available.push('portal');
    if (pIdxGen >= 9) available.push('grav');
    if (pIdxGen >= 12) available.push('turret');
    var obType = available[(pIdxGen + seg) % available.length];
    if (obType === 'pad') {
      var padPlatX = curX + 90;
      pPlats.push({ x: padPlatX, y: curY, w: 120, h: 440 - curY });
      pData.pads.push({ x: padPlatX + 45, y: curY - 12, w: 30, h: 12, power: -16.5 });
      var nextY = Math.max(120, curY - 115), nextX = padPlatX + 210;
      pPlats.push({ x: nextX, y: nextY, w: 150, h: 440 - nextY });
      curX = nextX + 150; curY = nextY;
    } else if (obType === 'laser') {
      var lPlatX = curX + 85, lPlatW = 240;
      pPlats.push({ x: lPlatX, y: curY, w: lPlatW, h: 440 - curY });
      pData.lasers.push({ x: lPlatX + 115, y: curY - 110, w: 10, h: 110, period: Math.max(75, 130 - pIdxGen * 1.5), offset: seg * 25 });
      if (pIdxGen >= 5) pSpikes.push({ x: lPlatX + 40, y: curY - 20, w: 40, h: 20 });
      curX = lPlatX + lPlatW;
    } else if (obType === 'switch') {
      var sPlatX = curX + 85, sPlatW = 280, doorId = 'd_' + pIdxGen + '_' + seg;
      pPlats.push({ x: sPlatX, y: curY, w: sPlatW, h: 440 - curY });
      pPlats.push({ x: sPlatX + 25, y: curY - 68, w: 80, h: 16 });
      pData.switches.push({ x: sPlatX + 55, y: curY - 80, w: 20, h: 12, doorId: doorId, pressed: false });
      pData.doors.push({ id: doorId, x: sPlatX + 210, y: curY - 120, w: 16, h: 120, open: false });
      curX = sPlatX + sPlatW;
    } else if (obType === 'phase') {
      var p1X = curX + 90, p2X = p1X + 145, p3X = p2X + 145;
      pData.phases.push({ x: p1X, y: curY - 15, w: 75, h: 18, phase: 0, period: 130 });
      pData.phases.push({ x: p2X, y: curY - 30, w: 75, h: 18, phase: 65, period: 130 });
      pPlats.push({ x: p3X, y: curY - 15, w: 130, h: 440 - (curY - 15) });
      curX = p3X + 130; curY = curY - 15;
    } else if (obType === 'portal') {
      var entryX = curX + 85, exitX = entryX + 340, exitY = Math.max(150, Math.min(320, curY - 30));
      pPlats.push({ x: entryX, y: curY, w: 130, h: 440 - curY });
      pPlats.push({ x: exitX, y: exitY, w: 160, h: 440 - exitY });
      pData.portals.push({ ax: entryX + 80, ay: curY - 55, bx: exitX + 30, by: exitY - 55, w: 28, h: 55 });
      curX = exitX + 160; curY = exitY;
    } else if (obType === 'grav') {
      var gX = curX + 80;
      pPlats.push({ x: gX, y: curY, w: 80, h: 440 - curY });
      pPlats.push({ x: gX + 210, y: curY - 50, w: 110, h: 440 - (curY - 50) });
      pData.gravs.push({ x: gX + 60, y: 60, w: 190, h: 320, mult: 0.42 });
      curX = gX + 320; curY = curY - 50;
    } else if (obType === 'turret') {
      var tX = curX + 85, tW = 300;
      pPlats.push({ x: tX, y: curY, w: tW, h: 440 - curY });
      pPlats.push({ x: tX + 120, y: curY - 62, w: 75, h: 16 });
      pData.turrets.push({ x: tX + tW - 24, y: curY - 26, w: 24, h: 26, rate: Math.max(65, 115 - pIdxGen), timer: 30 });
      curX = tX + tW;
    }
  }
  var goalPlatX = curX + 90;
  pPlats.push({ x: goalPlatX, y: curY, w: 220, h: 440 - curY });
  levels.push({
    name: pTitles[pIdxGen], isPrestige: true, prestigeNum: pIdxGen + 1,
    spawn: { x: 60, y: 260 }, goal: { x: goalPlatX + 120, y: curY - 70, w: 40, h: 70 },
    plats: pPlats, spikes: pSpikes, drones: [], pData: pData
  });
}
// === PRESTIGE EXPANSION (CLEAN PART 2 OF 2) ===
function updatePrestigeButtonState() {
  var unlockedP = cleared.includes(19);
  prestigeToggleBtn.textContent = unlockedP
    ? (showingPrestige ? '◀ STANDARD LEVELS (1–20)' : '👑 PRESTIGE TRIALS (30)')
    : '👑 PRESTIGE (BEAT LVL 20)';
  prestigeToggleBtn.style.opacity = unlockedP ? '1' : '0.6';
}
prestigeToggleBtn.onclick = function() {
  if (!cleared.includes(19)) { showToast('🔒 BEAT LEVEL 20 TO UNLOCK PRESTIGE!'); return; }
  showingPrestige = !showingPrestige;
  // Toggle between Standard grid and Prestige grid
  document.getElementById('lvlGrid').classList.toggle('hidden', showingPrestige);
  prestigeSection.classList.toggle('hidden', !showingPrestige);
  // Hide Endless buttons in Prestige & update Campaign button text
  ['endEasyBtn', 'endHardBtn', 'endImpBtn'].forEach(function(id) {
    document.getElementById(id).classList.toggle('hidden', showingPrestige);
  });
  document.getElementById('playBtn').textContent = showingPrestige
    ? '▶ PRESTIGE CAMPAIGN'
    : '▶ FULL CAMPAIGN';
  updatePrestigeButtonState();
  renderPrestigeGrid();
};
// Make Campaign button play the active section (Standard Level 1 vs Prestige 1)
document.getElementById('playBtn').onclick = function() {
  if (showingPrestige) {
    if (!seenPrestigeIntro) { prestigePopup.classList.remove('hidden'); return; }
    startCampaign(20, true, true);
  } else {
    startCampaign(0, true, true);
  }
};
function renderPrestigeGrid() {
  var pGrid = document.getElementById('prestigeGrid');
  if (!pGrid) return;
  pGrid.innerHTML = '';
  var p1Done = prestigeCleared.includes(0);
  for (var i = 0; i < 30; i++) {
    (function(pIdx) {
      var realLvlIdx = 20 + pIdx;
      var isDone = prestigeCleared.includes(pIdx);
      var isLocked = (pIdx > 0 && !p1Done);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lvl-btn' + (isDone ? ' cleared' : '');
      btn.style.borderColor = isDone ? '#ffd700' : (isLocked ? '#2d3159' : '#9b5de5');
      btn.style.color = isDone ? '#ffd700' : (isLocked ? '#666' : '#fff');
      btn.style.opacity = isLocked ? '0.5' : '1';
      var bestL = lvlTimes[realLvlIdx] ? (lvlTimes[realLvlIdx] / 1000).toFixed(2) + 's' : (isLocked ? '🔒' : '--');
      btn.innerHTML = (isDone ? '👑 ' : '') + pTitles[pIdx] + '<span class="lvl-time">' + bestL + '</span>';
      btn.onclick = function() {
        if (isLocked) { showToast('🔒 BEAT PRESTIGE 1 FIRST!'); return; }
        if (pIdx === 0 && !seenPrestigeIntro) { prestigePopup.classList.remove('hidden'); return; }
        startCampaign(realLvlIdx, true, false);
      };
      pGrid.appendChild(btn);
    })(i);
  }
}
var _origRenderMenusP = renderMenus;
renderMenus = function() {
  _origRenderMenusP();
  var stdGrid = document.getElementById('lvlGrid');
  while (stdGrid && stdGrid.children.length > 20) stdGrid.lastChild.remove();
  var raceGrid = document.getElementById('raceLvlGrid');
  while (raceGrid && raceGrid.children.length > 20) raceGrid.lastChild.remove();
  updatePrestigeButtonState();
  renderPrestigeGrid();
};
var _origStartCampP = startCampaign;
startCampaign = function(idx, resetRun, fullRun) {
  _origStartCampP(idx, resetRun, fullRun);
  var l = levels[idx];
  isPrestigeMode = !!(l && l.isPrestige);
  activeLasers = []; activePads = []; activePortals = [];
  activeSwitches = []; activeDoors = []; activeGravZones = [];
  activePhasePlats = []; activeTurrets = []; turretBullets = [];
  if (isPrestigeMode && l.pData) {
    p.jumps = 1;
    activeLasers = JSON.parse(JSON.stringify(l.pData.lasers));
    activePads = JSON.parse(JSON.stringify(l.pData.pads));
    activePortals = JSON.parse(JSON.stringify(l.pData.portals));
    activeSwitches = JSON.parse(JSON.stringify(l.pData.switches));
    activeDoors = JSON.parse(JSON.stringify(l.pData.doors));
    activeGravZones = JSON.parse(JSON.stringify(l.pData.gravs));
    activePhasePlats = JSON.parse(JSON.stringify(l.pData.phases));
    activeTurrets = JSON.parse(JSON.stringify(l.pData.turrets));
    hud.textContent = '👑 PRESTIGE ' + l.prestigeNum + '/30 (1-JUMP) | DEATHS: ' + deaths;
  }
};
var _origUpdateP = update;
update = function() {
  var prevLvl = curLvl, prevState = state;
  if (state === 'PLAY' && isPrestigeMode && p.jumps > 1) p.jumps = 1;
  var tempInjected = [];
  if (state === 'PLAY' && isPrestigeMode) {
    for (var i = 0; i < activePhasePlats.length; i++) {
      var ph = activePhasePlats[i];
      ph.solid = ((frame + ph.phase) % ph.period) < (ph.period * 0.55);
      if (ph.solid) { plats.push(ph); tempInjected.push(ph); }
    }
    for (var j = 0; j < activeDoors.length; j++) {
      var dr = activeDoors[j];
      if (!dr.open) { plats.push(dr); tempInjected.push(dr); }
    }
  }
  _origUpdateP();
  if (tempInjected.length > 0) {
    plats = plats.filter(function(pl) { return tempInjected.indexOf(pl) === -1; });
  }
  if (state === 'PLAY' && isPrestigeMode) {
    if (p.jumps > 1) p.jumps = 1;
    for (var g = 0; g < activeGravZones.length; g++) {
      var gz = activeGravZones[g];
      if (hit(p, gz) && !p.ground) p.vy -= 0.62 * (1 - gz.mult);
    }
    for (var d = 0; d < activePads.length; d++) {
      var pd = activePads[d];
      if (hit(p, pd)) {
        p.vy = pd.power; p.ground = false; p.jumps = 0;
        playSfx('djump'); spawnParts(pd.x + 15, pd.y, '#00ff88', 12);
      }
    }
    for (var s = 0; s < activeSwitches.length; s++) {
      var sw = activeSwitches[s];
      if (!sw.pressed && hit(p, sw)) {
        sw.pressed = true; playSfx('unlock');
        spawnParts(sw.x + 10, sw.y, '#ffbe0b', 14); showToast('🔓 GATE UNLOCKED!');
        for (var k = 0; k < activeDoors.length; k++) {
          if (activeDoors[k].id === sw.doorId) activeDoors[k].open = true;
        }
      }
    }
    for (var t = 0; t < activePortals.length; t++) {
      var pt = activePortals[t];
      if (hit(p, { x: pt.ax, y: pt.ay, w: pt.w, h: pt.h })) {
        p.x = pt.bx + pt.w + 6; p.y = pt.by + 8; p.vy = 0;
        playSfx('djump'); spawnParts(pt.ax + 14, pt.ay + 28, '#9b5de5', 14);
      }
    }
    for (var l = 0; l < activeLasers.length; l++) {
      var lz = activeLasers[l];
      lz.active = ((frame + lz.offset) % lz.period) < (lz.period * 0.5);
      if (lz.active && hit(p, lz)) return die();
    }
    for (var u = 0; u < activeTurrets.length; u++) {
      var tr = activeTurrets[u];
      tr.timer--;
      if (tr.timer <= 0) {
        tr.timer = tr.rate;
        turretBullets.push({ x: tr.x - 6, y: tr.y + 10, w: 10, h: 6, vx: -5.4 });
      }
    }
    for (var b = turretBullets.length - 1; b >= 0; b--) {
      turretBullets[b].x += turretBullets[b].vx;
      if (hit(p, turretBullets[b])) return die();
      if (turretBullets[b].x < camX - 100) turretBullets.splice(b, 1);
    }
  }
};
var _origDrawP = draw;
draw = function() {
  _origDrawP();
  if (state === 'PLAY' && isPrestigeMode) {
    ctx.save(); ctx.translate(-camX, -camY);
    for (var g = 0; g < activeGravZones.length; g++) {
      var gz = activeGravZones[g];
      ctx.fillStyle = 'rgba(0,243,255,0.08)'; ctx.fillRect(gz.x, gz.y, gz.w, gz.h);
      ctx.strokeStyle = 'rgba(0,243,255,0.35)'; ctx.strokeRect(gz.x, gz.y, gz.w, gz.h);
    }
    for (var i = 0; i < activePhasePlats.length; i++) {
      var ph = activePhasePlats[i];
      ctx.globalAlpha = ph.solid ? 0.95 : 0.22;
      ctx.fillStyle = '#241236'; ctx.fillRect(ph.x, ph.y, ph.w, ph.h);
      ctx.strokeStyle = '#e0aaff'; ctx.lineWidth = 2; ctx.strokeRect(ph.x, ph.y, ph.w, ph.h);
      ctx.globalAlpha = 1;
    }
    for (var d = 0; d < activePads.length; d++) {
      var pd = activePads[d];
      ctx.fillStyle = '#00ff88'; ctx.fillRect(pd.x, pd.y, pd.w, pd.h);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(pd.x + 4, pd.y - 3, pd.w - 8, 3);
    }
    for (var s = 0; s < activeSwitches.length; s++) {
      var sw = activeSwitches[s];
      ctx.fillStyle = sw.pressed ? '#00ff88' : '#ffbe0b';
      ctx.fillRect(sw.x, sw.y + (sw.pressed ? 6 : 0), sw.w, sw.h - (sw.pressed ? 6 : 0));
    }
    for (var j = 0; j < activeDoors.length; j++) {
      var dr = activeDoors[j];
      if (!dr.open) {
        ctx.fillStyle = 'rgba(255,190,11,0.35)'; ctx.fillRect(dr.x, dr.y, dr.w, dr.h);
        ctx.strokeStyle = '#ffbe0b'; ctx.lineWidth = 2; ctx.strokeRect(dr.x, dr.y, dr.w, dr.h);
      }
    }
    for (var l = 0; l < activeLasers.length; l++) {
      var lz = activeLasers[l];
      ctx.fillStyle = lz.active ? '#ff0055' : 'rgba(255,0,85,0.2)';
      ctx.fillRect(lz.active ? lz.x : lz.x + 3, lz.y, lz.active ? lz.w : 4, lz.h);
    }
    for (var t = 0; t < activePortals.length; t++) {
      var pt = activePortals[t];
      ctx.fillStyle = 'rgba(155,93,229,0.35)'; ctx.strokeStyle = '#9b5de5'; ctx.lineWidth = 3;
      ctx.fillRect(pt.ax, pt.ay, pt.w, pt.h); ctx.strokeRect(pt.ax, pt.ay, pt.w, pt.h);
      ctx.fillStyle = 'rgba(0,243,255,0.35)'; ctx.strokeStyle = '#00f3ff';
      ctx.fillRect(pt.bx, pt.by, pt.w, pt.h); ctx.strokeRect(pt.bx, pt.by, pt.w, pt.h);
    }
    for (var u = 0; u < activeTurrets.length; u++) {
      var tr = activeTurrets[u];
      ctx.fillStyle = '#ff5400'; ctx.fillRect(tr.x, tr.y, tr.w, tr.h);
      ctx.fillStyle = '#090910'; ctx.fillRect(tr.x - 4, tr.y + 8, 8, 8);
    }
    ctx.fillStyle = '#ffbe0b';
    for (var b = 0; b < turretBullets.length; b++) {
      var bl = turretBullets[b];
      ctx.fillRect(bl.x, bl.y, bl.w, bl.h);
    }
    ctx.restore();
  }
};
// =========================================================================
// PRESTIGE II: PART 1 OF 2 — UI, POPUPS & LEVEL GENERATION (31–60)
// =========================================================================
var prestige2Cleared = JSON.parse(store.get('cr_prestige2_cleared', '[]'));
var seenPrestige2Intro = store.get('cr_prestige2_intro', '0') === '1';
var isPrestige2Mode = false;
var showingPrestige2 = false;
var gravFlipped = false;
var activeFlippers = [], activeDashCrystals = [], activeSlowZones = [];
var activeGrapples = [], activeWarpRings = [], activeMeteors = [], meteorSpawners = [];
var activeSentinels = [];
var activeLava = null;
// 1. Stack Prestige II Button directly underneath Prestige I Button
var prestigeBtnCol = document.createElement('div');
prestigeBtnCol.style.cssText = 'display:flex;flex-direction:column;gap:4px;align-items:stretch;';
spHeaderRow.appendChild(prestigeBtnCol);
prestigeBtnCol.appendChild(prestigeToggleBtn);
var p2ToggleBtn = document.createElement('button');
p2ToggleBtn.type = 'button';
p2ToggleBtn.className = 'btn-code';
p2ToggleBtn.id = 'togglePrestige2Btn';
p2ToggleBtn.style.cssText = 'padding:5px 10px;font-size:11px;border:1px solid #00f5d4;color:#00f5d4;background:#130b2e;';
prestigeBtnCol.appendChild(p2ToggleBtn);
// 2. Add Prestige II Level Grid
var p2Section = document.createElement('div');
p2Section.id = 'prestige2Section';
p2Section.className = 'hidden';
p2Section.style.cssText = 'width:100%;display:flex;flex-direction:column;gap:5px;';
p2Section.innerHTML =
  '<div class="sec-title" style="color:#00f5d4;">🌌 Prestige II: Cosmic Nebula (31–60) • Gravity Flip, Dash Crystals, Grapples, Warp Rings &amp; Sentinels</div>' +
  '<div class="lvl-grid" id="prestige2Grid" style="grid-template-columns:repeat(6,1fr);max-height:210px;overflow-y:auto;padding-right:2px;"></div>';
spPanel.appendChild(p2Section);
// 3. Prestige II Intro Popup
var p2Popup = document.createElement('div');
p2Popup.className = 'screen hidden';
p2Popup.style.zIndex = '27';
p2Popup.innerHTML =
  '<h1 style="color:#00f5d4;text-shadow:0 0 18px #f15bb5;font-size:25px;">🌌 PRESTIGE II: COSMIC NEBULA</h1>' +
  '<p style="font-size:13px;margin:10px 0;max-width:530px;line-height:1.5;color:#e0e0ff;">' +
    'Welcome to <b>Trials 31–60</b>—all old Prestige I traps are gone, replaced by <b>Cosmic Relics &amp; Sentinel Bots</b>:<br><br>' +
    '🔄 <b>Gravity Flippers:</b> Invert gravity to run upside-down on ceilings.<br>' +
    '⚡ <b>Dash Crystals:</b> Air-dash forward &amp; reset your jump.<br>' +
    '🧲 <b>Grapple Nodes:</b> Hold Jump near blue nodes to swing upward.<br>' +
    '🌀 <b>Warp Rings:</b> Fly through rings to launch across nebula chasms.<br>' +
    '⚔️ <b>Sentinel Stalkers:</b> Cyber guards that chase &amp; slash if you get close!<br>' +
    '⏱️ <b>Chrono Fields, ☄️ Meteors &amp; 🔥 Rising Plasma!</b>' +
  '</p>' +
  '<button type="button" class="btn-play" id="startPrestige2Btn" style="padding:10px 22px;font-size:14px;">▶ BEGIN TRIAL 31</button>';
document.querySelector('.game-box').appendChild(p2Popup);
var p2FullCampaignPending = false;
document.getElementById('startPrestige2Btn').onclick = function() {
  p2Popup.classList.add('hidden');
  seenPrestige2Intro = true;
  store.set('cr_prestige2_intro', '1');
  startCampaign(50, true, p2FullCampaignPending);
};
// 4. Generate 30 Prestige II Levels (indices 50 to 79 — ZERO Prestige I pData)
var p2Titles = [
  "P31: Gravity Shift", "P32: Crystal Dash", "P33: Mag-Swing", "P34: Nebula Rings", "P35: Sentinel Arena",
  "P36: Ceiling Run", "P37: Hyper Chain", "P38: Orbit Swing", "P39: Ring Cannon", "P40: Plasma Rise",
  "P41: Inversion", "P42: Triple Crystal", "P43: Grapple Canyon", "P44: Starfall", "P45: Core Escape",
  "P46: Flip & Dash", "P47: Swing Rift", "P48: Warp Slingshot", "P49: Stalker Gauntlet", "P50: Astral Nexus",
  "P51: Zero-Floor", "P52: Crystal Storm", "P53: Sky Hook", "P54: Comet Dodge", "P55: Meltdown Climb",
  "P56: Dual Polarity", "P57: Warp Dash", "P58: Pendulum", "P59: Supernova", "P60: Cosmic Eternity"
];
for (var p2i = 0; p2i < 30; p2i++) {
  var plats2 = [{ x: 0, y: 340, w: 220, h: 100 }];
  var spikes2 = [];
  var emptyP1 = { lasers: [], pads: [], portals: [], switches: [], doors: [], gravs: [], phases: [], turrets: [] };
  var p2Data = {
    flippers: [], crystals: [], slowZones: [], grapples: [],
    rings: [], spawners: [], sentinels: [], hasLava: (p2i % 5 === 4)
  };
  var cx2 = 220, cy2 = 340;
  var segs2 = 6 + Math.floor(p2i / 6);
  for (var s2 = 0; s2 < segs2; s2++) {
    var mech = ['flip', 'crystal', 'grapple', 'ring', 'sentinel'][(p2i + s2) % 5];
    if (mech === 'flip') {
      var fStart = cx2 + 80;
      plats2.push({ x: fStart, y: cy2, w: 120, h: 440 - cy2 });
      p2Data.flippers.push({ x: fStart + 80, y: cy2 - 42, r: 14, toFlip: true });
      plats2.push({ x: fStart + 130, y: 55, w: 250, h: 24 });
      spikes2.push({ x: fStart + 225, y: 79, w: 40, h: 16, ceiling: true });
      p2Data.flippers.push({ x: fStart + 350, y: 98, r: 14, toFlip: false });
      plats2.push({ x: fStart + 390, y: 310, w: 140, h: 130 });
      cx2 = fStart + 530; cy2 = 310;
    } else if (mech === 'crystal') {
      var cStart = cx2 + 95;
      p2Data.crystals.push({ x: cStart, y: cy2 - 35, r: 13, cd: 0 });
      p2Data.crystals.push({ x: cStart + 175, y: cy2 - 55, r: 13, cd: 0 });
      var landY = Math.max(150, cy2 - 40);
      plats2.push({ x: cStart + 310, y: landY, w: 140, h: 440 - landY });
      cx2 = cStart + 450; cy2 = landY;
    } else if (mech === 'grapple') {
      var gStart = cx2 + 90;
      p2Data.grapples.push({ x: gStart + 65, y: cy2 - 125, range: 145 });
      p2Data.grapples.push({ x: gStart + 235, y: cy2 - 140, range: 145 });
      var gLandY = Math.max(160, cy2 - 20);
      plats2.push({ x: gStart + 330, y: gLandY, w: 140, h: 440 - gLandY });
      cx2 = gStart + 470; cy2 = gLandY;
    } else if (mech === 'ring') {
      var rStart = cx2 + 85;
      p2Data.rings.push({ x: rStart + 30, y: cy2 - 55, r: 22, vx: 11.5, vy: -11.5, cd: 0 });
      var rLandY = Math.max(140, cy2 - 65);
      plats2.push({ x: rStart + 260, y: rLandY, w: 140, h: 440 - rLandY });
      cx2 = rStart + 400; cy2 = rLandY;
    } else {
      var mStart = cx2 + 85, mW = 340;
      plats2.push({ x: mStart, y: cy2, w: mW, h: 440 - cy2 });
      p2Data.slowZones.push({ x: mStart + 20, y: cy2 - 150, w: mW - 40, h: 150 });
      p2Data.grapples.push({ x: mStart + mW / 2, y: cy2 - 145, range: 155 });
      p2Data.sentinels.push({
        x: mStart + mW - 70, y: cy2 - 46, w: 28, h: 46,
        minX: mStart + 20, maxX: mStart + mW - 48,
        dir: -1, walk: 0, state: 'PATROL', timer: 0
      });
      if (p2i >= 5) {
        p2Data.spawners.push({ x1: mStart + 40, x2: mStart + mW - 30, rate: Math.max(45, 75 - p2i), timer: 20 });
      }
      cx2 = mStart + mW;
    }
  }
  var fin2X = cx2 + 90;
  plats2.push({ x: fin2X, y: cy2, w: 220, h: 440 - cy2 });
  levels.push({
    name: p2Titles[p2i], isPrestige: true, isPrestige2: true, prestige2Num: p2i + 1,
    spawn: { x: 60, y: 260 }, goal: { x: fin2X + 120, y: cy2 - 70, w: 40, h: 70 },
    plats: plats2, spikes: spikes2, drones: [], pData: emptyP1, p2Data: p2Data
  });
}
// =========================================================================
// PRESTIGE II: PART 2A — TAB CONTROLS, LEVEL LOADING & PHYSICS UPDATE
// =========================================================================
function updateP2UI() {
  var unlockedP2 = prestigeCleared.includes(29);
  p2ToggleBtn.textContent = unlockedP2
    ? (showingPrestige2 ? '◀ STANDARD (1–20)' : '🌌 PRESTIGE II (31–60)')
    : '🌌 PRESTIGE II (BEAT P30)';
  p2ToggleBtn.style.opacity = unlockedP2 ? '1' : '0.6';
}
function renderP2Grid() {
  var grid = document.getElementById('prestige2Grid');
  if (!grid) return;
  grid.innerHTML = '';
  var p31Done = prestige2Cleared.includes(0);
  for (var i = 0; i < 30; i++) {
    (function(idx) {
      var realIdx = 50 + idx;
      var isDone = prestige2Cleared.includes(idx);
      var isLocked = (idx > 0 && !p31Done);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lvl-btn' + (isDone ? ' cleared' : '');
      btn.style.borderColor = isDone ? '#00f5d4' : (isLocked ? '#2d3159' : '#f15bb5');
      btn.style.color = isDone ? '#00f5d4' : (isLocked ? '#666' : '#fff');
      btn.style.opacity = isLocked ? '0.5' : '1';
      var bestL = lvlTimes[realIdx] ? (lvlTimes[realIdx] / 1000).toFixed(2) + 's' : (isLocked ? '🔒' : '--');
      btn.innerHTML = (isDone ? '🌌 ' : '') + p2Titles[idx] + '<span class="lvl-time">' + bestL + '</span>';
      btn.onclick = function() {
        if (isLocked) { showToast('🔒 BEAT TRIAL 31 FIRST!'); return; }
        if (idx === 0 && !seenPrestige2Intro) { p2FullCampaignPending = false; p2Popup.classList.remove('hidden'); return; }
        startCampaign(realIdx, true, false);
      };
      grid.appendChild(btn);
    })(i);
  }
}
var _p1ClickRef = prestigeToggleBtn.onclick;
prestigeToggleBtn.onclick = function() {
  if (showingPrestige2) {
    showingPrestige2 = false;
    p2Section.classList.add('hidden');
    updateP2UI();
  }
  _p1ClickRef();
};
p2ToggleBtn.onclick = function() {
  if (!prestigeCleared.includes(29)) { showToast('🔒 BEAT PRESTIGE 30 TO UNLOCK PRESTIGE II!'); return; }
  showingPrestige2 = !showingPrestige2;
  showingPrestige = false;
  document.getElementById('lvlGrid').classList.toggle('hidden', showingPrestige2);
  prestigeSection.classList.add('hidden');
  p2Section.classList.toggle('hidden', !showingPrestige2);
  ['endEasyBtn', 'endHardBtn', 'endImpBtn'].forEach(function(id) {
    document.getElementById(id).classList.toggle('hidden', showingPrestige2);
  });
  document.getElementById('playBtn').textContent = showingPrestige2
    ? '▶ PRESTIGE II CAMPAIGN'
    : '▶ FULL CAMPAIGN';
  updatePrestigeButtonState();
  updateP2UI();
  renderP2Grid();
};
var _p1PlayRef = document.getElementById('playBtn').onclick;
document.getElementById('playBtn').onclick = function() {
  if (showingPrestige2) {
    if (!seenPrestige2Intro) { p2FullCampaignPending = true; p2Popup.classList.remove('hidden'); return; }
    startCampaign(50, true, true);
  } else {
    _p1PlayRef();
  }
};
var _p1StartCampRef = startCampaign;
startCampaign = function(idx, resetRun, fullRun) {
  _p1StartCampRef(idx, resetRun, fullRun);
  var l = levels[idx];
  isPrestige2Mode = !!(l && l.isPrestige2);
  gravFlipped = false;
  activeFlippers = []; activeDashCrystals = []; activeSlowZones = [];
  activeGrapples = []; activeWarpRings = []; activeMeteors = []; meteorSpawners = [];
  activeSentinels = [];
  activeLava = null;
  if (isPrestige2Mode && l.p2Data) {
    activeLasers = []; activePads = []; activePortals = [];
    activeSwitches = []; activeDoors = []; activeGravZones = [];
    activePhasePlats = []; activeTurrets = []; turretBullets = [];
    activeFlippers = JSON.parse(JSON.stringify(l.p2Data.flippers));
    activeDashCrystals = JSON.parse(JSON.stringify(l.p2Data.crystals));
    activeSlowZones = JSON.parse(JSON.stringify(l.p2Data.slowZones));
    activeGrapples = JSON.parse(JSON.stringify(l.p2Data.grapples));
    activeWarpRings = JSON.parse(JSON.stringify(l.p2Data.rings));
    meteorSpawners = JSON.parse(JSON.stringify(l.p2Data.spawners));
    activeSentinels = JSON.parse(JSON.stringify(l.p2Data.sentinels || []));
    if (l.p2Data.hasLava) activeLava = { y: 495, spd: 0.13 };
    hud.textContent = '🌌 PRESTIGE II [' + (30 + l.prestige2Num) + '/60] (1-JUMP) | DEATHS: ' + deaths;
  }
};
var _p1UpdateRef = update;
update = function() {
  var prevLvl = curLvl, prevState = state;
  var inSlowZone = false;
  if (state === 'PLAY' && isPrestige2Mode) {
    for (var sz = 0; sz < activeSlowZones.length; sz++) {
      if (hit(p, activeSlowZones[sz])) inSlowZone = true;
    }
  }
  _p1UpdateRef();
  if (mode === 'CAMPAIGN' && prevLvl === 49 && curLvl === 50) {
    state = 'OVER';
    document.getElementById('endTitle').textContent = '👑 ALL 30 PRESTIGE I TRIALS CLEARED!';
    document.getElementById('endTitle').style.color = '#ffd700';
    document.getElementById('endStats').innerHTML = 'Campaign Time: <b>' + fmtTime(elapsed) + '</b> | Total Deaths: <b>' + deaths + '</b>';
    endScreen.classList.remove('hidden');
  }
  if (state === 'PLAY' && isPrestige2Mode) {
    for (var f = 0; f < activeFlippers.length; f++) {
      var fl = activeFlippers[f];
      if (Math.hypot((p.x + 14) - fl.x, (p.y + 23) - fl.y) < fl.r + 18) {
        if (gravFlipped !== fl.toFlip) {
          gravFlipped = fl.toFlip;
          p.vy = gravFlipped ? -4 : 4;
          p.ground = false;
          playSfx('djump');
          spawnParts(fl.x, fl.y, gravFlipped ? '#f15bb5' : '#00ff88', 14);
        }
      }
    }
    if (gravFlipped) {
      p.vy -= 1.24;
      if (p.vy < -14) p.vy = -14;
      for (var i = 0; i < plats.length; i++) {
        var pl = plats[i];
        var touchingCeiling = !pl.falling &&
          p.x + p.w > pl.x && p.x < pl.x + pl.w &&
          p.y <= pl.y + pl.h + 2 && p.y >= pl.y + pl.h - 16;
        if (touchingCeiling && p.vy <= 0) {
          p.y = pl.y + pl.h; p.vy = 0; p.ground = true; p.jumps = 1;
        }
      }
      if (p.y < -60) return die();
    }
    for (var c = 0; c < activeDashCrystals.length; c++) {
      var cr = activeDashCrystals[c];
      if (cr.cd > 0) cr.cd--;
      if (cr.cd === 0 && Math.hypot((p.x + 14) - cr.x, (p.y + 23) - cr.y) < cr.r + 18) {
        cr.cd = 90;
        p.vx = p.dir * 13.5;
        p.x += p.dir * 48;
        p.vy = -4.5;
        p.jumps = 1;
        playSfx('djump');
        spawnParts(cr.x, cr.y, '#00f3ff', 16);
      }
    }
    for (var r = 0; r < activeWarpRings.length; r++) {
      var wr = activeWarpRings[r];
      if (wr.cd > 0) wr.cd--;
      if (wr.cd === 0 && Math.hypot((p.x + 14) - wr.x, (p.y + 23) - wr.y) < wr.r + 16) {
        wr.cd = 35;
        p.vx = wr.vx;
        p.vy = wr.vy;
        p.ground = false;
        p.jumps = 1;
        playSfx('djump');
        spawnParts(wr.x, wr.y, '#f15bb5', 18);
      }
    }
    var holdingJump = keys['Space'] || keys['ArrowUp'] || keys['KeyW'];
    if (holdingJump && !p.ground) {
      for (var g = 0; g < activeGrapples.length; g++) {
        var gp = activeGrapples[g];
        if (Math.hypot((p.x + 14) - gp.x, (p.y + 23) - gp.y) < gp.range) {
          p.vy += ((gp.y - (p.y + 23)) * 0.018) - 0.45;
          p.vx += (gp.x > p.x ? 0.35 : -0.35);
          if (frame % 4 === 0) spawnParts(gp.x, gp.y, '#3a86ff', 3);
        }
      }
    }
    var timeScale = inSlowZone ? 0.35 : 1.0;
    for (var ms = 0; ms < meteorSpawners.length; ms++) {
      var sp = meteorSpawners[ms];
      if (Math.abs(p.x - (sp.x1 + sp.x2) / 2) < 600) {
        sp.timer -= timeScale;
        if (sp.timer <= 0) {
          sp.timer = sp.rate;
          var mx = sp.x1 + Math.random() * (sp.x2 - sp.x1);
          activeMeteors.push({ x: mx, y: -20, vx: -1.6, vy: 5.2, r: 10 });
        }
      }
    }
    for (var m = activeMeteors.length - 1; m >= 0; m--) {
      var mt = activeMeteors[m];
      mt.x += mt.vx * timeScale;
      mt.y += mt.vy * timeScale;
      if (frame % 3 === 0) spawnParts(mt.x, mt.y, '#f15bb5', 1);
      if (hit(p, { x: mt.x - 8, y: mt.y - 8, w: 16, h: 16 })) return die();
      if (mt.y > 460) activeMeteors.splice(m, 1);
    }
     if (activeLava) {
      activeLava.y -= activeLava.spd * timeScale;
      // Prevent lava from rising higher than 55px below the player's current height
      // so long levels like Trial 60 remain 100% beatable while still forcing speed!
      var minAllowedLavaY = Math.max(255, p.y + p.h + 52);
      if (activeLava.y < minAllowedLavaY) {
        activeLava.y = minAllowedLavaY;
      }
      if (p.y + p.h >= activeLava.y) return die();
    }
// =========================================================================
// PRESTIGE II: PART 2B-1 — SENTINEL BOT AI, PROGRESS SAVING & RENDERING
// =========================================================================
    for (var sb = 0; sb < activeSentinels.length; sb++) {
      var bot = activeSentinels[sb];
      var distToPlayer = Math.hypot((p.x + 14) - (bot.x + 14), (p.y + 23) - (bot.y + 23));
      var horizDist = (p.x + 14) - (bot.x + 14);
      var sameHeight = Math.abs((p.y + 23) - (bot.y + 23)) < 65;
      if (bot.state === 'PATROL') {
        bot.x += bot.dir * 1.8 * timeScale;
        bot.walk += 0.18 * timeScale;
        if (bot.x <= bot.minX) { bot.x = bot.minX; bot.dir = 1; }
        if (bot.x >= bot.maxX) { bot.x = bot.maxX; bot.dir = -1; }
        if (distToPlayer < 175 && sameHeight) {
          bot.state = 'CHASE';
          bot.dir = horizDist >= 0 ? 1 : -1;
        }
      } else if (bot.state === 'CHASE') {
        bot.dir = horizDist >= 0 ? 1 : -1;
        bot.x += bot.dir * 3.8 * timeScale;
        bot.x = Math.max(bot.minX, Math.min(bot.maxX, bot.x));
        bot.walk += 0.34 * timeScale;
        if (distToPlayer < 52 && sameHeight) {
          bot.state = 'WINDUP';
          bot.timer = 16;
        } else if (distToPlayer > 240 || !sameHeight) {
          bot.state = 'PATROL';
        }
      } else if (bot.state === 'WINDUP') {
        bot.timer -= timeScale;
        if (bot.timer <= 0) {
          bot.state = 'SLASH';
          bot.timer = 10;
          playSfx('crumble');
          spawnParts(bot.x + 14 + bot.dir * 26, bot.y + 22, '#ff0055', 12);
        }
      } else if (bot.state === 'SLASH') {
        bot.timer -= timeScale;
        var slashBox = {
          x: bot.dir === 1 ? bot.x + 14 : bot.x - 34,
          y: bot.y + 4,
          w: 48,
          h: 38
        };
        if (hit(p, slashBox)) return die();
        if (bot.timer <= 0) {
          bot.state = 'COOLDOWN';
          bot.timer = 24;
        }
      } else if (bot.state === 'COOLDOWN') {
        bot.timer -= timeScale;
        if (bot.timer <= 0) bot.state = 'PATROL';
      }
      if (hit(p, { x: bot.x + 4, y: bot.y + 4, w: bot.w - 8, h: bot.h - 6 })) return die();
    }
  }
  if (mode === 'CAMPAIGN' && prevLvl >= 20 && (curLvl > prevLvl || (prevState === 'PLAY' && state === 'OVER'))) {
    if (prevLvl < 50) {
      var clearedPIdx = prevLvl - 20;
      if (!prestigeCleared.includes(clearedPIdx)) {
        prestigeCleared.push(clearedPIdx);
        store.set('cr_prestige_cleared', JSON.stringify(prestigeCleared));
        if (clearedPIdx === 0) showToast('👑 PRESTIGE 1 CLEARED! ALL 30 TRIALS UNLOCKED!');
        if (clearedPIdx === 29) showToast('🌌 PRESTIGE II UNLOCKED! CHECK SINGLEPLAYER!');
      }
      addCoins(40 + clearedPIdx * 3);
    } else {
      var clearedP2Idx = prevLvl - 50;
      if (!prestige2Cleared.includes(clearedP2Idx)) {
        prestige2Cleared.push(clearedP2Idx);
        store.set('cr_prestige2_cleared', JSON.stringify(prestige2Cleared));
        if (clearedP2Idx === 0) showToast('🌌 TRIAL 31 CLEARED! ALL PRESTIGE II UNLOCKED!');
      }
      addCoins(85 + clearedP2Idx * 4);
    }
  }
};
var _p1DrawRef = draw;
draw = function() {
  _p1DrawRef();
  if (state === 'PLAY' && isPrestige2Mode) {
    for (var st = 0; st < 28; st++) {
      var sx = ((st * 197 - camX * 0.12) % 860 + 860) % 860;
      var sy = (st * 83) % 360;
      ctx.fillStyle = st % 2 === 0 ? 'rgba(0, 245, 212, 0.45)' : 'rgba(241, 91, 181, 0.45)';
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.save(); ctx.translate(-camX, -camY);
    for (var sz = 0; sz < activeSlowZones.length; sz++) {
      var z = activeSlowZones[sz];
      ctx.fillStyle = 'rgba(255, 190, 11, 0.10)'; ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.strokeStyle = 'rgba(255, 190, 11, 0.45)'; ctx.setLineDash([5, 5]);
      ctx.strokeRect(z.x, z.y, z.w, z.h); ctx.setLineDash([]);
    }
    for (var f = 0; f < activeFlippers.length; f++) {
      var fl = activeFlippers[f];
      ctx.fillStyle = fl.toFlip ? '#f15bb5' : '#00ff88';
      ctx.beginPath(); ctx.arc(fl.x, fl.y, fl.r + Math.sin(frame * 0.15) * 2, 0, 6.28); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    }
    for (var c = 0; c < activeDashCrystals.length; c++) {
      var cr = activeDashCrystals[c];
      ctx.globalAlpha = cr.cd > 0 ? 0.25 : 1;
      ctx.fillStyle = '#00f3ff';
      ctx.beginPath();
      ctx.moveTo(cr.x, cr.y - 14); ctx.lineTo(cr.x + 11, cr.y);
      ctx.lineTo(cr.x, cr.y + 14); ctx.lineTo(cr.x - 11, cr.y); ctx.fill();
      ctx.globalAlpha = 1;
    }
    for (var r = 0; r < activeWarpRings.length; r++) {
      var wr = activeWarpRings[r];
      ctx.strokeStyle = '#f15bb5'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(wr.x, wr.y, wr.r + Math.sin(frame * 0.2) * 2, 0, 6.28); ctx.stroke();
      ctx.strokeStyle = '#00f5d4'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(wr.x, wr.y, wr.r - 6, 0, 6.28); ctx.stroke();
    }
    for (var g2 = 0; g2 < activeGrapples.length; g2++) {
      var gp = activeGrapples[g2];
      ctx.strokeStyle = 'rgba(58, 134, 255, 0.25)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(gp.x, gp.y, gp.range, 0, 6.28); ctx.stroke();
      ctx.fillStyle = '#3a86ff';
      ctx.beginPath(); ctx.arc(gp.x, gp.y, 10, 0, 6.28); ctx.fill();
      if ((keys['Space'] || keys['ArrowUp'] || keys['KeyW']) && !p.ground && Math.hypot((p.x + 14) - gp.x, (p.y + 23) - gp.y) < gp.range) {
        ctx.strokeStyle = '#00f3ff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(p.x + 14, p.y + 18); ctx.lineTo(gp.x, gp.y); ctx.stroke();
      }
    }
    for (var m = 0; m < activeMeteors.length; m++) {
      var mt = activeMeteors[m];
      ctx.fillStyle = '#ffbe0b';
      ctx.beginPath(); ctx.arc(mt.x, mt.y, mt.r, 0, 6.28); ctx.fill();
      ctx.strokeStyle = '#ff0055'; ctx.lineWidth = 2.5; ctx.stroke();
    }
    if (activeLava) {
      ctx.fillStyle = 'rgba(255, 0, 85, 0.45)';
      ctx.fillRect(camX, activeLava.y, 860, 500 - activeLava.y);
      ctx.fillStyle = '#ffbe0b';
      ctx.fillRect(camX, activeLava.y, 860, 4);
    }
    var sentinelSkin = {
      name: 'Sentinel', body: '#ff0055', scarf: '#ffbe0b',
      visor: '#00f5d4', armor: '#1a0918', shape: 'horns'
    };
    for (var sb2 = 0; sb2 < activeSentinels.length; sb2++) {
      var bot = activeSentinels[sb2];
      ctx.strokeStyle = bot.state === 'PATROL' ? 'rgba(255, 0, 85, 0.14)' : 'rgba(255, 0, 85, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(bot.x + 14, bot.y + 23, 52, 0, 6.28);
      ctx.stroke();
      drawRunner(ctx, sentinelSkin, bot.x, bot.y, bot.dir, bot.walk, true, bot.state === 'PATROL' ? '' : '!');
      if (bot.state === 'WINDUP') {
        ctx.fillStyle = 'rgba(255, 190, 11, 0.65)';
        ctx.beginPath();
        ctx.arc(bot.x + 14 + bot.dir * 18, bot.y + 20, 10, 0, 6.28);
        ctx.fill();
      }
      if (bot.state === 'SLASH') {
        ctx.fillStyle = 'rgba(255, 0, 85, 0.65)';
        ctx.strokeStyle = '#ffbe0b';
        ctx.lineWidth = 2.5;
        var sx = bot.dir === 1 ? bot.x + 18 : bot.x - 34;
        ctx.fillRect(sx, bot.y + 6, 44, 34);
        ctx.strokeRect(sx, bot.y + 6, 44, 34);
      }
    }
    ctx.restore();
  }
};
// =========================================================================
// PRESTIGE II: PART 2B-2 — FEATURE INFO GUIDE MODAL & MENU SYNC
// =========================================================================
(function() {
  var guideModal = document.createElement('div');
  guideModal.className = 'screen hidden';
  guideModal.style.cssText = 'z-index:35;background:rgba(8,8,18,0.97);padding:16px;';
  guideModal.innerHTML =
    '<h1 id="guideModalTitle" style="font-size:22px;margin-bottom:8px;"></h1>' +
    '<div id="guideModalBody" style="width:100%;max-width:640px;max-height:275px;overflow-y:auto;background:#141629;border:1px solid #3a3f70;border-radius:8px;padding:12px;text-align:left;display:flex;flex-direction:column;gap:8px;font-size:12px;line-height:1.45;color:#e0e0ff;"></div>' +
    '<button type="button" class="btn-play" id="closeGuideModalBtn" style="margin-top:10px;padding:8px 22px;font-size:13px;">✓ GOT IT</button>';
  document.querySelector('.game-box').appendChild(guideModal);
  document.getElementById('closeGuideModalBtn').onclick = function() {
    guideModal.classList.add('hidden');
  };
  function openModeGuide(tier) {
    var titleEl = document.getElementById('guideModalTitle');
    var bodyEl = document.getElementById('guideModalBody');
    if (tier === 'P1') {
      titleEl.textContent = '👑 PRESTIGE I — FEATURE & MECHANIC GUIDE';
      titleEl.style.color = '#ffd700';
      titleEl.style.textShadow = '0 0 14px #ffd700';
      bodyEl.style.borderColor = '#ffd700';
      bodyEl.innerHTML =
        '<div><b style="color:#ffbe0b;">⚠️ Core Rule (Single-Jump Only):</b> Your double-jump is disabled in all Prestige trials. You must rely on gadgets and timing.</div>' +
        '<div><b style="color:#00ff88;">🟩 Hyper Jump Pads:</b> Glowing green pads that launch you high into the air to reach upper ledges.</div>' +
        '<div><b style="color:#ff0055;">🟥 Pulse Lasers:</b> Timed vertical beams that cycle ON and OFF. Wait for the dim warning beam before crossing.</div>' +
        '<div><b style="color:#ffbe0b;">🟨 Circuit Switches &amp; Energy Gates:</b> Step on the yellow floor switch to unlock the matching barrier door blocking the path.</div>' +
        '<div><b style="color:#e0aaff;">🟪 Blinking Phase Platforms:</b> Translucent platforms that fade in and out of existence on a rhythm. Jump right as they solidify.</div>' +
        '<div><b style="color:#9b5de5;">🌀 Rift Portals:</b> Enter the purple portal gate to instantly teleport out of the linked cyan exit portal.</div>' +
        '<div><b style="color:#00f3ff;">🟦 Low-Gravity Fields:</b> Cyan anti-gravity zones that reduce your fall speed so you can float across wide gaps.</div>' +
        '<div><b style="color:#ff5400;">🟧 Sentry Turrets:</b> Automated wall cannons that fire horizontal plasma bolts. Jump onto the overhead cover platform or time your leap between shots.</div>';
    } else {
      titleEl.textContent = '🌌 PRESTIGE II — COSMIC RELIC & ENEMY GUIDE';
      titleEl.style.color = '#00f5d4';
      titleEl.style.textShadow = '0 0 14px #f15bb5';
      bodyEl.style.borderColor = '#00f5d4';
      bodyEl.innerHTML =
        '<div><b style="color:#ffbe0b;">⚠️ Core Rule (Single-Jump + Cosmic Physics):</b> Single-jump remains active, and all Prestige I traps are replaced with Cosmic Nebula relics and enemies.</div>' +
        '<div><b style="color:#f15bb5;">🔄 Gravity Flippers (Pink / Green Orbs):</b> Touching a pink orb inverts gravity and flips you upside down onto ceiling platforms (press <b>W / Up / Space</b> to jump downward). Hit the green orb to return to normal gravity.</div>' +
        '<div><b style="color:#00f3ff;">⚡ Dash Crystals:</b> Floating cyan diamonds that blast you forward at hyper-speed and refresh your mid-air jump.</div>' +
        '<div><b style="color:#3a86ff;">🧲 Magnetic Grapple Nodes:</b> Blue energy nodes with a range ring. Hold <b>Jump</b> while airborne inside the ring to tether and swing upward.</div>' +
        '<div><b style="color:#f15bb5;">🌀 Warp Rift Rings:</b> Neon ring gates that slingshot you diagonally across massive chasms and refresh your jump.</div>' +
        '<div><b style="color:#ff0055;">⚔️ Sentinel Stalker Bots:</b> Crimson-horned cyber guards that patrol platforms. If you enter their detection radius, they lock on, charge up, and unleash a close-range energy slash. Use <b>Grapple Nodes, Dash Crystals, or Chrono Fields</b> to get around them.</div>' +
        '<div><b style="color:#ffbe0b;">⏱️ Chrono Slow-Mo Fields:</b> Amber distortion zones that slow down falling meteors, Sentinel bots, and rising plasma by 65%.</div>' +
        '<div><b style="color:#ff5400;">☄️ Cosmic Meteors &amp; 🔥 Rising Plasma:</b> Diagonal meteor showers fall from the nebula sky, and every 5th trial features a rising plasma floor you must outclimb.</div>';
    }
    guideModal.classList.remove('hidden');
  }
  if (typeof prestigeSection !== 'undefined' && prestigeSection) {
    var p1Title = prestigeSection.querySelector('.sec-title');
    if (p1Title) {
      var p1Header = document.createElement('div');
      p1Header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;width:100%;';
      p1Title.parentNode.insertBefore(p1Header, p1Title);
      p1Header.appendChild(p1Title);
      var p1InfoBtn = document.createElement('button');
      p1InfoBtn.type = 'button';
      p1InfoBtn.className = 'opt-btn';
      p1InfoBtn.style.cssText = 'padding:2px 8px;font-size:10px;border-color:#ffd700;color:#ffd700;';
      p1InfoBtn.textContent = 'ℹ️ FEATURE INFO';
      p1InfoBtn.onclick = function() { openModeGuide('P1'); };
      p1Header.appendChild(p1InfoBtn);
    }
  }
  if (typeof p2Section !== 'undefined' && p2Section) {
    var p2Title = p2Section.querySelector('.sec-title');
    if (p2Title) {
      var p2Header = document.createElement('div');
      p2Header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;width:100%;';
      p2Title.parentNode.insertBefore(p2Header, p2Title);
      p2Header.appendChild(p2Title);
      var p2InfoBtn = document.createElement('button');
      p2InfoBtn.type = 'button';
      p2InfoBtn.className = 'opt-btn';
      p2InfoBtn.style.cssText = 'padding:2px 8px;font-size:10px;border-color:#00f5d4;color:#00f5d4;';
      p2InfoBtn.textContent = 'ℹ️ FEATURE INFO';
      p2InfoBtn.onclick = function() { openModeGuide('P2'); };
      p2Header.appendChild(p2InfoBtn);
    }
  }
})();
var _p1RenderMenusRef = renderMenus;
renderMenus = function() {
  _p1RenderMenusRef();
  updateP2UI();
  renderP2Grid();
};
// =========================================================================
// CYBER ETERNAL COMPLETE PACKAGE (PART 1 OF 2 — SET & TRIAL 60 UNLOCK)
// =========================================================================
var eternalSkinIdx = skins.length;
skins.push({
  name: "🌌 CYBER ETERNAL",
  body: "#00f5d4",
  scarf: "#f15bb5",
  visor: "#ffffff",
  armor: "#130b2e",
  shape: "overlord",
  fx: "cyber_eternal",
  req: "Clear Trial 60"
});
var eternalTrailId = "trail_cyber_eternal";
var eternalAccId = "acc_cyber_eternal";
if (typeof shopTrails !== 'undefined') {
  shopTrails.push({
    id: eternalTrailId,
    name: "🌌 Cyber Eternal Vortex",
    price: 0,
    cols: ["#00f5d4", "#f15bb5", "#ffd700"]
  });
}
if (typeof shopAccs !== 'undefined') {
  shopAccs.push({
    id: eternalAccId,
    theme: "Eternal",
    name: "🌌 Cyber Eternal Relic",
    price: 0
  });
}
function hasEternalBadge() {
  return store.get('cr_eternal_legit', '') === '1';
}
function grantCyberEternalSet(isFreshClear) {
  var newlyGranted = false;
  if (!unlocked.includes(eternalSkinIdx)) {
    unlocked.push(eternalSkinIdx);
    store.set('cr_skins', JSON.stringify(unlocked));
    newlyGranted = true;
  }
  if (typeof ownedTrails !== 'undefined' && !ownedTrails.includes(eternalTrailId)) {
    ownedTrails.push(eternalTrailId);
    store.set('cr_trails', JSON.stringify(ownedTrails));
    newlyGranted = true;
  }
  if (typeof ownedAccs !== 'undefined' && !ownedAccs.includes(eternalAccId)) {
    ownedAccs.push(eternalAccId);
    store.set('cr_accs', JSON.stringify(ownedAccs));
    newlyGranted = true;
  }
  if (isFreshClear || newlyGranted) {
    eqSkin = eternalSkinIdx;
    store.set('cr_eq', eqSkin);
    if (typeof eqTrail !== 'undefined') {
      eqTrail = eternalTrailId;
      store.set('cr_eq_trail', eqTrail);
    }
    if (typeof eqAcc !== 'undefined') {
      eqAcc = eternalAccId;
      store.set('cr_eq_acc', eqAcc);
    }
    playSfx('win');
    showToast('🌌 CYBER ETERNAL SET UNLOCKED & EQUIPPED!');
    var endTitle = document.getElementById('endTitle');
    var endStats = document.getElementById('endStats');
    if (endTitle && !endScreen.classList.contains('hidden')) {
      endTitle.textContent = '🌌 CYBER ETERNAL ASCENSION COMPLETE!';
      endTitle.style.color = '#00f5d4';
      endStats.innerHTML +=
        '<br><div style="margin-top:8px;padding:8px;border:1px solid #00f5d4;border-radius:8px;background:#130b2e;color:#ffd700;">' +
          '★ UNLOCKED &amp; EQUIPPED: <b>CYBER ETERNAL SKIN, VORTEX TRAIL &amp; CELESTIAL RELIC!</b>' +
        '</div>';
    }
    renderMenus();
  }
}
if (hasEternalBadge()) {
  grantCyberEternalSet(false);
}
var _prevUpdateEternal = update;
update = function() {
  var prevLvl = curLvl;
  var prevState = state;
  _prevUpdateEternal();
  if (mode === 'CAMPAIGN' && prevLvl === 79 && prevState === 'PLAY' && state === 'OVER') {
    store.set('cr_eternal_legit', '1');
    grantCyberEternalSet(true);
  }
  if (state === 'PLAY' && mode === 'RACE' && hasEternalBadge() && timerDisplay.textContent.indexOf('🌌') === -1) {
    timerDisplay.textContent = timerDisplay.textContent.replace(username + ':', '🌌 ' + username + ':');
  }
};
// =========================================================================
// CYBER ETERNAL COMPLETE PACKAGE (PART 2 OF 2 — VISUALS, PARTY SYNC & BADGE)
// =========================================================================
var homeTitle = document.querySelector('#homeScreen h1');
var eternalBadgePill = document.createElement('div');
eternalBadgePill.id = 'eternalBadgePill';
eternalBadgePill.className = 'hidden';
eternalBadgePill.style.cssText =
  'display:inline-block;margin:-4px 0 8px 0;padding:3px 12px;border-radius:14px;' +
  'background:linear-gradient(90deg,#130b2e,#290d3b);border:1px solid #00f5d4;' +
  'color:#00f5d4;font-size:11px;font-weight:bold;letter-spacing:1px;' +
  'box-shadow:0 0 12px rgba(0,245,212,0.4);';
if (homeTitle && homeTitle.parentNode) {
  homeTitle.parentNode.insertBefore(eternalBadgePill, homeTitle.nextSibling);
}
function refreshEternalBadgeUI() {
  var unlockedEternal = hasEternalBadge();
  eternalBadgePill.classList.toggle('hidden', !unlockedEternal);
  if (unlockedEternal) {
    eternalBadgePill.textContent = '🌌 CYBER ETERNAL • ' + (username || 'player').toUpperCase();
  }
}
var _prevRenderMenusBadge = renderMenus;
renderMenus = function() {
  _prevRenderMenusBadge();
  refreshEternalBadgeUI();
};
var _prevSaveNameBadge = document.getElementById('saveNameBtn').onclick;
document.getElementById('saveNameBtn').onclick = function() {
  _prevSaveNameBadge();
  refreshEternalBadgeUI();
};
var _prevBroadcastEternal = broadcastParty;
broadcastParty = function(msg) {
  if (msg && msg.type === 'POS') {
    msg.isEternalUser = hasEternalBadge();
    msg.isEternalAcc = (typeof eqAcc !== 'undefined' && eqAcc === eternalAccId);
  }
  _prevBroadcastEternal(msg);
};
var _prevUpdatePartyBadge = updatePartyUI;
updatePartyUI = function() {
  _prevUpdatePartyBadge();
  if (hasEternalBadge()) {
    var statusEl = document.getElementById('partyStatus');
    if (statusEl && statusEl.textContent && statusEl.textContent.indexOf(username) !== -1) {
      statusEl.textContent = statusEl.textContent.replace(username, '🌌 ' + username);
    }
  }
};
var _prevDrawRunnerEternal = drawRunner;
drawRunner = function(c, sk, rx, ry, rdir, rwalk, isGround, label, accOverride) {
  var displayLabel = label;
  var resolvedAcc = accOverride;
  if (label) {
    if (label === username && hasEternalBadge()) {
      displayLabel = '🌌 ' + label;
    } else if (typeof rivals !== 'undefined' && Array.isArray(rivals)) {
      var rivalMatch = rivals.find(function(rv) { return rv.name === label; });
      if (rivalMatch && rivalMatch.id && partyPeers[rivalMatch.id]) {
        var pData = partyPeers[rivalMatch.id];
        if (pData.isEternalUser) displayLabel = '🌌 ' + label;
        if (pData.isEternalAcc) resolvedAcc = eternalAccId;
      }
    }
  }
  var drawSk = sk;
  if (sk && sk.fx === 'cyber_eternal') {
    var shift = Math.sin(frame * 0.08);
    drawSk = {
      name: sk.name,
      body: shift > 0 ? '#00f5d4' : '#f15bb5',
      scarf: '#ffd700',
      visor: '#ffffff',
      armor: '#190d38',
      shape: 'overlord'
    };
    var cx = rx + 14, cy = ry + 22;
    c.save();
    c.strokeStyle = 'rgba(0, 245, 212, 0.55)';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(cx, cy, 22 + Math.sin(frame * 0.14) * 3, 0, 6.28);
    c.stroke();
    c.strokeStyle = 'rgba(241, 91, 181, 0.45)';
    c.beginPath();
    c.arc(cx, cy, 27 + Math.cos(frame * 0.14) * 3, 0, 6.28);
    c.stroke();
    c.restore();
  }
  _prevDrawRunnerEternal(c, drawSk, rx, ry, rdir, rwalk, isGround, displayLabel, resolvedAcc);
  var activeAccId = resolvedAcc !== undefined ? resolvedAcc : (typeof eqAcc !== 'undefined' ? eqAcc : 'none');
  if (activeAccId === eternalAccId) {
    var cx2 = rx + 14, cy2 = ry;
    var flap = Math.sin(frame * 0.18) * 8;
    c.save();
    c.fillStyle = 'rgba(0, 245, 212, 0.45)';
    c.strokeStyle = '#f15bb5';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(cx2 - 5, cy2 + 16);
    c.lineTo(cx2 - 34, cy2 - 2 + flap);
    c.lineTo(cx2 - 22, cy2 + 30);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(cx2 + 5, cy2 + 16);
    c.lineTo(cx2 + 34, cy2 - 2 + flap);
    c.lineTo(cx2 + 22, cy2 + 30);
    c.closePath();
    c.fill();
    c.stroke();
    for (var o = 0; o < 3; o++) {
      var ang = frame * 0.09 + o * 2.094;
      var ox = cx2 + Math.cos(ang) * 22;
      var oy = cy2 + 20 + Math.sin(ang) * 10;
      c.fillStyle = o === 0 ? '#ffd700' : (o === 1 ? '#00f5d4' : '#f15bb5');
      c.beginPath();
      c.arc(ox, oy, 3.5, 0, 6.28);
      c.fill();
    }
    c.restore();
  }
};
refreshEternalBadgeUI();
// =========================================================================
// 4DM1N FULL LOCKER & ETERNAL PRIVILEGE ACCESS
// =========================================================================
function syncAdminUnlocks() {
  if (username !== '4DM1N') return;
  // 1. Unlock every skin in the game (including Cyber Eternal & Shop skins)
  for (var i = 0; i < skins.length; i++) {
    if (!unlocked.includes(i)) unlocked.push(i);
  }
  store.set('cr_skins', JSON.stringify(unlocked));
  // 2. Unlock every trail
  if (typeof shopTrails !== 'undefined' && typeof ownedTrails !== 'undefined') {
    shopTrails.forEach(function(t) {
      if (!ownedTrails.includes(t.id)) ownedTrails.push(t.id);
    });
    store.set('cr_trails', JSON.stringify(ownedTrails));
  }
  // 3. Unlock every accessory
  if (typeof shopAccs !== 'undefined' && typeof ownedAccs !== 'undefined') {
    shopAccs.forEach(function(a) {
      if (!ownedAccs.includes(a.id)) ownedAccs.push(a.id);
    });
    store.set('cr_accs', JSON.stringify(ownedAccs));
  }
  renderMenus();
  if (typeof refreshEternalBadgeUI === 'function') refreshEternalBadgeUI();
}
// Update badge check so 4DM1N always gets the Cyber Eternal badge too
if (typeof hasEternalBadge === 'function') {
  var _baseHasEternal = hasEternalBadge;
  hasEternalBadge = function() {
    return username === '4DM1N' || _baseHasEternal();
  };
}
// Hook into Save Name so switching to 4DM1N unlocks everything immediately
var _prevSaveNameAdminAll = document.getElementById('saveNameBtn').onclick;
document.getElementById('saveNameBtn').onclick = function() {
  _prevSaveNameAdminAll();
  if (username === '4DM1N') {
    syncAdminUnlocks();
    showToast('🛠️ 4DM1N: ALL SKINS, TRAILS & RELICS UNLOCKED!');
  }
};
// Run on startup if already logged in as 4DM1N
syncAdminUnlocks();
// =========================================================================
// EXPANSION PART 1: TRIAL 60 COLLAPSE CUTSCENE & FINAL BOSS ("OMEGA ARCHITECT")
// =========================================================================
var bossUnlocked = store.get('cr_final_boss_unlocked', '0') === '1' || username === '4DM1N';
var bossDefeated = store.get('cr_final_boss_defeated', '0') === '1';
var isBossMode = false;
var bossIntroTimer = 0;
var screenShake = 0;
var bossObj = null;
var bossNodes = [];
var bossBeams = [];
var bossOrbs = [];
// 1. Permanent "FINAL BOSS" Button under Prestige II Grid
var bossAccessBtn = document.createElement('button');
bossAccessBtn.type = 'button';
bossAccessBtn.className = 'btn-imp hidden';
bossAccessBtn.id = 'finalBossMenuBtn';
bossAccessBtn.style.cssText =
  'width:100%;margin-top:4px;padding:7px;font-size:12px;letter-spacing:1px;' +
  'background:linear-gradient(90deg,#2b0918,#590d22,#2b0918);border:2px solid #ff0055;' +
  'color:#ffd700;text-shadow:0 0 8px #ff0055;';
if (typeof p2Section !== 'undefined' && p2Section) {
  p2Section.appendChild(bossAccessBtn);
}
function updateFinalBossButton() {
  var legitUnlocked = store.get('cr_final_boss_unlocked', '0') === '1';
  var canSeeBoss = legitUnlocked || (username === '4DM1N');
  bossUnlocked = canSeeBoss;
  bossAccessBtn.classList.toggle('hidden', !canSeeBoss);
  var p2GridEl = document.getElementById('prestige2Grid');
  if (p2GridEl) {
    p2GridEl.style.maxHeight = canSeeBoss ? '172px' : '210px';
  }
  bossAccessBtn.textContent = bossDefeated
    ? '👹 FINAL BOSS: OMEGA ARCHITECT (✓ DEFEATED — REPLAY)'
    : '👹 FINAL BOSS: OMEGA ARCHITECT (CHALLENGE NOW)';
}
bossAccessBtn.onclick = function() {
  startFinalBoss();
};
// 2. Initialize 5-Phase Hardcore Final Boss Arena
var bossSweepers = [];
function startFinalBoss() {
  mode = 'BOSS';
  isBossMode = true;
  isPrestigeMode = true;
  isPrestige2Mode = true;
  gravFlipped = false;
  deaths = 0;
  runStart = performance.now();
  elapsed = 0;
  camX = 0;
  keys = {};
  spikes = []; drones = []; goal = null;
  activeLasers = []; activePads = []; activePortals = [];
  activeSwitches = []; activeDoors = []; activeGravZones = [];
  activePhasePlats = []; activeTurrets = []; turretBullets = [];
  activeFlippers = []; activeDashCrystals = []; activeSlowZones = [];
  activeGrapples = []; activeWarpRings = []; activeMeteors = [];
  meteorSpawners = []; activeSentinels = []; activeLava = null;
  plats = [
    { x: 0, y: 395, w: 860, h: 45 },       // Lower Arena Floor
    { x: 0, y: 0, w: 860, h: 24 },         // Upper Ceiling (for Phase 3 Gravity Flip!)
    { x: 55, y: 310, w: 155, h: 16 },      // Left Lower Ledge
    { x: 650, y: 310, w: 155, h: 16 },     // Right Lower Ledge
    { x: 185, y: 225, w: 145, h: 16 },     // Left Upper Ledge
    { x: 530, y: 225, w: 145, h: 16 },     // Right Upper Ledge
    { x: 355, y: 145, w: 150, h: 16 }      // High Center Crown Ledge
  ];
  activeDashCrystals = [
    { x: 132, y: 265, r: 13, cd: 0 },
    { x: 728, y: 265, r: 13, cd: 0 }
  ];
  activeGrapples = [
    { x: 430, y: 255, range: 135 }
  ];
  p.x = 100; p.y = 335; p.vx = 0; p.vy = 0; p.jumps = 1; p.dir = 1;
  bossObj = {
    x: 430, y: 78, r: 36,
    hp: 5, maxHp: 5,
    phase: 1,
    attackTimer: 65,
    angle: 0
  };
  bossBeams = [];
  bossOrbs = [];
  bossSweepers = [];
  spawnBossOverchargeNodes(1);
  hud.textContent = '👹 OMEGA ARCHITECT [PHASE 1/5] | CORE INTEGRITY: 5 / 5';
  homeScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  state = 'PLAY';
}
function spawnBossOverchargeNodes(phase) {
  var decayTime = phase >= 4 ? 420 : 0; // 7-second decay timer on Phases 4 & 5!
  if (phase === 3) {
    // Phase 3: Gravity Flip Shockwave — nodes spawn on the ceiling & high ledges!
    gravFlipped = true;
    p.vy = -6;
    p.ground = false;
    showToast('🔄 PHASE 3: GRAVITY INVERTED! HIT THE CEILING CORES!');
    bossNodes = [
      { x: 120, y: 28, w: 22, h: 22, hit: false, timer: 0 },
      { x: 419, y: 28, w: 22, h: 22, hit: false, timer: 0 },
      { x: 718, y: 28, w: 22, h: 22, hit: false, timer: 0 },
      { x: 419, y: 165, w: 22, h: 22, hit: false, timer: 0 }
    ];
  } else {
    if (gravFlipped) {
      gravFlipped = false;
      p.vy = 6;
      p.ground = false;
    }
    bossNodes = [
      { x: 120, y: 282, w: 22, h: 22, hit: false, timer: 0, maxTimer: decayTime },
      { x: 718, y: 282, w: 22, h: 22, hit: false, timer: 0, maxTimer: decayTime },
      { x: 246, y: 197, w: 22, h: 22, hit: false, timer: 0, maxTimer: decayTime },
      { x: 592, y: 197, w: 22, h: 22, hit: false, timer: 0, maxTimer: decayTime }
    ];
  }
  // Phase 2+: Spawn Sentinel Stalkers
  activeSentinels = [];
  if (phase >= 2) {
    activeSentinels.push({
      x: 680, y: 349, w: 28, h: 46,
      minX: 40, maxX: 800, dir: -1, walk: 0, state: 'PATROL', timer: 0
    });
  }
  if (phase >= 4) {
    activeSentinels.push({
      x: 140, y: 349, w: 28, h: 46,
      minX: 40, maxX: 800, dir: 1, walk: 0, state: 'PATROL', timer: 0
    });
  }
  // Phase 4–5: Add Cosmic Meteor Rain
  meteorSpawners = phase >= 4 ? [{ x1: 60, x2: 800, rate: 48, timer: 15 }] : [];
}
// 3. Trial 60 Collapse Cutscene & Intense 5-Phase Boss Loop
var _prevUpdateBossHook = update;
update = function() {
  if (state === 'BOSS_CUTSCENE') {
    bossIntroTimer--;
    screenShake = bossIntroTimer < 95 ? 14 : 3;
    if (bossIntroTimer === 95) {
      playSfx('crumble');
      for (var i = 0; i < plats.length; i++) {
        plats[i].type = 'crumble';
        plats[i].triggered = true;
        plats[i].timer = 1;
        plats[i].falling = true;
      }
      goal = null;
    }
    if (bossIntroTimer < 95) {
      p.vy = Math.min(16, p.vy + 0.75);
      p.y += p.vy;
    }
    if (bossIntroTimer <= 0) {
      screenShake = 0;
      startFinalBoss();
    }
    return;
  }
  var prevLvl = curLvl;
  var prevState = state;
  _prevUpdateBossHook();
  if (mode === 'CAMPAIGN' && prevLvl === 79 && prevState === 'PLAY' && state === 'OVER' && !isBossMode) {
    endScreen.classList.add('hidden');
    bossUnlocked = true;
    store.set('cr_final_boss_unlocked', '1');
    updateFinalBossButton();
    state = 'BOSS_CUTSCENE';
    bossIntroTimer = 155;
    playSfx('die');
    return;
  }
  if (state === 'PLAY' && mode === 'BOSS' && bossObj) {
    if (p.x < 0) p.x = 0;
    if (p.x + p.w > 860) p.x = 860 - p.w;
    camX = 0;
    // Fast erratic Boss movement
    bossObj.angle += 0.045 + bossObj.phase * 0.012;
    bossObj.x = 430 + Math.sin(bossObj.angle) * (220 + bossObj.phase * 25);
    bossObj.y = (gravFlipped ? 345 : 75) + Math.cos(bossObj.angle * 1.7) * 18;
    if (screenShake > 0) screenShake--;
    // Overcharge Nodes (with Phase 4-5 decay timer)
    var remainingNodes = 0;
    for (var n = 0; n < bossNodes.length; n++) {
      var nd = bossNodes[n];
      if (nd.hit && nd.maxTimer > 0) {
        nd.timer--;
        if (nd.timer <= 0) {
          nd.hit = false;
          playSfx('die');
          showToast('⚠️ NODE COOLED DOWN! HURRY!');
        }
      }
      if (!nd.hit) {
        remainingNodes++;
        if (hit(p, nd)) {
          nd.hit = true;
          nd.timer = nd.maxTimer || 0;
          playSfx('unlock');
          spawnParts(nd.x + 11, nd.y + 11, '#00f5d4', 16);
        }
      }
    }
    if (remainingNodes === 0) {
      bossObj.hp--;
      screenShake = 20;
      playSfx('win');
      spawnParts(bossObj.x, bossObj.y, '#ffd700', 45);
      bossBeams = [];
      bossOrbs = [];
      bossSweepers = [];
      if (bossObj.hp <= 0) {
        isBossMode = false;
        gravFlipped = false;
        bossDefeated = true;
        store.set('cr_final_boss_defeated', '1');
        store.set('cr_eternal_legit', '1');
        updateFinalBossButton();
        if (typeof grantCyberEternalSet === 'function') grantCyberEternalSet(true);
        addCoins(500);
        state = 'OVER';
        document.getElementById('endTitle').textContent = '👑 OMEGA ARCHITECT DEFEATED!';
        document.getElementById('endTitle').style.color = '#ffd700';
        document.getElementById('endStats').innerHTML =
          'You survived all 5 Phases and shattered the Final Boss!<br>' +
          'Battle Time: <b>' + fmtTime(elapsed) + '</b> | Reward: <b>+500 🪙 &amp; CYBER ETERNAL SET</b>';
        endScreen.classList.remove('hidden');
        return;
      } else {
        bossObj.phase++;
        hud.textContent = '👹 OMEGA ARCHITECT [PHASE ' + bossObj.phase + '/5] | CORE: ' + bossObj.hp + ' / 5';
        if (bossObj.phase !== 3) {
          showToast('💥 PHASE ' + bossObj.phase + '/5 — ATTACK SPEED INCREASED!');
        }
        spawnBossOverchargeNodes(bossObj.phase);
      }
    }
    // Multi-Pattern Boss Attacks
    bossObj.attackTimer--;
    if (bossObj.attackTimer <= 0) {
      bossObj.attackTimer = Math.max(36, 82 - bossObj.phase * 10);
      var roll = Math.random();
      if (roll < 0.45) {
        // Aimed Fan Barrage
        var count = bossObj.phase + 2;
        for (var k = 0; k < count; k++) {
          var spread = (k - (count - 1) / 2) * 0.21;
          var ang = Math.atan2((p.y + 20) - bossObj.y, (p.x + 14) - bossObj.x) + spread;
          var spd = 5.0 + bossObj.phase * 0.45;
          bossOrbs.push({ x: bossObj.x, y: bossObj.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 8 });
        }
      } else if (roll < 0.78) {
        // Twin Vertical Laser Pillars
        var targetX = Math.max(50, Math.min(790, p.x));
        bossBeams.push({ x: targetX - 18, w: 36, warn: 34, active: 16 });
        if (bossObj.phase >= 3) {
          var secondX = (targetX + 360) % 800;
          bossBeams.push({ x: secondX, w: 36, warn: 34, active: 16 });
        }
      } else {
        // Sweeping Floor/Ceiling Laser Wave
        var fromLeft = Math.random() < 0.5;
        bossSweepers.push({
          x: fromLeft ? -30 : 870,
          y: gravFlipped ? 24 : 368,
          w: 24,
          h: 27,
          vx: (fromLeft ? 1 : -1) * (5.2 + bossObj.phase * 0.5)
        });
      }
    }
    // Update Orbs
    for (var o = bossOrbs.length - 1; o >= 0; o--) {
      var ob = bossOrbs[o];
      ob.x += ob.vx;
      ob.y += ob.vy;
      if (Math.hypot((p.x + 14) - ob.x, (p.y + 23) - ob.y) < ob.r + 11) return startFinalBoss();
      if (ob.x < -30 || ob.x > 890 || ob.y < -30 || ob.y > 460) bossOrbs.splice(o, 1);
    }
    // Update Vertical Laser Pillars
    for (var bm = bossBeams.length - 1; bm >= 0; bm--) {
      var b = bossBeams[bm];
      if (b.warn > 0) b.warn--;
      else {
        b.active--;
        if (hit(p, { x: b.x + 4, y: 24, w: b.w - 8, h: 371 })) return startFinalBoss();
        if (b.active <= 0) bossBeams.splice(bm, 1);
      }
    }
    // Update Sweeping Floor/Ceiling Waves
    for (var sw = bossSweepers.length - 1; sw >= 0; sw--) {
      var wave = bossSweepers[sw];
      wave.x += wave.vx;
      if (hit(p, wave)) return startFinalBoss();
      if (wave.x < -60 || wave.x > 920) bossSweepers.splice(sw, 1);
    }
  }
};
// 4. Draw Cutscene & Boss Arena
var _prevDrawBossHook = draw;
draw = function() {
  ctx.save();
  if (screenShake > 0) {
    ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
  }
  _prevDrawBossHook();
  if (state === 'BOSS_CUTSCENE') {
    ctx.fillStyle = 'rgba(10, 4, 18, 0.55)';
    ctx.fillRect(0, 0, 860, 440);
    ctx.fillStyle = '#ff0055';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('YOU REALLY THOUGHT IT WAS OVER..?', 430, 185);
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('⚠️ DIMENSIONAL FLOOR COLLAPSING ⚠️', 430, 218);
  }
  if (state === 'PLAY' && mode === 'BOSS' && bossObj) {
    for (var n = 0; n < bossNodes.length; n++) {
      var nd = bossNodes[n];
      ctx.fillStyle = nd.hit ? '#00ff88' : '#00f5d4';
      ctx.fillRect(nd.x, nd.y, nd.w, nd.h);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(nd.x - 2, nd.y - 2, nd.w + 4, nd.h + 4);
    }
    for (var bm = 0; bm < bossBeams.length; bm++) {
      var b = bossBeams[bm];
      if (b.warn > 0) {
        ctx.fillStyle = 'rgba(255, 0, 85, 0.18)';
        ctx.fillRect(b.x, 0, b.w, 390);
      } else {
        ctx.fillStyle = '#ff0055';
        ctx.fillRect(b.x, 0, b.w, 390);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(b.x + 10, 0, b.w - 20, 390);
      }
    }
    // Sweeping Floor/Ceiling Waves
    for (var sw = 0; sw < bossSweepers.length; sw++) {
      var wave = bossSweepers[sw];
      ctx.fillStyle = '#ff0055';
      ctx.fillRect(wave.x, wave.y, wave.w, wave.h);
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(wave.x + 4, wave.y + 4, wave.w - 8, wave.h - 8);
    }
    for (var o = 0; o < bossOrbs.length; o++) {
      var ob = bossOrbs[o];
      ctx.fillStyle = '#ffbe0b';
      ctx.beginPath();
      ctx.arc(ob.x, ob.y, ob.r, 0, 6.28);
      ctx.fill();
      ctx.strokeStyle = '#ff0055';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(bossObj.x, bossObj.y);
    ctx.rotate(frame * 0.04);
    ctx.strokeStyle = '#ff0055';
    ctx.lineWidth = 4;
    ctx.strokeRect(-32, -32, 64, 64);
    ctx.rotate(-frame * 0.08);
    ctx.strokeStyle = '#00f5d4';
    ctx.lineWidth = 3;
    ctx.strokeRect(-24, -24, 48, 48);
    ctx.restore();
    ctx.fillStyle = '#130b2e';
    ctx.beginPath();
    ctx.arc(bossObj.x, bossObj.y, 20, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = '#ff0055';
    ctx.beginPath();
    ctx.arc(bossObj.x, bossObj.y, 10 + Math.sin(frame * 0.2) * 3, 0, 6.28);
ctx.fill();
}
ctx.restore();
};
var _prevRenderMenusBoss = renderMenus;
renderMenus = function() {
_prevRenderMenusBoss();
updateFinalBossButton();
};
updateFinalBossButton();
// =========================================================================
// EXPANSION PART 2: HOLOGRAPHIC GHOST REPLAYS & DAILY CHALLENGE MODE
// =========================================================================
var savedGhosts = JSON.parse(store.get('cr_ghosts', '{}'));
var currentGhostRec = [];
var activeGhostPlayback = null;
var isDailyMode = false;
var dailyBestDone = store.get('cr_daily_date', '') === new Date().toISOString().slice(0, 10);
// 1. Add "📅 DAILY CHALLENGE" Button to Singleplayer Top Bar
var dailyBtn = document.createElement('button');
dailyBtn.type = 'button';
dailyBtn.className = 'btn-hard';
dailyBtn.id = 'dailyChallengeBtn';
dailyBtn.style.cssText = 'border:1px solid #ffd700;background:#2b1c0d;color:#ffd700;';
spHeaderRow.insertBefore(dailyBtn, spHeaderRow.children[0]);
function updateDailyButtonUI() {
  var todayStr = new Date().toISOString().slice(0, 10);
  dailyBestDone = store.get('cr_daily_date', '') === todayStr;
  dailyBtn.textContent = dailyBestDone ? '📅 DAILY (✓ +150🪙 DONE)' : '📅 DAILY CHALLENGE (+150🪙)';
}
updateDailyButtonUI();
function getDailySeedAndMods() {
  var today = new Date().toISOString().slice(0, 10);
  var hash = 0;
  for (var i = 0; i < today.length; i++) hash = ((hash << 5) - hash) + today.charCodeAt(i);
  hash = Math.abs(hash) + 1337;
  var modPool = [
    { id: 'lowg', name: '🌙 Low Gravity', desc: 'Moon-like floaty jumps' },
    { id: 'turbo', name: '⚡ Hyper Speed', desc: '1.35x horizontal movement speed' },
    { id: 'lava', name: '🔥 Rising Plasma', desc: 'Outclimb the rising plasma floor' },
    { id: 'meteors', name: '☄️ Meteor Storm', desc: 'Dodge falling cosmic meteors' },
    { id: 'sentinels', name: '⚔️ Sentinel Patrols', desc: 'Cyber guards patrolling platforms' }
  ];
  var m1 = modPool[hash % modPool.length];
  var m2 = modPool[(hash + 2) % modPool.length];
  return { today: today, seed: hash, mods: [m1, m2] };
}
var dailyActiveMods = [];
function startDailyChallenge(resetTimer) {
  var info = getDailySeedAndMods();
  dailyActiveMods = info.mods.map(function(m) { return m.id; });
  isDailyMode = true;
  mode = 'DAILY';
  isFullCamp = false;
  if (resetTimer) {
    deaths = 0;
    runStart = performance.now();
    elapsed = 0;
  }
  lvlStart = performance.now();
  buildCustomRaceTrack('HARD', info.seed, 420);
  isPrestigeMode = false;     // Keeps Double-Jump enabled!
  isPrestige2Mode = true;     // Allows Cosmic Meteors, Sentinels & Rising Lava
  gravFlipped = false;
  activeLasers = []; activePads = []; activePortals = [];
  activeSwitches = []; activeDoors = []; activeGravZones = [];
  activePhasePlats = []; activeTurrets = []; turretBullets = [];
  activeFlippers = []; activeDashCrystals = []; activeSlowZones = [];
  activeGrapples = []; activeWarpRings = []; activeMeteors = [];
  meteorSpawners = []; activeSentinels = [];
  activeLava = dailyActiveMods.includes('lava') ? { y: 470, spd: 0.22 } : null;
  if (dailyActiveMods.includes('meteors')) {
    meteorSpawners.push({ x1: 250, x2: 7200, rate: 52, timer: 20 });
  }
  if (dailyActiveMods.includes('sentinels')) {
    for (var i = 2; i < plats.length - 1; i += 3) {
      var pl = plats[i];
      if (pl.w >= 110) {
        activeSentinels.push({
          x: pl.x + pl.w - 35, y: pl.y - 46, w: 28, h: 46,
          minX: pl.x + 6, maxX: pl.x + pl.w - 32, dir: -1, walk: 0, state: 'PATROL', timer: 0
        });
      }
    }
  }
  p.x = 60; p.y = 260; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  camX = 0; keys = {};
  hud.textContent = '📅 DAILY [' + info.mods[0].name + ' + ' + info.mods[1].name + '] | DEATHS: ' + deaths;
  homeScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  state = 'PLAY';
}
dailyBtn.onclick = function() {
  startDailyChallenge(true);
};
// Handle Death & Retry cleanly in Daily Mode without freezing
var _prevDieDaily = die;
die = function() {
  if (mode === 'DAILY') {
    deaths++;
    playSfx('die');
    spawnParts(p.x + 14, p.y + 23, '#ff0055', 20);
    startDailyChallenge(false);
    return;
  }
  _prevDieDaily();
};
var _prevRetryDaily = document.getElementById('retryBtn').onclick;
document.getElementById('retryBtn').onclick = function() {
  if (mode === 'DAILY' || isDailyMode) {
    startDailyChallenge(true);
    return;
  }
  _prevRetryDaily();
};
// 2. Self-Syncing Holographic Ghost Replay System
var ghostTrackedLvl = -99;
var ghostAttemptStart = 0;
function resetGhostAttempt(lvlIdx) {
  ghostTrackedLvl = lvlIdx;
  ghostAttemptStart = performance.now();
  currentGhostRec = [];
  activeGhostPlayback = (lvlIdx >= 0 && savedGhosts[lvlIdx]) ? savedGhosts[lvlIdx] : null;
}
var _prevDieGhost = die;
die = function() {
  _prevDieGhost();
  if (mode === 'CAMPAIGN' && !isDailyMode) {
    resetGhostAttempt(curLvl);
  }
};
var _prevUpdateGhost = update;
update = function() {
  var prevLvl = curLvl;
  var prevState = state;
  var prevBestMs = (prevLvl >= 0 && lvlTimes[prevLvl]) ? lvlTimes[prevLvl] : Infinity;
  if (state === 'PLAY' && isDailyMode) {
    if (dailyActiveMods.includes('lowg') && !p.ground) p.vy -= 0.26;
    if (dailyActiveMods.includes('turbo') && Math.abs(p.vx) > 0.5) p.x += p.dir * 1.8;
  }
  // Detect fresh level start or level switch automatically
  if (state === 'PLAY' && mode === 'CAMPAIGN' && !isDailyMode && curLvl !== ghostTrackedLvl) {
    resetGhostAttempt(curLvl);
  }
  _prevUpdateGhost();
  // Record every frame while playing
  if (state === 'PLAY' && mode === 'CAMPAIGN' && !isDailyMode && curLvl >= 0) {
    currentGhostRec.push([Math.round(p.x), Math.round(p.y), p.dir, p.ground ? 1 : 0]);
  }
  // Save PB Ghost when level is cleared
  if (mode === 'CAMPAIGN' && !isDailyMode && prevLvl >= 0 && (curLvl > prevLvl || (prevState === 'PLAY' && state === 'OVER'))) {
    var newBestMs = lvlTimes[prevLvl] || Infinity;
    if (currentGhostRec.length > 5 && (!savedGhosts[prevLvl] || newBestMs <= prevBestMs)) {
      savedGhosts[prevLvl] = { skinIdx: eqSkin, frames: currentGhostRec.slice(0, 5000) };
      try { store.set('cr_ghosts', JSON.stringify(savedGhosts)); } catch (e) {}
      showToast('👻 PERSONAL BEST GHOST SAVED!');
    }
    resetGhostAttempt(curLvl);
  }
 if (state === 'PLAY' && mode === 'DAILY') {
    timerDisplay.textContent = '📅 ' + fmtTime(elapsed);
    if (goal && hit(p, goal)) {
      playSfx('win');
      spawnParts(goal.x + 20, goal.y + 35, '#00ff88', 25);
      state = 'OVER';
      document.getElementById('endStats').innerHTML =
        'Daily Time: <b>' + fmtTime(elapsed) + '</b> | Deaths: <b>' + deaths + '</b>';
      endScreen.classList.remove('hidden');
    }
  }
  if (isDailyMode && prevState === 'PLAY' && state === 'OVER') {
    isDailyMode = false;
    var todayStr = new Date().toISOString().slice(0, 10);
    if (store.get('cr_daily_date', '') !== todayStr) {
      store.set('cr_daily_date', todayStr);
      addCoins(150);
      showToast('📅 DAILY CHALLENGE CLEARED! +150 🪙');
    }
    document.getElementById('endTitle').textContent = '📅 DAILY CHALLENGE COMPLETE!';
    updateDailyButtonUI();
  }
};
// Reset ghost tracking whenever returning Home so replaying the same level starts fresh
var _prevShowHomeGhost = showHome;
showHome = function() {
  ghostTrackedLvl = -99;
  _prevShowHomeGhost();
};
document.getElementById('homeBtn').onclick = showHome;
document.getElementById('endHomeBtn').onclick = showHome;
// 3. Render Translucent Holographic Ghost Runner (Fixed Array Coordinates)
var _prevDrawGhost = draw;
draw = function() {
  _prevDrawGhost();
  if (state === 'PLAY' && mode === 'CAMPAIGN' && !isDailyMode && activeGhostPlayback && activeGhostPlayback.frames) {
    var gIdx = Math.min(currentGhostRec.length, activeGhostPlayback.frames.length - 1);
    var gf = activeGhostPlayback.frames[gIdx];
    if (gf && gf.length >= 4) {
      var gx = gf.at(0);
      var gy = gf.at(1);
      var gdir = gf.at(2);
      var gground = gf.at(3) === 1;
        ctx.save();
      ctx.translate(-camX, -camY);
      ctx.globalAlpha = 0.45;
      var gSkin = skins.at(activeGhostPlayback.skinIdx || 0) || skins.at(0);
      drawRunner(ctx, gSkin, gx, gy, gdir, frame * 0.25, gground, '👻 PB GHOST');
      ctx.restore();
    }
  }
};
// =========================================================================
// EXPANSION PART 3 (FIXED): CUSTOM LEVEL BUILDER & SHARE CODES
// =========================================================================
(function() {
  var isCustomLevelPlay = false;
  // 1. Add "🧱 LEVEL BUILDER" Button to Home Screen Main Stack
  var openBuilderBtn = document.createElement('button');
  openBuilderBtn.type = 'button';
  openBuilderBtn.className = 'btn-hard mc-btn';
  openBuilderBtn.style.cssText = 'background:#9b5de5;color:#fff;border:1px solid #e0aaff;';
  openBuilderBtn.textContent = '🧱 LEVEL BUILDER';
  document.getElementById('homeMain').appendChild(openBuilderBtn);
  // 2. Create Level Builder Panel
  var panelBuilder = document.createElement('div');
  panelBuilder.className = 'tab-panel hidden';
  panelBuilder.id = 'panelBuilder';
  panelBuilder.innerHTML =
    '<div class="mode-row" style="justify-content:space-between;width:100%;">' +
      '<button type="button" class="btn-home" id="backFromBuilder">← BACK</button>' +
      '<span class="sec-title" style="font-size:11px;color:#e0aaff;">🧱 Level Builder (Click to Place • Right-Click to Erase)</span>' +
      '<div style="display:flex;gap:4px;">' +
        '<button type="button" class="btn-easy" id="bldPlayBtn" style="padding:4px 10px;font-size:11px;">▶ TEST PLAY</button>' +
        '<button type="button" class="btn-imp" id="bldClearBtn" style="padding:4px 8px;font-size:11px;">🗑️ CLEAR</button>' +
      '</div>' +
    '</div>' +
    '<div class="mode-row" id="bldToolRow">' +
      '<button type="button" class="opt-btn selected" data-tool="plat">🟦 Platform</button>' +
      '<button type="button" class="opt-btn" data-tool="spike">🔺 Spike</button>' +
      '<button type="button" class="opt-btn" data-tool="drone">🟡 Drone</button>' +
      '<button type="button" class="opt-btn" data-tool="crystal">⚡ Crystal</button>' +
      '<button type="button" class="opt-btn" data-tool="flip">🔄 Flip</button>' +
      '<button type="button" class="opt-btn" data-tool="grapple">🧲 Grapple</button>' +
      '<button type="button" class="opt-btn" data-tool="sentinel">⚔️ Sentinel</button>' +
      '<button type="button" class="opt-btn" data-tool="goal">🟩 Goal</button>' +
    '</div>' +
    '<canvas id="builderCanvas" width="800" height="220" style="width:100%;height:220px;background:#0a0b16;border:1px solid #9b5de5;border-radius:8px;cursor:crosshair;"></canvas>' +
    '<div class="mode-row" style="width:100%;">' +
      '<button type="button" class="btn-home" id="bldScrollL">◀ SCROLL</button>' +
      '<button type="button" class="btn-home" id="bldScrollR">SCROLL ▶</button>' +
      '<button type="button" class="btn-play" id="bldExportBtn">📤 COPY CODE</button>' +
      '<button type="button" class="btn-code" id="bldImportBtn">📥 LOAD CODE</button>' +
    '</div>';
  document.getElementById('homeScreen').appendChild(panelBuilder);
  var bldCanvas = document.getElementById('builderCanvas');
  var bCtx = bldCanvas.getContext('2d');
  var bldTool = 'plat';
  var bldScrollX = 0;
  var customLevelData = {
    plats: [{ x: 0, y: 340, w: 220, h: 100 }],
    spikes: [],
    drones: [],
    crystals: [],
    flippers: [],
  grapples: [], 
sentinels: [], 
goal: { x: 700, y: 270, w: 40, h: 70 } };
  // Tool selection
  panelBuilder.querySelectorAll('#bldToolRow .opt-btn').forEach(function(btn) {
    btn.onclick = function() {
      bldTool = btn.getAttribute('data-tool');
      panelBuilder.querySelectorAll('#bldToolRow .opt-btn').forEach(function(b) { b.classList.remove('selected'); });
      btn.classList.add('selected');
    };
  });
  document.getElementById('bldScrollL').onclick = function() {
    bldScrollX = Math.max(0, bldScrollX - 240);
    drawBuilderPreview();
  };
  document.getElementById('bldScrollR').onclick = function() {
    bldScrollX += 240;
    drawBuilderPreview();
  };
  document.getElementById('bldClearBtn').onclick = function() {
    customLevelData = {
      plats: [{ x: 0, y: 340, w: 220, h: 100 }],
      spikes: [], drones: [], crystals: [], flippers: [], grapples: [], sentinels: [],
      goal: { x: 900, y: 270, w: 40, h: 70 }
    };
    bldScrollX = 0;
    drawBuilderPreview();
  };
  // Accurate Grid Placement & Right-Click Eraser
  bldCanvas.addEventListener('contextmenu', function(e) { e.preventDefault(); });
  bldCanvas.addEventListener('mousedown', function(e) {
    var rect = bldCanvas.getBoundingClientRect();
    var relX = (e.clientX - rect.left) / rect.width;
    var relY = (e.clientY - rect.top) / rect.height;
    var gx = Math.floor((relX * 800 + bldScrollX) / 20) * 20;
    var gy = Math.floor((relY * 440) / 20) * 20;
    if (e.button === 2) {
      customLevelData.plats = customLevelData.plats.filter(function(pl, idx) {
        return idx === 0 || !(gx >= pl.x && gx <= pl.x + pl.w && gy >= pl.y && gy <= pl.y + pl.h + 10);
      });
      customLevelData.spikes = customLevelData.spikes.filter(function(s) { return Math.hypot((s.x + 20) - gx, (s.y + 10) - gy) > 35; });
      customLevelData.drones = customLevelData.drones.filter(function(d) { return Math.hypot(d.x - gx, d.y - gy) > 35; });
      customLevelData.crystals = customLevelData.crystals.filter(function(c) { return Math.hypot(c.x - gx, c.y - gy) > 35; });
      customLevelData.flippers = customLevelData.flippers.filter(function(f) { return Math.hypot(f.x - gx, f.y - gy) > 35; });
      customLevelData.grapples = customLevelData.grapples.filter(function(g) { return Math.hypot(g.x - gx, g.y - gy) > 35; });
      customLevelData.sentinels = customLevelData.sentinels.filter(function(sb) { return Math.hypot((sb.x + 14) - gx, (sb.y + 23) - gy) > 45; });
    } else {
      if (bldTool === 'plat') {
        customLevelData.plats.push({ x: gx, y: gy, w: 120, h: 20 });
      } else if (bldTool === 'spike') {
        customLevelData.spikes.push({ x: gx, y: gy - 20, w: 40, h: 20 });
      } else if (bldTool === 'drone') {
        customLevelData.drones.push({ x: gx, y: gy, min: Math.max(0, gx - 80), max: gx + 80, spd: 3.2 });
      } else if (bldTool === 'crystal') {
        customLevelData.crystals.push({ x: gx, y: gy, r: 13, cd: 0 });
      } else if (bldTool === 'flip') {
        customLevelData.flippers.push({ x: gx, y: gy, r: 14, toFlip: customLevelData.flippers.length % 2 === 0 });
      } else if (bldTool === 'grapple') {
        customLevelData.grapples.push({ x: gx, y: gy, range: 145 });
      } else if (bldTool === 'sentinel') {
        customLevelData.sentinels.push({ x: gx - 14, y: gy - 46, w: 28, h: 46, minX: Math.max(0, gx - 90), maxX: gx + 90, dir: -1, walk: 0, state: 'PATROL', timer: 0 });
   } else if (bldTool === 'goal') {
        customLevelData.goal = { x: gx, y: Math.max(0, gy - 70), w: 40, h: 70 };
      }
    }
    drawBuilderPreview();
  });
  function drawBuilderPreview() {
    bCtx.clearRect(0, 0, 800, 220);
    bCtx.save();
    bCtx.scale(1, 0.5);
    bCtx.translate(-bldScrollX, 0);
    // Grid lines
    bCtx.strokeStyle = 'rgba(255,255,255,0.07)';
    bCtx.lineWidth = 1;
    for (var x = bldScrollX; x < bldScrollX + 820; x += 40) {
      bCtx.beginPath(); bCtx.moveTo(x, 0); bCtx.lineTo(x, 440); bCtx.stroke();
    }
    for (var y = 0; y < 440; y += 40) {
      bCtx.beginPath(); bCtx.moveTo(bldScrollX, y); bCtx.lineTo(bldScrollX + 820, y); bCtx.stroke();
    }
    // Spawn marker
    bCtx.fillStyle = '#00ff88';
    bCtx.fillRect(60, 294, 28, 46);
    // Platforms
    bCtx.fillStyle = '#16182e';
    bCtx.strokeStyle = '#00f3ff';
    bCtx.lineWidth = 2;
    customLevelData.plats.forEach(function(pl) {
      bCtx.fillRect(pl.x, pl.y, pl.w, pl.h);
      bCtx.strokeRect(pl.x, pl.y, pl.w, pl.h);
    });
    // Spikes
    bCtx.fillStyle = '#ff0055';
    customLevelData.spikes.forEach(function(s) {
      bCtx.beginPath();
      bCtx.moveTo(s.x, s.y + s.h);
      bCtx.lineTo(s.x + 10, s.y);
      bCtx.lineTo(s.x + 20, s.y + s.h);
      bCtx.lineTo(s.x + 30, s.y);
      bCtx.lineTo(s.x + 40, s.y + s.h);
      bCtx.fill();
    });
    // Drones
    bCtx.fillStyle = '#ffbe0b';
    customLevelData.drones.forEach(function(d) {
      bCtx.beginPath(); bCtx.arc(d.x, d.y, 12, 0, 6.28); bCtx.fill();
    });
    // Crystals, Flippers & Grapples
    bCtx.fillStyle = '#00f3ff';
    customLevelData.crystals.forEach(function(c) {
      bCtx.beginPath(); bCtx.arc(c.x, c.y, 12, 0, 6.28); bCtx.fill();
    });
    customLevelData.flippers.forEach(function(f) {
      bCtx.fillStyle = f.toFlip ? '#f15bb5' : '#00ff88';
      bCtx.beginPath(); bCtx.arc(f.x, f.y, 14, 0, 6.28); bCtx.fill();
    });
    bCtx.fillStyle = '#3a86ff';
    (customLevelData.grapples || []).forEach(function(g) {
      bCtx.beginPath(); bCtx.arc(g.x, g.y, 12, 0, 6.28); bCtx.fill();
    });
    // Sentinels
    bCtx.fillStyle = '#ff0055';
    customLevelData.sentinels.forEach(function(sb) {
      bCtx.fillRect(sb.x, sb.y, 28, 46);
    });
    // Goal
    if (customLevelData.goal) {
      bCtx.fillStyle = 'rgba(0,255,136,0.4)';
      bCtx.strokeStyle = '#00ff88';
      bCtx.fillRect(customLevelData.goal.x, customLevelData.goal.y, 40, 70);
      bCtx.strokeRect(customLevelData.goal.x, customLevelData.goal.y, 40, 70);
    }
    bCtx.restore();
  }
  // Safe Custom Level Launcher & Respawn Handler
  function playCustomBuiltLevel() {
    mode = 'CUSTOM_PLAY';
    isCustomLevelPlay = true;
    isFullCamp = false;
    isPrestigeMode = false;
    isPrestige2Mode = true;
    gravFlipped = false;
    runStart = performance.now();
    lvlStart = performance.now();
    elapsed = 0;
    plats = JSON.parse(JSON.stringify(customLevelData.plats));
    spikes = JSON.parse(JSON.stringify(customLevelData.spikes));
    drones = JSON.parse(JSON.stringify(customLevelData.drones));
    goal = { ...customLevelData.goal };
    activeLasers = []; activePads = []; activePortals = [];
    activeSwitches = []; activeDoors = []; activeGravZones = [];
    activePhasePlats = []; activeTurrets = []; turretBullets = [];
activeSlowZones = []; activeWarpRings = [];
activeMeteors = []; meteorSpawners = []; activeLava = null;
activeDashCrystals = JSON.parse(JSON.stringify(customLevelData.crystals || []));
activeFlippers = JSON.parse(JSON.stringify(customLevelData.flippers || []));
activeGrapples = JSON.parse(JSON.stringify(customLevelData.grapples || []));
activeSentinels = JSON.parse(JSON.stringify(customLevelData.sentinels || []));
p.x = 60; p.y = 260; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
camX = 0; keys = {};
hud.textContent = '🧱 CUSTOM LEVEL TEST | PRESS ESC FOR EDITOR';
homeScreen.classList.add('hidden');
endScreen.classList.add('hidden');
state = 'PLAY';
}
// Prevent die() or Goal Portal from crashing on CUSTOM_PLAY
var _prevDieBuilder = die;
die = function() {
if (mode === 'CUSTOM_PLAY') {
playSfx('die');
spawnParts(p.x + 14, p.y + 23, '#ff0055', 20);
playCustomBuiltLevel();
return;
}
_prevDieBuilder();
};
var _prevUpdateBuilder = update;
update = function() {
_prevUpdateBuilder();
if (state === 'PLAY' && mode === 'CUSTOM_PLAY') {
timerDisplay.textContent = '🧱 ' + fmtTime(elapsed);
if (goal && hit(p, goal)) {
playSfx('win');
spawnParts(goal.x + 20, goal.y + 35, '#00ff88', 25);
state = 'OVER';
document.getElementById('endTitle').textContent = '🧱 CUSTOM LEVEL CLEARED!';
document.getElementById('endTitle').style.color = '#00ff88';
document.getElementById('endStats').innerHTML = 'Clear Time: ' + fmtTime(elapsed) + '';
endScreen.classList.remove('hidden');
}
}
};
  var _prevDrawBuilder = draw;
  draw = function() {
    _prevDrawBuilder();
     if (state === 'PLAY' && (mode === 'CUSTOM_PLAY' || mode === 'DAILY') && goal) {
      ctx.save();
      ctx.translate(-camX, -camY);
      ctx.fillStyle = 'rgba(0,255,136,0.25)';
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 3;
      ctx.fillRect(goal.x, goal.y, goal.w, goal.h);
      ctx.strokeRect(goal.x, goal.y, goal.w, goal.h);
      ctx.restore();
    }
  };
var _prevRetryBuilder = document.getElementById('retryBtn').onclick;
document.getElementById('retryBtn').onclick = function() {
if (mode === 'CUSTOM_PLAY') { playCustomBuiltLevel(); return; }
_prevRetryBuilder();
};
document.getElementById('bldPlayBtn').onclick = playCustomBuiltLevel;
// Export & Import Share Codes
document.getElementById('bldExportBtn').onclick = function() {
var code = 'LVL1-' + btoa(JSON.stringify(customLevelData));
try { navigator.clipboard.writeText(code); } catch (e) {}
prompt('Copy your Level Share Code:', code);
showToast('✓ LEVEL CODE COPIED!');
};
document.getElementById('bldImportBtn').onclick = function() {
var code = prompt('Paste a Level Share Code (LVL1-...):');
if (!code || !code.trim().startsWith('LVL1-')) { if (code !== null) showToast('❌ INVALID LEVEL CODE'); return; }
try {
var parsed = JSON.parse(atob(code.trim().slice(5)));
if (parsed && Array.isArray(parsed.plats) && parsed.goal) {
customLevelData = parsed;
bldScrollX = 0;
drawBuilderPreview();
showToast('✓ CUSTOM LEVEL LOADED!');
}
} catch (e) {
showToast('❌ CORRUPTED LEVEL CODE');
}
};
// Hook into Home Layer Navigation
var _prevLayerBuilder = openHomeLayer;
openHomeLayer = function(layerId) {
_prevLayerBuilder(layerId);
panelBuilder.classList.toggle('hidden', layerId !== 'panelBuilder');
if (layerId === 'panelBuilder') drawBuilderPreview();
};
openBuilderBtn.onclick = function() { openHomeLayer('panelBuilder'); };
document.getElementById('backFromBuilder').onclick = function() { openHomeLayer('homeMain'); };
})();
// =========================================================================
// PVP CYBER BATTLE ARENA (PART 1 OF 2 — UI, ARENA SETUP & CONTROLS)
// =========================================================================
var pvpFighters = [];
var pvpProjectiles = [];
var pvpPickups = [];
var pvpShootCd = 0;
var pvpPlayerHp = 100;
var pvpPlayerStocks = 3;
var pvpInvuln = 0;
var pvpRapidTimer = 0;
// 1. Add "⚔️ START PVP BATTLE ARENA" Button to Multiplayer Panel
var racePanel = document.getElementById('panelRace');
var pvpLaunchRow = document.createElement('div');
pvpLaunchRow.className = 'mode-row';
pvpLaunchRow.style.cssText = 'width:100%;margin-top:2px;';
pvpLaunchRow.innerHTML =
  '<button type="button" class="btn-imp" id="startPvpBtn" style="padding:8px 18px;font-size:13px;border:2px solid #ffd700;box-shadow:0 0 14px rgba(255,0,85,0.45);">' +
    '⚔️ START PVP BATTLE ARENA (100 HP • 3 LIVES)' +
  '</button>';
racePanel.insertBefore(pvpLaunchRow, racePanel.children[3]);
// 2. Add Mobile Touch Attack Button
var touchBarEl = document.querySelector('.touch-bar');
var touchAtkBtn = document.createElement('button');
touchAtkBtn.type = 'button';
touchAtkBtn.className = 'touch-btn hidden';
touchAtkBtn.id = 'touchAtk';
touchAtkBtn.style.cssText = 'border-color:#ff0055;color:#ff0055;';
touchAtkBtn.textContent = '🔥 BLAST (F)';
if (touchBarEl) {
  touchBarEl.appendChild(touchAtkBtn);
  touchAtkBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    firePvpBlast();
  }, { passive: false });
}
window.addEventListener('keydown', function(e) {
  if (state === 'PLAY' && mode === 'PVP' && !e.repeat) {
    if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyJ' || e.code === 'KeyK') {
      firePvpBlast();
    }
  }
});
function firePvpBlast() {
  if (state !== 'PLAY' || mode !== 'PVP' || pvpShootCd > 0) return;
  pvpShootCd = pvpRapidTimer > 0 ? 10 : 22;
  playSfx('jump');
  var bx = p.dir === 1 ? p.x + p.w + 4 : p.x - 14;
  var by = p.y + 18;
  pvpProjectiles.push({
    owner: 'PLAYER',
    ownerName: username,
    x: bx, y: by, w: 14, h: 6,
    vx: p.dir * 10.5,
    col: '#00f3ff'
  });
  if (raceOpp === 'PARTY') {
    broadcastParty({ type: 'PVP_SHOT', id: peer ? peer.id : 'host', name: username, x: bx, y: by, vx: p.dir * 10.5 });
  }
}
// 3. Launch & Build the Multi-Tiered PvP Arena
function launchPvpMatch() {
  if (raceOpp === 'PARTY') {
    if (!isHost || !partyCode) { showToast('CREATE A PARTY OR WAIT FOR HOST!'); return; }
    broadcastParty({ type: 'PVP_START' });
  }
  startPvpArena();
}
function startPvpArena() {
  mode = 'PVP';
  isPrestigeMode = false;
  isPrestige2Mode = false;
  gravFlipped = false;
  deaths = 0;
  runStart = performance.now();
  elapsed = 0;
  camX = 0;
  camY = 0;
  keys = {};
  spikes = []; drones = []; goal = null;
  activeLasers = []; activePads = []; activePortals = [];
  activeSwitches = []; activeDoors = []; activeGravZones = [];
  activePhasePlats = []; activeTurrets = []; turretBullets = [];
  activeFlippers = []; activeDashCrystals = []; activeSlowZones = [];
  activeGrapples = []; activeWarpRings = []; activeMeteors = [];
  meteorSpawners = []; activeSentinels = []; activeLava = null;
  plats = [
    { x: 40, y: 385, w: 780, h: 35 },
    { x: 75, y: 285, w: 190, h: 18 },
    { x: 595, y: 285, w: 190, h: 18 },
    { x: 335, y: 245, w: 190, h: 18, type: 'move', my: 245, mh: 45, spd: 1.4 },
    { x: 165, y: 165, w: 150, h: 18 },
    { x: 545, y: 165, w: 150, h: 18 }
  ];
  pvpPlayerHp = 100;
  pvpPlayerStocks = 3;
  pvpInvuln = 60;
  pvpShootCd = 0;
  pvpRapidTimer = 0;
  pvpProjectiles = [];
  pvpPickups = [];
  p.x = 110; p.y = 320; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  pvpFighters = [];
  if (raceOpp === 'BOT') {
    var spawnSpots = [
      { x: 710, y: 320, dir: -1 },
      { x: 130, y: 220, dir: 1 },
      { x: 660, y: 220, dir: -1 },
      { x: 415, y: 170, dir: 1 }
    ];
    var botSkins = Array.of(1, 2, 4, 8);
    for (var i = 1; i < raceCount; i++) {
      var sp = spawnSpots[(i - 1) % spawnSpots.length];
      pvpFighters.push({
        id: 'bot_' + i,
        name: botSkill + ' DUELIST ' + i,
        x: sp.x, y: sp.y, w: 28, h: 46,
        vx: 0, vy: 0, jumps: 2, ground: false,
        dir: sp.dir, walk: 0,
        hp: 100, stocks: 3, invuln: 45, shootCd: 35 + i * 15,
        skinIdx: botSkins[(i - 1) % botSkins.length]
      });
    }
  } else {
    Object.keys(partyPeers).forEach(function(pid, idx) {
      var peerObj = partyPeers[pid];
      pvpFighters.push({
        id: pid,
        name: peerObj.name || ('P' + (idx + 2)),
        x: 710 - idx * 80, y: 320, w: 28, h: 46,
        dir: -1, walk: 0, ground: true,
        hp: 100, stocks: 3, invuln: 45,
        skinIdx: peerObj.skinIdx || 1
      });
    });
  }
  if (touchAtkBtn) touchAtkBtn.classList.remove('hidden');
  homeScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  state = 'PLAY';
  showToast('⚔️ PVP BATTLE! PRESS [F] OR [SHIFT] TO BLAST!');
}
document.getElementById('startPvpBtn').onclick = launchPvpMatch;
var _prevJoinPvp = document.getElementById('joinPartyBtn').onclick;
document.getElementById('joinPartyBtn').onclick = function() {
  _prevJoinPvp();
  setTimeout(function() {
    if (hostConn) {
      hostConn.on('data', function(data) {
        if (data.type === 'PVP_START') startPvpArena();
        else if (data.type === 'PVP_SHOT' && mode === 'PVP') {
          pvpProjectiles.push({ owner: data.id, ownerName: data.name, x: data.x, y: data.y, w: 14, h: 6, vx: data.vx, col: '#ff0055' });
        }
      });
    }
  }, 300);
};
// =========================================================================
// PVP CYBER BATTLE ARENA (PART 2 OF 2 — COMBAT LOOP, AI & RENDERING)
// =========================================================================
function damagePlayer(dmg, attackerName) {
  if (pvpInvuln > 0 || state !== 'PLAY') return;
  pvpPlayerHp = Math.max(0, pvpPlayerHp - dmg);
  pvpInvuln = 35;
  playSfx('die');
  spawnParts(p.x + 14, p.y + 23, '#ff0055', 16);
  if (pvpPlayerHp <= 0) {
    pvpPlayerStocks--;
    if (pvpPlayerStocks <= 0) {
      state = 'OVER';
      if (touchAtkBtn) touchAtkBtn.classList.add('hidden');
      document.getElementById('endTitle').textContent = '💀 ELIMINATED IN PVP!';
      document.getElementById('endTitle').style.color = '#ff0055';
      document.getElementById('endStats').innerHTML =
        'Eliminated by: <b>' + (attackerName || 'Arena Hazard') + '</b><br>Survival Time: <b>' + fmtTime(elapsed) + '</b>';
      endScreen.classList.remove('hidden');
    } else {
      pvpPlayerHp = 100;
      pvpInvuln = 90;
      p.x = 415; p.y = 120; p.vx = 0; p.vy = 0; p.jumps = 2;
      showToast('💥 KO! ' + pvpPlayerStocks + ' LIVES LEFT!');
    }
  }
}
function finishPvpVictory() {
  if (state === 'OVER') return;
  state = 'OVER';
  if (touchAtkBtn) touchAtkBtn.classList.add('hidden');
  playSfx('win');
  addCoins(120);
  document.getElementById('endTitle').textContent = '🏆 PVP ARENA CHAMPION!';
  document.getElementById('endTitle').style.color = '#00ff88';
  document.getElementById('endStats').innerHTML =
    'You defeated all challengers in the Cyber Arena!<br>' +
    'Match Time: <b>' + fmtTime(elapsed) + '</b> | Reward: <b>+120 🪙</b>';
  endScreen.classList.remove('hidden');
}
function damageFighter(f, dmg) {
  f.hp = Math.max(0, f.hp - dmg);
  f.invuln = 22;
  playSfx('crumble');
  spawnParts(f.x + 14, f.y + 23, '#ffbe0b', 14);
  if (f.hp <= 0) {
    f.stocks--;
    if (f.stocks > 0) {
      f.hp = 100;
      f.invuln = 75;
      f.x = 420; f.y = 100; f.vy = 0;
      showToast('💥 ' + f.name + ' KO\'D! (' + f.stocks + ' LIVES LEFT)');
    } else {
      showToast('☠️ ' + f.name + ' ELIMINATED!');
    }
  }
}
var _prevUpdatePvp = update;
update = function() {
  _prevUpdatePvp();
  if (state !== 'PLAY' || mode !== 'PVP') return;
  camX = 0;
  camY = 0;
  if (p.x < 0) p.x = 0;
  if (p.x + p.w > 860) p.x = 860 - p.w;
  if (pvpShootCd > 0) pvpShootCd--;
  if (pvpInvuln > 0) pvpInvuln--;
  if (pvpRapidTimer > 0) pvpRapidTimer--;
  timerDisplay.textContent = '❤️ ' + pvpPlayerHp + ' HP (' + '★'.repeat(pvpPlayerStocks) + ')';
  var aliveRivals = pvpFighters.filter(function(f) { return f.stocks > 0; });
  hud.textContent = '⚔️ PVP ARENA | OPPONENTS LEFT: ' + aliveRivals.length + (pvpRapidTimer > 0 ? ' | ⚡ RAPID FIRE!' : '');
  if (p.y > 435) {
    p.x = 415; p.y = 120; p.vx = 0; p.vy = 0; p.jumps = 2;
    damagePlayer(25, 'Plasma Pit');
  }
  if (frame % 360 === 0 && pvpPickups.length < 2) {
    var pSpots = [{ x: 422, y: 195 }, { x: 230, y: 130 }, { x: 610, y: 130 }, { x: 422, y: 350 }];
    var spot = pSpots[Math.floor(Math.random() * pSpots.length)];
    pvpPickups.push({
      x: spot.x, y: spot.y, w: 18, h: 18,
      kind: Math.random() < 0.5 ? 'HEAL' : 'RAPID'
    });
  }
  for (var pk = pvpPickups.length - 1; pk >= 0; pk--) {
    var item = pvpPickups[pk];
    if (hit(p, item)) {
      playSfx('unlock');
      if (item.kind === 'HEAL') {
        pvpPlayerHp = Math.min(100, pvpPlayerHp + 40);
        showToast('💚 +40 HP RESTORED!');
      } else {
        pvpRapidTimer = 360;
        showToast('⚡ RAPID BLASTER OVERDRIVE!');
      }
      spawnParts(item.x + 9, item.y + 9, '#00ff88', 14);
      pvpPickups.splice(pk, 1);
    }
  }
  for (var i = 0; i < pvpFighters.length; i++) {
    var f = pvpFighters[i];
    if (f.stocks <= 0) continue;
    if (f.invuln > 0) f.invuln--;
    if (f.shootCd > 0) f.shootCd--;
    if (raceOpp === 'BOT') {
      var dx = p.x - f.x;
      var dy = p.y - f.y;
      f.dir = dx >= 0 ? 1 : -1;
      var moveSpd = botSkill === 'BAD' ? 2.6 : (botSkill === 'GOOD' ? 3.8 : 4.8);
      if (Math.abs(dx) > 130) {
        f.vx = f.dir * moveSpd;
      } else if (Math.abs(dx) < 75) {
        f.vx = -f.dir * moveSpd * 0.8;
      } else {
        f.vx *= 0.8;
      }
      if (f.ground && (dy < -45 || Math.random() < 0.015)) {
        f.vy = -11.5; f.ground = false; f.jumps = 1;
      } else if (!f.ground && f.jumps === 1 && dy < -60 && f.vy > 0) {
        f.vy = -11.5; f.jumps = 0;
      }
      f.x = Math.max(10, Math.min(822, f.x + f.vx));
      f.vy = Math.min(14, f.vy + 0.62);
      f.y += f.vy;
      f.ground = false;
      for (var plIdx = 0; plIdx < plats.length; plIdx++) {
        var pl = plats[plIdx];
        if (hit(f, pl) && f.vy > 0 && (f.y + f.h - f.vy) <= pl.y + 14) {
          f.y = pl.y - f.h; f.vy = 0; f.ground = true; f.jumps = 2;
          if (pl.type === 'move') f.y += pl.dy;
        }
      }
      f.walk = (Math.abs(f.vx) > 0.4 && f.ground) ? f.walk + 0.26 : 0;
      if (f.y > 435) {
        f.x = 420; f.y = 120; f.vy = 0;
      }
      var fireRate = botSkill === 'BAD' ? 85 : (botSkill === 'GOOD' ? 52 : 30);
      if (f.shootCd <= 0 && Math.abs(dy) < 55) {
        f.shootCd = fireRate;
        pvpProjectiles.push({
          owner: f.id,
          ownerName: f.name,
          x: f.dir === 1 ? f.x + f.w + 4 : f.x - 14,
          y: f.y + 18, w: 14, h: 6,
          vx: f.dir * 9.5,
          col: '#ff0055'
        });
      }
    } else if (partyPeers[f.id]) {
      var pd = partyPeers[f.id];
      f.x = pd.x || f.x; f.y = pd.y || f.y;
      f.dir = pd.dir || 1; f.walk = pd.walk || 0; f.ground = pd.ground !== false;
    }
    if (p.vy > 1 && hit(p, f) && (p.y + p.h - p.vy) <= f.y + 18 && f.invuln === 0) {
      p.vy = -10.5;
      p.jumps = 1;
      damageFighter(f, 45);
    }
  }
  for (var b = pvpProjectiles.length - 1; b >= 0; b--) {
    var proj = pvpProjectiles[b];
    proj.x += proj.vx;
    var hitWall = false;
    for (var w = 0; w < plats.length; w++) {
      if (hit(proj, plats[w])) { hitWall = true; break; }
    }
    if (hitWall || proj.x < -20 || proj.x > 880) {
      spawnParts(proj.x, proj.y, proj.col, 5);
      pvpProjectiles.splice(b, 1);
      continue;
    }
    if (proj.owner !== 'PLAYER' && hit(proj, p)) {
      p.vx += proj.vx > 0 ? 5 : -5;
      damagePlayer(20, proj.ownerName);
      pvpProjectiles.splice(b, 1);
      continue;
    }
    if (proj.owner === 'PLAYER') {
      for (var j = 0; j < pvpFighters.length; j++) {
        var target = pvpFighters[j];
        if (target.stocks > 0 && target.invuln === 0 && hit(proj, target)) {
          target.x += proj.vx > 0 ? 14 : -14;
          damageFighter(target, 25);
          pvpProjectiles.splice(b, 1);
          break;
        }
      }
    }
  }
  if (aliveRivals.length === 0 && pvpFighters.length > 0) {
    finishPvpVictory();
  }
};
function drawPvpHpBar(x, y, hp, stocks, col) {
  ctx.fillStyle = '#090910';
  ctx.fillRect(x - 6, y, 40, 5);
  ctx.fillStyle = col;
  ctx.fillRect(x - 5, y + 1, Math.max(0, (hp / 100) * 38), 3);
  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('●'.repeat(stocks), x + 14, y - 2);
}
var _prevDrawPvp = draw;
draw = function() {
  _prevDrawPvp();
  if (state !== 'PLAY' || mode !== 'PVP') return;
  ctx.fillStyle = 'rgba(255, 0, 85, 0.35)';
  ctx.fillRect(0, 424, 860, 16);
  for (var pk = 0; pk < pvpPickups.length; pk++) {
    var it = pvpPickups[pk];
    var bob = Math.sin(frame * 0.14) * 3;
    ctx.fillStyle = it.kind === 'HEAL' ? '#00ff88' : '#ffbe0b';
    ctx.fillRect(it.x, it.y + bob, it.w, it.h);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
    ctx.strokeRect(it.x, it.y + bob, it.w, it.h);
  }
  drawPvpHpBar(p.x, p.y - 14, pvpPlayerHp, pvpPlayerStocks, '#00ff88');
  for (var i = 0; i < pvpFighters.length; i++) {
    var f = pvpFighters[i];
    if (f.stocks <= 0) continue;
    ctx.globalAlpha = f.invuln > 0 && frame % 4 < 2 ? 0.45 : 1;
    drawRunner(ctx, skins[f.skinIdx || 1], f.x, f.y, f.dir, f.walk, f.ground, f.name);
    ctx.globalAlpha = 1;
    drawPvpHpBar(f.x, f.y - 26, f.hp, f.stocks, '#ff0055');
  }
  for (var b = 0; b < pvpProjectiles.length; b++) {
    var proj = pvpProjectiles[b];
    ctx.fillStyle = proj.col;
    ctx.fillRect(proj.x, proj.y, proj.w, proj.h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(proj.x + 2, proj.y + 1.5, proj.w - 4, proj.h - 3);
  }
};
var _prevRetryPvp = document.getElementById('retryBtn').onclick;
document.getElementById('retryBtn').onclick = function() {
  if (mode === 'PVP') { launchPvpMatch(); return; }
  _prevRetryPvp();
};
var _prevShowHomePvp = showHome;
showHome = function() {
  if (touchAtkBtn) touchAtkBtn.classList.add('hidden');
  _prevShowHomePvp();
};
document.getElementById('homeBtn').onclick = showHome;
document.getElementById('endHomeBtn').onclick = showHome;
// =========================================================================
// PARTY LIVE CHAT & MILESTONE-UNLOCKED EMOTES
// =========================================================================
(function() {
  // 1. Inject Chat & Emote Tray inside #partyPanel
  var partyPanel = document.getElementById('partyPanel');
  if (partyPanel) {
    var chatWrap = document.createElement('div');
    chatWrap.style.cssText = 'margin-top:6px;border-top:1px solid #2d3159;padding-top:6px;display:flex;flex-direction:column;gap:5px;';
    chatWrap.innerHTML =
      '<div id="partyChatLog" style="height:56px;overflow-y:auto;background:#090910;border:1px solid #2d3159;border-radius:5px;padding:4px 6px;text-align:left;font-family:monospace;font-size:10px;display:flex;flex-direction:column;gap:2px;"></div>' +
      '<div class="mode-row" style="width:100%;">' +
        '<input type="text" id="partyChatInput" maxlength="60" placeholder="Party chat message..." style="flex:1;padding:4px 8px;border-radius:5px;border:1px solid #9b5de5;background:#090910;color:#fff;font-size:11px;">' +
        '<button type="button" class="btn-code" id="partyChatSendBtn" style="padding:4px 10px;font-size:11px;">SEND</button>' +
      '</div>' +
      '<div id="partyEmoteBar" class="mode-row" style="width:100%;gap:4px;"></div>';
    partyPanel.appendChild(chatWrap);
  }
  function renderEmoteButtons() {
    var bar = document.getElementById('partyEmoteBar');
    if (!bar) return;
    bar.innerHTML = '';
    milestoneEmotes.forEach(function(em, idx) {
      var un = isEmoteUnlocked(em);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';
      btn.style.cssText = 'padding:3px 7px;font-size:10px;' + (un ? 'border-color:#ffd700;color:#fff;' : 'opacity:0.45;');
      btn.textContent = un ? (em.icon + ' ' + em.label + ' [' + (idx + 1) + ']') : ('🔒 ' + em.reqText);
      btn.onclick = function() { triggerPartyEmote(em); };
      bar.appendChild(btn);
    });
  }
  function sendPartyChatMessage() {
    var inp = document.getElementById('partyChatInput');
    if (!inp) return;
    var msg = inp.value.trim();
    if (!msg) return;
    inp.value = '';
    appendPartyChat(username, msg, false);
    if (partyCode) {
      broadcastParty({ type: 'CHAT', name: username, text: msg });
    }
  }
  var sendBtn = document.getElementById('partyChatSendBtn');
  var chatInp = document.getElementById('partyChatInput');
  if (sendBtn) sendBtn.onclick = sendPartyChatMessage;
  if (chatInp) {
    chatInp.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') { e.preventDefault(); sendPartyChatMessage(); }
    });
  }
  // Hotkeys 1-6 trigger unlocked emotes anytime during gameplay!
  window.addEventListener('keydown', function(e) {
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
    if (state === 'PLAY' && !e.repeat && e.code.startsWith('Digit')) {
      var num = parseInt(e.code.replace('Digit', ''), 10) - 1;
      if (num >= 0 && num < milestoneEmotes.length) {
        triggerPartyEmote(milestoneEmotes[num]);
      }
    }
  });
  // Render Floating Emote Bubbles above runners in Race & PvP
  var _prevDrawEmotes = draw;
  draw = function() {
    _prevDrawEmotes();
    if (state !== 'PLAY') return;
    ctx.save();
    ctx.translate(-camX, -camY);
    // Player Emote Bubble
    var myId = peer ? peer.id : 'host';
    if (activeEmotes[myId] && activeEmotes[myId].timer > 0) {
      activeEmotes[myId].timer--;
      drawEmoteBubble(p.x + 14, p.y - 26, activeEmotes[myId].icon);
    }
    // Rival / Party Peer Emote Bubbles
    var allOpps = (mode === 'PVP' && typeof pvpFighters !== 'undefined') ? pvpFighters : rivals;
    if (Array.isArray(allOpps)) {
      for (var i = 0; i < allOpps.length; i++) {
        var rv = allOpps[i];
        if (rv.id && activeEmotes[rv.id] && activeEmotes[rv.id].timer > 0) {
          activeEmotes[rv.id].timer--;
          drawEmoteBubble(rv.x + 14, rv.y - 26, activeEmotes[rv.id].icon);
        }
      }
    }
    ctx.restore();
  };
  function drawEmoteBubble(cx, cy, text) {
    ctx.font = 'bold 11px monospace';
    var w = ctx.measureText(text).width + 14;
    ctx.fillStyle = 'rgba(20, 22, 41, 0.92)';
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 1.5;
    ctx.fillRect(cx - w / 2, cy - 16, w, 18);
    ctx.strokeRect(cx - w / 2, cy - 16, w, 18);
    ctx.fillStyle = '#ffd700';
    ctx.textAlign = 'center';
    ctx.fillText(text, cx, cy - 3);
  }
  var _prevRenderMenusEmote = renderMenus;
  renderMenus = function() {
    _prevRenderMenusEmote();
    renderEmoteButtons();
  };
  renderEmoteButtons();
})();
// =========================================================================
// ULTIMATE EXPANSION (PART 1 OF 2 — ARENAS, 4 WEAPONS, KATANA & ULTIMATE)
// =========================================================================
var pvpArenaMap = 'FOUNDRY'; // 'FOUNDRY' | 'SPACE' | 'MAGMA'
var pvpWeapon = 'RIFLE';     // 'RIFLE' | 'SHOTGUN' | 'RAIL' | 'SWORD'
var pvpUltCharge = 0;        // 0 to 100
var swordSlashTimer = 0;
var swordComboStep = 0;
var swordHitIds = [];
// 1. Add Arena & 4-Weapon Selector Bar to Multiplayer Panel
(function() {
  var pvpRow = document.getElementById('startPvpBtn') ? document.getElementById('startPvpBtn').parentNode : null;
  if (!pvpRow) return;
  var cfgRow = document.createElement('div');
  cfgRow.className = 'mode-row';
  cfgRow.style.cssText = 'width:100%;margin-top:4px;';
  cfgRow.innerHTML =
    '<span class="sec-title">Arena:</span>' +
    '<button type="button" class="opt-btn selected" data-map="FOUNDRY">🏭 FOUNDRY</button>' +
    '<button type="button" class="opt-btn" data-map="SPACE">🌌 ZERO-G</button>' +
    '<button type="button" class="opt-btn" data-map="MAGMA">🔥 MAGMA</button>' +
    '<span class="sec-title" style="margin-left:6px;">Weapon:</span>' +
    '<button type="button" class="opt-btn selected" data-wep="RIFLE">🔵 RIFLE</button>' +
    '<button type="button" class="opt-btn" data-wep="SHOTGUN">🟣 SHOTGUN</button>' +
    '<button type="button" class="opt-btn" data-wep="RAIL">🟡 RAILGUN</button>' +
    '<button type="button" class="opt-btn" data-wep="SWORD" style="border-color:#00ff88;color:#00ff88;">⚔️ KATANA</button>';
  pvpRow.parentNode.insertBefore(cfgRow, pvpRow.nextSibling);
  cfgRow.querySelectorAll('[data-map]').forEach(function(b) {
    b.onclick = function() {
      pvpArenaMap = b.getAttribute('data-map');
      cfgRow.querySelectorAll('[data-map]').forEach(function(x) { x.classList.remove('selected'); });
      b.classList.add('selected');
    };
  });
  cfgRow.querySelectorAll('[data-wep]').forEach(function(b) {
    b.onclick = function() {
      pvpWeapon = b.getAttribute('data-wep');
      cfgRow.querySelectorAll('[data-wep]').forEach(function(x) { x.classList.remove('selected'); });
      b.classList.add('selected');
    };
  });
})();
// 2. Enhance PvP Arena Builder with 3 Distinct Maps
var _baseStartPvp = startPvpArena;
startPvpArena = function() {
  _baseStartPvp();
  pvpUltCharge = 0;
  swordSlashTimer = 0;
  if (pvpArenaMap === 'SPACE') {
    plats = [
      { x: 60, y: 375, w: 220, h: 25 },
      { x: 580, y: 375, w: 220, h: 25 },
      { x: 320, y: 295, w: 220, h: 18 },
      { x: 110, y: 195, w: 170, h: 18 },
      { x: 580, y: 195, w: 170, h: 18 }
    ];
    activeGrapples = [{ x: 430, y: 175, range: 150 }];
    isPrestige2Mode = true;
    showToast('🌌 ZERO-G ARENA! LOW GRAVITY + CENTER GRAPPLE!');
  } else if (pvpArenaMap === 'MAGMA') {
    plats = [
      { x: 50, y: 365, w: 200, h: 25 },
      { x: 610, y: 365, w: 200, h: 25 },
      { x: 310, y: 280, w: 240, h: 18, type: 'move', mx: 260, mw: 100, spd: 2.0 },
      { x: 140, y: 185, w: 160, h: 18 },
      { x: 560, y: 185, w: 160, h: 18 }
    ];
    activeDashCrystals = [
      { x: 250, y: 230, r: 13, cd: 0 },
      { x: 610, y: 230, r: 13, cd: 0 }
    ];
    isPrestige2Mode = true;
    showToast('🔥 MAGMA REACTOR! WATCH THE RISING PLASMA!');
  }
};
// 3. Cyber Plasma Katana Slash, Parry Deflect & Dash-Lunge
function triggerCyberSwordSlash() {
  if (state !== 'PLAY' || (mode !== 'PVP' && mode !== 'HORDE')) return;
  if (swordSlashTimer > 0) return;
  swordSlashTimer = 14;
  swordComboStep = (swordComboStep % 3) + 1;
  swordHitIds = [];
  pvpShootCd = Math.max(pvpShootCd, 16);
  p.x = Math.max(0, Math.min(832, p.x + p.dir * 26));
  playSfx('djump');
  spawnParts(p.x + 14 + p.dir * 24, p.y + 22, '#00ff88', 12);
  var slashZone = {
    x: p.dir === 1 ? p.x + 10 : p.x - 54,
    y: p.y - 6,
    w: 72,
    h: 56
  };
  if (Array.isArray(pvpProjectiles)) {
    for (var b = 0; b < pvpProjectiles.length; b++) {
      var proj = pvpProjectiles[b];
      if (proj.owner !== 'PLAYER' && hit(slashZone, proj)) {
        proj.owner = 'PLAYER';
        proj.ownerName = username;
        proj.vx = -proj.vx * 1.45;
        proj.col = '#00ff88';
        playSfx('unlock');
        spawnParts(proj.x, proj.y, '#00ff88', 14);
        showToast('⚔️ PARRIED & DEFLECTED!');
      }
    }
  }
}
// 4. Unified Weapon Attack (Rifle, Shotgun, Railgun, or Katana)
firePvpBlast = function() {
  if (state !== 'PLAY' || (mode !== 'PVP' && mode !== 'HORDE')) return;
  if (pvpWeapon === 'SWORD') {
    triggerCyberSwordSlash();
    return;
  }
  if (pvpShootCd > 0) return;
  var mult = pvpRapidTimer > 0 ? 0.5 : 1;
  var bx = p.dir === 1 ? p.x + p.w + 4 : p.x - 14;
  var by = p.y + 18;
  if (pvpWeapon === 'SHOTGUN') {
    pvpShootCd = Math.floor(34 * mult);
    playSfx('crumble');
    [-1.8, 0, 1.8].forEach(function(vyOff) {
      pvpProjectiles.push({
        owner: 'PLAYER', ownerName: username, x: bx, y: by, w: 11, h: 6,
        vx: p.dir * 9.5, vy: vyOff, dmg: 18, life: 26, col: '#9b5de5'
      });
    });
  } else if (pvpWeapon === 'RAIL') {
    pvpShootCd = Math.floor(46 * mult);
    playSfx('djump');
    pvpProjectiles.push({
      owner: 'PLAYER', ownerName: username, x: bx, y: by - 1, w: 28, h: 8,
      vx: p.dir * 16.5, vy: 0, dmg: 55, pierce: true, col: '#ffd700'
    });
  } else {
    pvpShootCd = Math.floor(20 * mult);
    playSfx('jump');
    pvpProjectiles.push({
      owner: 'PLAYER', ownerName: username, x: bx, y: by, w: 14, h: 6,
      vx: p.dir * 11, vy: 0, dmg: 25, col: '#00f3ff'
    });
  }
  if (mode === 'PVP' && raceOpp === 'PARTY') {
    broadcastParty({ type: 'PVP_SHOT', id: peer ? peer.id : 'host', name: username, x: bx, y: by, vx: p.dir * 11 });
  }
};
function triggerUltimateNova() {
  if (state !== 'PLAY' || (mode !== 'PVP' && mode !== 'HORDE') || pvpUltCharge < 100) return;
  pvpUltCharge = 0;
  pvpInvuln = 150;
  playSfx('win');
  spawnParts(p.x + 14, p.y + 23, '#00f5d4', 45);
  showToast('⚡ EMP NOVA OVERDRIVE ACTIVATED!');
  var targets = mode === 'PVP' ? pvpFighters : (typeof hordeEnemies !== 'undefined' ? hordeEnemies : []);
  targets.forEach(function(t) {
    if ((t.stocks > 0 || t.hp > 0) && Math.hypot(t.x - p.x, t.y - p.y) < 260) {
      t.x += (t.x >= p.x ? 75 : -75);
      if (mode === 'PVP') damageFighter(t, 50);
      else t.hp -= 80;
    }
  });
}
// =========================================================================
// ULTIMATE EXPANSION (PART 2 OF 2 — CYBER HORDE, DRAFTS & SWORD RENDER)
// =========================================================================
var hordeWave = 1;
var hordeKills = 0;
var hordeEnemies = [];
var hordeUpgrades = { maxHp: 100, vamp: 0, dmgMult: 1, spdMult: 1 };
// 1. Add "🧟 CYBER HORDE" Button to Singleplayer Panel
var hordeBtn = document.createElement('button');
hordeBtn.type = 'button';
hordeBtn.className = 'btn-imp';
hordeBtn.id = 'startHordeBtn';
hordeBtn.style.cssText = 'border:1px solid #00f5d4;background:#1f0d36;color:#00f5d4;';
hordeBtn.textContent = '🧟 CYBER HORDE';
if (typeof spHeaderRow !== 'undefined' && spHeaderRow) {
  spHeaderRow.appendChild(hordeBtn);
}
// 2. Mid-Wave Upgrade Draft Overlay
var hordeDraftScreen = document.createElement('div');
hordeDraftScreen.className = 'screen hidden';
hordeDraftScreen.style.cssText = 'z-index:32;background:rgba(8,8,18,0.95);';
hordeDraftScreen.innerHTML =
  '<h1 style="color:#00f5d4;font-size:24px;">⚡ WAVE CLEARED — CHOOSE AN UPGRADE</h1>' +
  '<div id="hordeDraftCards" class="mode-row" style="margin-top:14px;gap:10px;"></div>';
document.querySelector('.game-box').appendChild(hordeDraftScreen);
function startCyberHorde() {
  mode = 'HORDE';
  isPrestigeMode = false;
  isPrestige2Mode = false;
  gravFlipped = false;
  hordeWave = 1;
  hordeKills = 0;
  hordeUpgrades = { maxHp: 100, vamp: 0, dmgMult: 1, spdMult: 1 };
  pvpPlayerHp = 100;
  pvpPlayerStocks = 1;
  pvpUltCharge = 0;
  pvpInvuln = 60;
  pvpShootCd = 0;
  swordSlashTimer = 0;
  pvpProjectiles = [];
  camX = 0; camY = 0; keys = {};
  spikes = []; drones = []; goal = null;
  activeLasers = []; activePads = []; activePortals = [];
  activeSwitches = []; activeDoors = []; activeGravZones = [];
  activePhasePlats = []; activeTurrets = []; turretBullets = [];
  activeFlippers = []; activeDashCrystals = []; activeSlowZones = [];
  activeGrapples = []; activeWarpRings = []; activeMeteors = [];
  meteorSpawners = []; activeSentinels = []; activeLava = null;
  plats = [
    { x: 20, y: 390, w: 820, h: 40 },
    { x: 70, y: 295, w: 180, h: 16 },
    { x: 610, y: 295, w: 180, h: 16 },
    { x: 330, y: 215, w: 200, h: 16 }
  ];
  p.x = 415; p.y = 330; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  if (typeof touchAtkBtn !== 'undefined' && touchAtkBtn) touchAtkBtn.classList.remove('hidden');
  homeScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  hordeDraftScreen.classList.add('hidden');
  state = 'PLAY';
  spawnHordeWave(1);
}
// Cyber Horde Starting Weapon Selector Popup
var hordeWepPopup = document.createElement('div');
hordeWepPopup.className = 'screen hidden';
hordeWepPopup.style.cssText = 'z-index:33;background:rgba(8,8,18,0.96);';
hordeWepPopup.innerHTML =
  '<h1 style="color:#00f5d4;font-size:24px;">🧟 CYBER HORDE — SELECT LOADOUT</h1>' +
  '<p style="font-size:12px;color:#b8b8d9;margin:6px 0 14px 0;">Controls: <b>[F] / [Shift] / Left-Click</b> to Attack • <b>[E]</b> for EMP Nova Ultimate</p>' +
  '<div class="mode-row" style="gap:8px;flex-wrap:wrap;">' +
    '<button type="button" class="btn-play" data-hwep="RIFLE" style="padding:12px 16px;">🔵 PLASMA RIFLE</button>' +
    '<button type="button" class="btn-code" data-hwep="SHOTGUN" style="padding:12px 16px;">🟣 SCATTER SHOTGUN</button>' +
    '<button type="button" class="btn-hard" data-hwep="RAIL" style="padding:12px 16px;">🟡 RAILGUN SNIPER</button>' +
    '<button type="button" class="btn-easy" data-hwep="SWORD" style="padding:12px 16px;">⚔️ CYBER KATANA</button>' +
  '</div>' +
  '<button type="button" class="btn-home" id="cancelHordeWepBtn" style="margin-top:14px;">← CANCEL</button>';
document.querySelector('.game-box').appendChild(hordeWepPopup);
hordeWepPopup.querySelectorAll('[data-hwep]').forEach(function(btn) {
  btn.onclick = function() {
    pvpWeapon = btn.getAttribute('data-hwep');
    hordeWepPopup.classList.add('hidden');
    startCyberHorde();
  };
});
document.getElementById('cancelHordeWepBtn').onclick = function() {
  hordeWepPopup.classList.add('hidden');
};
hordeBtn.onclick = function() {
  hordeWepPopup.classList.remove('hidden');
};
function spawnHordeWave(wave) {
  hordeEnemies = [];
  var count = 3 + wave * 2;
  for (var i = 0; i < count; i++) {
    var isBossUnit = (wave % 3 === 0 && i === count - 1);
    var fromRight = i % 2 === 0;
    hordeEnemies.push({
      x: fromRight ? 790 - (i * 25) : 40 + (i * 25),
      y: 344,
      w: isBossUnit ? 38 : 28,
      h: isBossUnit ? 56 : 46,
      vy: 0,
      dir: fromRight ? -1 : 1,
      walk: 0,
      hp: isBossUnit ? (140 + wave * 35) : (40 + wave * 12),
      maxHp: isBossUnit ? (140 + wave * 35) : (40 + wave * 12),
      spd: isBossUnit ? 2.1 : Math.min(4.6, 2.2 + wave * 0.18),
      isBoss: isBossUnit
    });
  }
  showToast('🧟 WAVE ' + wave + ' INCOMING! (' + count + ' HOSTILES)');
}
function openHordeDraft() {
  state = 'DRAFT';
  var pool = [
    { title: '❤️ +35 MAX HP & HEAL', apply: function() { hordeUpgrades.maxHp += 35; pvpPlayerHp = hordeUpgrades.maxHp; } },
    { title: '🔥 +30% WEAPON DAMAGE', apply: function() { hordeUpgrades.dmgMult += 0.3; } },
    { title: '⚡ +20% MOVE & JUMP SPEED', apply: function() { hordeUpgrades.spdMult += 0.2; } },
    { title: '⚔️ EQUIP CYBER KATANA', apply: function() { pvpWeapon = 'SWORD'; } },
    { title: '🟡 EQUIP RAILGUN SNIPER', apply: function() { pvpWeapon = 'RAIL'; } },
    { title: '🟣 EQUIP SCATTER SHOTGUN', apply: function() { pvpWeapon = 'SHOTGUN'; } }
  ];
  pool.sort(function() { return Math.random() - 0.5; });
  var picks = pool.slice(0, 3);
  var box = document.getElementById('hordeDraftCards');
  box.innerHTML = '';
  picks.forEach(function(up) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-play';
    btn.style.cssText = 'padding:14px 12px;font-size:12px;max-width:210px;';
    btn.textContent = up.title;
    btn.onclick = function() {
      up.apply();
      hordeDraftScreen.classList.add('hidden');
      hordeWave++;
      state = 'PLAY';
      spawnHordeWave(hordeWave);
    };
    box.appendChild(btn);
  });
  hordeDraftScreen.classList.remove('hidden');
}
// 3. Combined Combat, Katana Hitbox & Cyber Horde Update Loop
var _prevUpdateUlt = update;
update = function() {
  _prevUpdateUlt();
  if (state !== 'PLAY') return;
  if (pvpShootCd > 0) pvpShootCd--;
  if (pvpInvuln > 0) pvpInvuln--;
  // Katana Melee Hit Detection (PvP & Horde)
  if ((mode === 'PVP' || mode === 'HORDE') && swordSlashTimer > 0) {
    swordSlashTimer--;
    var bladeBox = {
      x: p.dir === 1 ? p.x + 12 : p.x - 52,
      y: p.y - 4,
      w: 68,
      h: 52
    };
    var baseDmg = swordComboStep === 3 ? 65 : 42;
    var mult = (mode === 'HORDE') ? hordeUpgrades.dmgMult : 1;
    if (mode === 'PVP' && Array.isArray(pvpFighters)) {
      for (var i = 0; i < pvpFighters.length; i++) {
        var f = pvpFighters[i];
        if (f.stocks > 0 && swordHitIds.indexOf(f.id) === -1 && hit(bladeBox, f)) {
          swordHitIds.push(f.id);
          f.x = Math.max(10, Math.min(822, f.x + p.dir * 34));
          f.vy = -5.5;
          pvpUltCharge = Math.min(100, pvpUltCharge + 22);
          damageFighter(f, Math.round(baseDmg));
        }
      }
    } else if (mode === 'HORDE') {
      for (var e = hordeEnemies.length - 1; e >= 0; e--) {
        var en = hordeEnemies[e];
        if (swordHitIds.indexOf(e) === -1 && hit(bladeBox, en)) {
          swordHitIds.push(e);
          en.hp -= Math.round(baseDmg * mult);
          en.x = Math.max(10, Math.min(820, en.x + p.dir * 30));
          en.vy = -4.5;
          pvpUltCharge = Math.min(100, pvpUltCharge + 18);
          spawnParts(en.x + 14, en.y + 20, '#00ff88', 12);
          if (en.hp <= 0) {
            hordeKills++;
            pvpPlayerHp = Math.min(hordeUpgrades.maxHp, pvpPlayerHp + hordeUpgrades.vamp);
            spawnParts(en.x + 14, en.y + 20, '#ff0055', 22);
            hordeEnemies.splice(e, 1);
            addCoins(en.isBoss ? 30 : 4);
          }
        }
      }
    }
  }
  // PvP Arena Physics & Projectile Spread
  if (mode === 'PVP') {
    if (pvpArenaMap === 'SPACE' && !p.ground) p.vy -= 0.25;
    if (pvpArenaMap === 'MAGMA') {
      var magmaY = 425 - Math.sin(frame * 0.025) * 45;
      if (p.y + p.h >= magmaY) {
        p.y = 140; p.vy = 0;
        damagePlayer(20, 'Rising Magma');
      }
    }
    for (var b = pvpProjectiles.length - 1; b >= 0; b--) {
      var pr = pvpProjectiles[b];
      if (pr.vy) pr.y += pr.vy;
      if (pr.life !== undefined) {
        pr.life--;
        if (pr.life <= 0) { pvpProjectiles.splice(b, 1); continue; }
      }
    }
  }
  // Cyber Horde Survival Loop
  if (mode === 'HORDE') {
    camX = 0; camY = 0;
    if (p.x < 0) p.x = 0;
    if (p.x + p.w > 860) p.x = 860 - p.w;
    if (hordeUpgrades.spdMult > 1 && Math.abs(p.vx) > 0.5) p.x += p.dir * (hordeUpgrades.spdMult - 1) * 3.5;
    timerDisplay.textContent = '❤️ ' + Math.ceil(pvpPlayerHp) + '/' + hordeUpgrades.maxHp + ' | ⚡ ULT: ' + Math.min(100, pvpUltCharge) + '%';
    hud.textContent = '🧟 WAVE ' + hordeWave + ' | LEFT: ' + hordeEnemies.length + ' | KILLS: ' + hordeKills + (pvpUltCharge >= 100 ? ' [PRESS E: ULT!]' : '');
    for (var i = pvpProjectiles.length - 1; i >= 0; i--) {
      var proj = pvpProjectiles[i];
      proj.x += proj.vx;
      if (proj.vy) proj.y += proj.vy;
      if (proj.x < -30 || proj.x > 890) { pvpProjectiles.splice(i, 1); continue; }
      for (var e = hordeEnemies.length - 1; e >= 0; e--) {
        var en = hordeEnemies[e];
        if (hit(proj, en)) {
          var dealt = (proj.dmg || 25) * hordeUpgrades.dmgMult;
          en.hp -= dealt;
          en.x += proj.vx > 0 ? 8 : -8;
          pvpUltCharge = Math.min(100, pvpUltCharge + 10);
          spawnParts(en.x + 14, en.y + 20, '#ffbe0b', 8);
          if (en.hp <= 0) {
            hordeKills++;
            pvpPlayerHp = Math.min(hordeUpgrades.maxHp, pvpPlayerHp + hordeUpgrades.vamp);
            spawnParts(en.x + 14, en.y + 20, '#ff0055', 22);
            hordeEnemies.splice(e, 1);
            addCoins(en.isBoss ? 30 : 4);
          }
          if (!proj.pierce) {
            pvpProjectiles.splice(i, 1);
            break;
          }
        }
      }
    }
    for (var j = 0; j < hordeEnemies.length; j++) {
      var bot = hordeEnemies[j];
      bot.dir = p.x >= bot.x ? 1 : -1;
      bot.x += bot.dir * bot.spd;
      bot.walk += 0.25;
      if (p.y < bot.y - 60 && bot.vy === 0 && Math.random() < 0.03) bot.vy = -11.5;
      bot.vy = Math.min(14, bot.vy + 0.62);
      bot.y += bot.vy;
      for (var plI = 0; plI < plats.length; plI++) {
        var pl = plats[plI];
        if (hit(bot, pl) && bot.vy > 0 && (bot.y + bot.h - bot.vy) <= pl.y + 14) {
          bot.y = pl.y - bot.h; bot.vy = 0;
        }
      }
      if (hit(p, bot) && pvpInvuln === 0) {
        pvpInvuln = 35;
        pvpPlayerHp -= bot.isBoss ? 30 : 18;
        p.vy = -7;
        playSfx('die');
        if (pvpPlayerHp <= 0) {
          state = 'OVER';
          if (touchAtkBtn) touchAtkBtn.classList.add('hidden');
          document.getElementById('endTitle').textContent = '🧟 HORDE OVERWHELMED YOU!';
          document.getElementById('endTitle').style.color = '#ff0055';
          document.getElementById('endStats').innerHTML =
            'Survived to <b>Wave ' + hordeWave + '</b> | Total Kills: <b>' + hordeKills + '</b>';
          endScreen.classList.remove('hidden');
          return;
        }
      }
    }
    if (hordeEnemies.length === 0) {
      playSfx('win');
      openHordeDraft();
    }
  }
};
// 4. Render Magma Arena, Cyber Horde Enemies & Katana Crescent Slash
var _prevDrawUlt = draw;
draw = function() {
  _prevDrawUlt();
  if (state !== 'PLAY') return;
  if (mode === 'PVP' && pvpArenaMap === 'MAGMA') {
    var magmaY = 425 - Math.sin(frame * 0.025) * 45;
    ctx.fillStyle = 'rgba(255, 84, 0, 0.55)';
    ctx.fillRect(0, magmaY, 860, 440 - magmaY);
  }
  if (mode === 'HORDE') {
    var hSkin = { name: 'Horde', body: '#ff0055', scarf: '#9b5de5', visor: '#ffbe0b', armor: '#1a0918', shape: 'reaper' };
    for (var i = 0; i < hordeEnemies.length; i++) {
      var en = hordeEnemies[i];
      drawRunner(ctx, hSkin, en.x, en.y, en.dir, en.walk, true, en.isBoss ? '👹 BOSS' : '');
      ctx.fillStyle = '#090910'; ctx.fillRect(en.x - 4, en.y - 10, 36, 4);
      ctx.fillStyle = '#ff0055'; ctx.fillRect(en.x - 3, en.y - 9, Math.max(0, (en.hp / en.maxHp) * 34), 2);
    }
    for (var b = 0; b < pvpProjectiles.length; b++) {
      var proj = pvpProjectiles[b];
      ctx.fillStyle = proj.col;
      ctx.fillRect(proj.x, proj.y, proj.w, proj.h);
    }
  }
  if (mode === 'PVP' || mode === 'HORDE') {
    ctx.save();
    ctx.translate(-camX, -camY);
    var handX = p.x + 14 + p.dir * 8;
    var handY = p.y + 24;
    if (swordSlashTimer > 0) {
      var arcCol = swordComboStep === 3 ? '#ffd700' : (swordComboStep === 2 ? '#00f3ff' : '#00ff88');
      ctx.strokeStyle = arcCol;
      ctx.lineWidth = swordComboStep === 3 ? 6 : 4;
      ctx.beginPath();
      if (p.dir === 1) {
        ctx.arc(p.x + 18, p.y + 22, 42, -1.1, 1.1);
      } else {
        ctx.arc(p.x + 10, p.y + 22, 42, Math.PI - 1.1, Math.PI + 1.1);
      }
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(handX + p.dir * 46, handY + (swordComboStep === 2 ? -14 : 10));
      ctx.stroke();
    } else if (pvpWeapon === 'SWORD') {
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(handX + p.dir * 26, handY - 22);
      ctx.stroke();
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(handX + p.dir * 3 - 4, handY - 3);
      ctx.lineTo(handX + p.dir * 3 + 4, handY - 3);
      ctx.stroke();
    }
    ctx.restore();
  }
};
var _prevRetryUlt = document.getElementById('retryBtn').onclick;
document.getElementById('retryBtn').onclick = function() {
  if (mode === 'HORDE') { startCyberHorde(); return; }
  _prevRetryUlt();
};
// =========================================================================
// GLOBAL WEAPON & CYBER KATANA INPUT FIX (F, SHIFT, J, K & LEFT-CLICK)
// =========================================================================
window.fireActiveWeapon = function() {
  if (state !== 'PLAY' || (mode !== 'PVP' && mode !== 'HORDE')) return;
  // 1. Cyber Katana Melee Slash
  if (pvpWeapon === 'SWORD') {
    if (typeof triggerCyberSwordSlash === 'function') triggerCyberSwordSlash();
    return;
  }
  // 2. Ranged Blasters (Rifle, Shotgun, Railgun)
  if (pvpShootCd > 0) return;
  var mult = pvpRapidTimer > 0 ? 0.5 : 1;
  var bx = p.dir === 1 ? p.x + p.w + 4 : p.x - 14;
  var by = p.y + 18;
  if (pvpWeapon === 'SHOTGUN') {
    pvpShootCd = Math.floor(34 * mult);
    playSfx('crumble');
    [-1.8, 0, 1.8].forEach(function(vyOff) {
      pvpProjectiles.push({
        owner: 'PLAYER', ownerName: username, x: bx, y: by, w: 11, h: 6,
        vx: p.dir * 9.5, vy: vyOff, dmg: 18, life: 26, col: '#9b5de5'
      });
    });
  } else if (pvpWeapon === 'RAIL') {
    pvpShootCd = Math.floor(46 * mult);
    playSfx('djump');
    pvpProjectiles.push({
      owner: 'PLAYER', ownerName: username, x: bx, y: by - 1, w: 28, h: 8,
      vx: p.dir * 16.5, vy: 0, dmg: 55, pierce: true, col: '#ffd700'
    });
  } else {
    pvpShootCd = Math.floor(20 * mult);
    playSfx('jump');
    pvpProjectiles.push({
      owner: 'PLAYER', ownerName: username, x: bx, y: by, w: 14, h: 6,
      vx: p.dir * 11, vy: 0, dmg: 25, col: '#00f3ff'
    });
  }
  if (mode === 'PVP' && raceOpp === 'PARTY') {
    broadcastParty({ type: 'PVP_SHOT', id: peer ? peer.id : 'host', name: username, x: bx, y: by, vx: p.dir * 11 });
  }
};
// Direct Keyboard Listener (F, Shift, J, K)
window.addEventListener('keydown', function(e) {
  if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
  if (state === 'PLAY' && (mode === 'PVP' || mode === 'HORDE') && !e.repeat) {
    if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyJ' || e.code === 'KeyK') {
      e.preventDefault();
      window.fireActiveWeapon();
    }
  }
});
// Direct Mouse Left-Click Listener on Game Box / Canvas
document.querySelector('.game-box').addEventListener('mousedown', function(e) {
  if (state === 'PLAY' && (mode === 'PVP' || mode === 'HORDE') && e.button === 0) {
    window.fireActiveWeapon();
  }
});
// Sync Touch Button
var tAtk = document.getElementById('touchAtk');
if (tAtk) {
  tAtk.ontouchstart = function(e) {
    e.preventDefault();
    window.fireActiveWeapon();
  };
}
// =========================================================================
// KEYBIND CUSTOMIZER & SETTINGS PANEL (PART 1 OF 2)
// =========================================================================
var defaultBinds = {
  left: 'KeyA',
  leftAlt: 'ArrowLeft',
  right: 'KeyD',
  rightAlt: 'ArrowRight',
  jump: 'Space',
  jumpAlt: 'KeyW',
  attack: 'KeyF',
  ult: 'KeyE',
  restart: 'KeyR'
};
var keyBinds = Object.assign({}, defaultBinds, JSON.parse(store.get('cr_keybinds', '{}')));
var listeningBindAction = null;
function formatKeyName(code) {
  if (!code) return 'NONE';
  return code.replace('Key', '').replace('Arrow', 'ARROW ').replace('Digit', '');
}
// 1. Add "⚙️ CONTROLS" Button to Home Screen Main Stack
var openControlsBtn = document.createElement('button');
openControlsBtn.type = 'button';
openControlsBtn.className = 'btn-home mc-btn';
openControlsBtn.style.cssText = 'border:1px solid #00f3ff;background:#191b33;color:#00f3ff;';
openControlsBtn.textContent = '⚙️ CONTROLS / KEYBINDS';
document.getElementById('homeMain').appendChild(openControlsBtn);
// 2. Create Custom Keybinds Panel
var panelControls = document.createElement('div');
panelControls.className = 'tab-panel hidden';
panelControls.id = 'panelControls';
panelControls.innerHTML =
  '<div class="mode-row" style="justify-content:space-between;width:100%;">' +
    '<button type="button" class="btn-home" id="backFromControls">← BACK</button>' +
    '<span class="sec-title" style="font-size:12px;color:#00f3ff;">⚙️ Custom Keybinds (Click a Button, Then Press Any Key)</span>' +
    '<button type="button" class="btn-imp" id="resetBindsBtn" style="padding:4px 10px;font-size:11px;">↻ RESET DEFAULTS</button>' +
  '</div>' +
  '<div id="keybindGrid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;width:100%;max-width:640px;background:#141629;border:1px solid #2d3159;border-radius:8px;padding:12px;"></div>' +
  '<div id="bindPromptText" style="font-size:11px;color:#00ff88;font-weight:bold;min-height:16px;"></div>';
document.getElementById('homeScreen').appendChild(panelControls);
var bindActionsList = [
  { key: 'left', label: '◀ Move Left' },
  { key: 'right', label: '▶ Move Right' },
  { key: 'jump', label: '▲ Jump / Double-Jump' },
  { key: 'attack', label: '⚔️ Fire Weapon / Katana Slash' },
  { key: 'ult', label: '⚡ Ultimate EMP Nova' },
  { key: 'restart', label: '↻ Quick Restart Level' }
];
function renderKeybindGrid() {
  var grid = document.getElementById('keybindGrid');
  if (!grid) return;
  grid.innerHTML = '';
  bindActionsList.forEach(function(item) {
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#191b33;padding:6px 10px;border-radius:6px;border:1px solid #3a3f70;';
    row.innerHTML = '<span style="font-size:12px;font-weight:bold;color:#e0e0ff;">' + item.label + '</span>';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn' + (listeningBindAction === item.key ? ' selected' : '');
    btn.style.minWidth = '105px';
    btn.textContent = listeningBindAction === item.key ? '⌨️ PRESS KEY...' : formatKeyName(keyBinds[item.key]);
    btn.onclick = function() {
      listeningBindAction = item.key;
      document.getElementById('bindPromptText').textContent = 'Press any key to assign to "' + item.label + '" (or ESC to cancel)...';
      renderKeybindGrid();
    };
    row.appendChild(btn);
    grid.appendChild(row);
  });
}
document.getElementById('resetBindsBtn').onclick = function() {
  keyBinds = Object.assign({}, defaultBinds);
  store.set('cr_keybinds', JSON.stringify(keyBinds));
  listeningBindAction = null;
  document.getElementById('bindPromptText').textContent = '✓ Keybinds reset to defaults!';
  renderKeybindGrid();
};
// 3. Capture Custom Keybind Reassignment & Route Custom Keys in Gameplay
window.addEventListener('keydown', function(e) {
  if (listeningBindAction) {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.code !== 'Escape') {
      keyBinds[listeningBindAction] = e.code;
      store.set('cr_keybinds', JSON.stringify(keyBinds));
      document.getElementById('bindPromptText').textContent = '✓ Bound to ' + formatKeyName(e.code) + '!';
      playSfx('unlock');
    } else {
      document.getElementById('bindPromptText').textContent = '';
    }
    listeningBindAction = null;
    renderKeybindGrid();
    return;
  }
  if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
  // Map custom movement keys to the engine's ArrowLeft / ArrowRight flags
  if (e.code === keyBinds.left) keys['ArrowLeft'] = true;
  if (e.code === keyBinds.right) keys['ArrowRight'] = true;
  if (state === 'PLAY' && !e.repeat) {
    if (e.code === keyBinds.jump && e.code !== 'Space' && e.code !== 'ArrowUp' && e.code !== 'KeyW') {
      triggerJump();
    }
    if (e.code === keyBinds.attack && typeof window.fireActiveWeapon === 'function') {
      window.fireActiveWeapon();
    }
    if (e.code === keyBinds.ult && typeof triggerUltimateNova === 'function') {
      triggerUltimateNova();
    }
    if (e.code === keyBinds.restart && e.code !== 'KeyR') {
      die();
    }
  }
}, true);
window.addEventListener('keyup', function(e) {
  if (e.code === keyBinds.left) keys['ArrowLeft'] = false;
  if (e.code === keyBinds.right) keys['ArrowRight'] = false;
}, true);
var _prevLayerControls = openHomeLayer;
openHomeLayer = function(layerId) {
  _prevLayerControls(layerId);
  listeningBindAction = null;
  panelControls.classList.toggle('hidden', layerId !== 'panelControls');
  if (layerId === 'panelControls') renderKeybindGrid();
};
openControlsBtn.onclick = function() { openHomeLayer('panelControls'); };
document.getElementById('backFromControls').onclick = function() { openHomeLayer('homeMain'); };
// =========================================================================
// INTERACTIVE TRAINING ROOM / MOVEMENT TUTORIAL (PURE TRAVERSAL)
// =========================================================================
(function() {
  var openTutBtn = document.createElement('button');
  openTutBtn.type = 'button';
  openTutBtn.className = 'btn-easy mc-btn';
  openTutBtn.style.cssText = 'background:#10b981;color:#090910;border:1px solid #00ff88;';
  openTutBtn.textContent = '🎓 TRAINING TUTORIAL';
  document.getElementById('homeMain').appendChild(openTutBtn);
  function startTutorialRoom() {
    mode = 'TUTORIAL';
    isPrestigeMode = true;
    isPrestige2Mode = true;
    gravFlipped = false;
    camX = 0; camY = 0; keys = {};
    spikes = []; drones = [];
    activeLasers = []; activePortals = [];
    activeSwitches = []; activeDoors = []; activeGravZones = [];
    activePhasePlats = []; activeTurrets = []; turretBullets = [];
    activeSlowZones = []; activeWarpRings = [];
    activeMeteors = []; meteorSpawners = []; activeSentinels = [];
    activeLava = null;
    // 6-Zone Pure Movement & Traversal Course
    plats = [
      { x: 0, y: 350, w: 460, h: 90 },        // Zone 1: Run & Double Jump
      { x: 540, y: 290, w: 180, h: 150 },     // Zone 2: Hyper Jump Pad
      { x: 830, y: 175, w: 180, h: 265 },     // Zone 3: Dash Crystal Takeoff
      { x: 1320, y: 210, w: 180, h: 230 },    // Zone 4: Grapple Swing Takeoff
      { x: 1780, y: 310, w: 200, h: 130 },    // Zone 5: Gravity Flip Entry
      { x: 1930, y: 55, w: 300, h: 24 },      // Zone 5: Ceiling Run Track
      { x: 2240, y: 300, w: 260, h: 140 }     // Zone 6: Graduation Portal
    ];
    activePads = [
      { x: 650, y: 278, w: 30, h: 12, power: -16.5 }
    ];
    activeDashCrystals = [
      { x: 1080, y: 155, r: 13, cd: 0 },
      { x: 1210, y: 155, r: 13, cd: 0 }
    ];
    activeGrapples = [
      { x: 1630, y: 140, range: 165 }
    ];
    activeFlippers = [
      { x: 1900, y: 268, r: 14, toFlip: true },
      { x: 2200, y: 98, r: 14, toFlip: false }
    ];
    goal = { x: 2380, y: 230, w: 40, h: 70 };
    p.x = 60; p.y = 280; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
    if (typeof touchAtkBtn !== 'undefined' && touchAtkBtn) touchAtkBtn.classList.add('hidden');
    homeScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    state = 'PLAY';
    showToast('🎓 WELCOME TO THE MOVEMENT TRAINING DOJO!');
  }
  openTutBtn.onclick = startTutorialRoom;
  // Keep Double-Jump enabled during Tutorial so players can practice everything freely
  var _prevUpdateTut = update;
  update = function() {
    _prevUpdateTut();
    if (state !== 'PLAY' || mode !== 'TUTORIAL') return;
    timerDisplay.textContent = '🎓 MOVEMENT DOJO';
    hud.textContent = 'MOVE: ' + formatKeyName(keyBinds.left) + '/' + formatKeyName(keyBinds.right) +
      ' | JUMP (x2): ' + formatKeyName(keyBinds.jump) + ' | QUICK RESET: ' + formatKeyName(keyBinds.restart);
    if (goal && hit(p, goal)) {
      playSfx('win');
      spawnParts(goal.x + 20, goal.y + 35, '#00ff88', 30);
      addCoins(50);
      state = 'OVER';
      document.getElementById('endTitle').textContent = '🎓 MOVEMENT TRAINING COMPLETE!';
      document.getElementById('endTitle').style.color = '#00ff88';
      document.getElementById('endStats').innerHTML =
        'You mastered Double-Jumps, Jump Pads, Dash Crystals, Grapples &amp; Gravity Flips!<br>Reward: <b>+50 🪙</b>';
      endScreen.classList.remove('hidden');
    }
  };
  var _prevDieTut = die;
  die = function() {
    if (mode === 'TUTORIAL') {
      playSfx('die');
      spawnParts(p.x + 14, p.y + 23, '#ff0055', 16);
      gravFlipped = false;
      p.x = Math.max(60, p.x - 200);
      p.y = 120; p.vx = 0; p.vy = 0; p.jumps = 2;
      return;
    }
    _prevDieTut();
  };
  var _prevDrawTut = draw;
  draw = function() {
    _prevDrawTut();
    if (state !== 'PLAY' || mode !== 'TUTORIAL') return;
    ctx.save();
    ctx.translate(-camX, -camY);
    var signs = [
      { x: 160, y: 260, t1: 'STEP 1: MOVEMENT', t2: formatKeyName(keyBinds.left) + ' / ' + formatKeyName(keyBinds.right) + ' to Run' },
      { x: 420, y: 230, t1: 'STEP 2: DOUBLE JUMP', t2: 'Press ' + formatKeyName(keyBinds.jump) + ' twice in mid-air' },
      { x: 665, y: 215, t1: 'STEP 3: JUMP PAD', t2: 'Step on green pad for high boost' },
      { x: 1145, y: 95, t1: 'STEP 4: DASH CRYSTALS', t2: 'Touch cyan diamonds to air-dash!' },
      { x: 1630, y: 80, t1: 'STEP 5: GRAPPLE NODE', t2: 'Hold ' + formatKeyName(keyBinds.jump) + ' inside blue ring' },
      { x: 2060, y: 145, t1: 'STEP 6: GRAVITY FLIP', t2: 'Pink = Ceiling • Green = Normal' }
    ];
    signs.forEach(function(sg) {
      ctx.fillStyle = 'rgba(20, 22, 41, 0.88)';
      ctx.strokeStyle = '#00f3ff';
      ctx.lineWidth = 1.5;
      ctx.fillRect(sg.x - 100, sg.y - 26, 200, 38);
      ctx.strokeRect(sg.x - 100, sg.y - 26, 200, 38);
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(sg.t1, sg.x, sg.y - 12);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(sg.t2, sg.x, sg.y + 3);
    });
    if (goal) {
      ctx.fillStyle = 'rgba(0,255,136,0.28)';
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 3;
      ctx.fillRect(goal.x, goal.y, goal.w, goal.h);
      ctx.strokeRect(goal.x, goal.y, goal.w, goal.h);
    }
    ctx.restore();
  };
  var _prevRetryTut = document.getElementById('retryBtn').onclick;
  document.getElementById('retryBtn').onclick = function() {
    if (mode === 'TUTORIAL') { startTutorialRoom(); return; }
    _prevRetryTut();
  };
})();
// =========================================================================
// SIDE TIERED ACHIEVEMENTS (LEVEL-UP SYSTEM) & AUTO-DELETE TUTORIAL
// =========================================================================
(function() {
  var achLevels = JSON.parse(store.get('cr_ach_levels', '{}'));
  // 1. Delete Tutorial Button if Already Completed
  function syncTutorialButton() {
    if (store.get('cr_tut_done', '0') === '1') {
      document.querySelectorAll('#homeMain button').forEach(function(b) {
        if (b.textContent && b.textContent.indexOf('TRAINING TUTORIAL') !== -1) b.remove();
      });
    }
  }
  syncTutorialButton();
  // 2. Tiered Level-Up Achievement Definitions (No Rewards • Shard Hoarder Lvl 5 = 10,000)
  var tieredAchievements = [
    {
      id: 'marathon', icon: '🏃', title: 'Marathon Runner', unit: 'm',
      getVal: function() { return Math.max(bestMeters.EASY || 0, bestMeters.HARD || 0, bestMeters.IMPOSSIBLE || 0); },
      tiers: Array.of(250, 500, 750, 1000),
      descFn: function(t) { return 'Reach ' + t + 'm in Endless'; }
    },
    {
      id: 'campaign', icon: '⚡', title: 'Campaign Conqueror', unit: ' lvls',
      getVal: function() { return cleared.filter(function(i) { return i < 20; }).length; },
      tiers: Array.of(5, 10, 15, 20),
      descFn: function(t) { return 'Clear ' + t + ' Standard Levels'; }
    },
    {
      id: 'prestige', icon: '👑', title: 'Prestige Ascendant', unit: ' trials',
      getVal: function() {
        var p1 = typeof prestigeCleared !== 'undefined' ? prestigeCleared.length : 0;
        var p2 = typeof prestige2Cleared !== 'undefined' ? prestige2Cleared.length : 0;
        return p1 + p2;
      },
      tiers: Array.of(1, 15, 30, 60),
      descFn: function(t) { return 'Clear ' + t + ' Prestige Trials'; }
    },
    {
      id: 'horde', icon: '🧟', title: 'Horde Survivor', unit: ' waves',
      getVal: function() { return parseInt(store.get('cr_horde_best', '0'), 10); },
      tiers: Array.of(3, 5, 8, 12),
      descFn: function(t) { return 'Reach Wave ' + t + ' in Cyber Horde'; }
    },
    {
      id: 'pvp', icon: '⚔️', title: 'Arena Gladiator', unit: ' wins',
      getVal: function() { return parseInt(store.get('cr_pvp_wins', '0'), 10); },
      tiers: Array.of(1, 3, 5, 10),
      descFn: function(t) { return 'Win ' + t + ' PvP Arena Match' + (t > 1 ? 'es' : ''); }
    },
    {
      id: 'hoarder', icon: '🪙', title: 'Shard Hoarder', unit: '🪙',
      getVal: function() { return typeof coins !== 'undefined' ? coins : 0; },
      tiers: Array.of(100, 300, 600, 1000, 10000),
      descFn: function(t) { return 'Hold ' + t.toLocaleString() + ' Data Shards at once'; }
    },
    {
      id: 'boss', icon: '👹', title: 'Architect Slayer', unit: '',
      getVal: function() { return store.get('cr_final_boss_defeated', '0') === '1' ? 1 : 0; },
      tiers: Array.of(1),
      descFn: function() { return 'Defeat the Omega Architect Boss'; }
    },
    {
      id: 'tut', icon: '🎓', title: 'Dojo Graduate', unit: '',
      getVal: function() { return store.get('cr_tut_done', '0') === '1' ? 1 : 0; },
      tiers: Array.of(1),
      descFn: function() { return 'Complete the Training Tutorial'; }
    }
  ];
  // 3. Side-Mounted Floating Trophy Button on Top-Right of Home Screen
  var sideAchBtn = document.createElement('button');
  sideAchBtn.type = 'button';
  sideAchBtn.id = 'openAchSideBtn';
  sideAchBtn.className = 'btn-hard';
  sideAchBtn.style.cssText =
    'position:absolute;top:14px;right:14px;padding:7px 12px;font-size:11px;' +
    'border:1px solid #ffd700;background:#241436;color:#ffd700;' +
    'box-shadow:0 0 12px rgba(255,215,0,0.35);z-index:15;';
  document.getElementById('homeScreen').appendChild(sideAchBtn);
  // 4. Achievements Trophy Room Panel
  var panelAch = document.createElement('div');
  panelAch.className = 'tab-panel hidden';
  panelAch.id = 'panelAch';
  panelAch.innerHTML =
    '<div class="mode-row" style="justify-content:space-between;width:100%;">' +
      '<button type="button" class="btn-home" id="backFromAch">← BACK</button>' +
      '<span class="sec-title" style="font-size:12px;color:#ffd700;">🏆 Tiered Trophies &amp; Milestones</span>' +
      '<span id="achCountLabel" style="font-size:11px;font-weight:bold;color:#00ff88;">0 / 27 TIERS</span>' +
    '</div>' +
    '<div id="achGrid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;width:100%;max-width:740px;max-height:285px;overflow-y:auto;padding-right:2px;text-align:left;"></div>';
  document.getElementById('homeScreen').appendChild(panelAch);
  function checkTieredAchievements(silent) {
    var totalEarned = 0;
    var totalPossible = 0;
    var leveledUp = false;
    tieredAchievements.forEach(function(ach) {
      totalPossible += ach.tiers.length;
      var curVal = ach.getVal();
      var newLvl = 0;
      for (var i = 0; i < ach.tiers.length; i++) {
        if (curVal >= ach.tiers[i]) newLvl = i + 1;
      }
      var prevLvl = achLevels[ach.id] || 0;
      if (newLvl > prevLvl) {
        achLevels[ach.id] = newLvl;
        store.set('cr_ach_levels', JSON.stringify(achLevels));
        leveledUp = true;
        if (!silent) {
          playSfx('unlock');
          var maxTag = newLvl === ach.tiers.length ? ' (MAX!)' : ' (LVL ' + newLvl + ')';
          showToast('🏆 ' + ach.title.toUpperCase() + maxTag);
        }
      }
      totalEarned += (achLevels[ach.id] || 0);
    });
    sideAchBtn.textContent = '🏆 TROPHIES (' + totalEarned + '/' + totalPossible + ')';
    var lbl = document.getElementById('achCountLabel');
    if (lbl) lbl.textContent = totalEarned + ' / ' + totalPossible + ' TIERS';
    if (leveledUp) renderAchievementsGrid();
  }
  function renderAchievementsGrid() {
    var grid = document.getElementById('achGrid');
    if (!grid) return;
    grid.innerHTML = '';
    tieredAchievements.forEach(function(ach) {
      var curLvl = achLevels[ach.id] || 0;
      var maxLvl = ach.tiers.length;
      var isMax = curLvl >= maxLvl;
      var nextGoal = isMax ? ach.tiers[maxLvl - 1] : ach.tiers[curLvl];
      var curVal = ach.getVal();
      var pct = Math.min(100, Math.floor((curVal / nextGoal) * 100));
      var card = document.createElement('div');
      card.style.cssText =
        'display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:6px;' +
        'background:' + (curLvl > 0 ? '#1a2436' : '#111222') + ';' +
        'border:1px solid ' + (isMax ? '#00ff88' : (curLvl > 0 ? '#ffd700' : '#2d3159')) + ';';
      var badgeText = isMax ? '★ MAX' : ('LVL ' + curLvl + '/' + maxLvl);
      var badgeCol = isMax ? '#00ff88' : (curLvl > 0 ? '#ffd700' : '#8c92b8');
      card.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:12px;font-weight:bold;color:' + badgeCol + ';">' + ach.icon + ' ' + ach.title + '</span>' +
          '<span style="font-size:10px;font-weight:bold;color:' + badgeCol + ';">' + badgeText + '</span>' +
        '</div>' +
        '<div style="font-size:10px;color:#b8b8d9;">' +
          (isMax ? 'All tiers completed!' : 'Next: ' + ach.descFn(nextGoal) + ' (' + Math.min(curVal, nextGoal) + '/' + nextGoal + ach.unit + ')') +
        '</div>' +
        '<div style="width:100%;height:5px;background:#090910;border-radius:3px;overflow:hidden;">' +
          '<div style="width:' + pct + '%;height:100%;background:' + (isMax ? '#00ff88' : '#00f3ff') + ';"></div>' +
        '</div>';
      grid.appendChild(card);
    });
  }
  // Track Tutorial Completion, PvP Wins & Horde Waves
  var _prevUpdateAch = update;
  update = function() {
    var prevMode = mode;
    var prevState = state;
    _prevUpdateAch();
    if (prevState === 'PLAY' && state === 'OVER') {
      if (prevMode === 'TUTORIAL') {
        store.set('cr_tut_done', '1');
        syncTutorialButton();
      } else if (prevMode === 'PVP' && document.getElementById('endTitle').textContent.indexOf('CHAMPION') !== -1) {
        var wins = parseInt(store.get('cr_pvp_wins', '0'), 10) + 1;
        store.set('cr_pvp_wins', String(wins));
      }
      checkTieredAchievements(false);
    }
    if (mode === 'HORDE' && typeof hordeWave !== 'undefined') {
      var bestH = parseInt(store.get('cr_horde_best', '0'), 10);
      if (hordeWave > bestH) {
        store.set('cr_horde_best', String(hordeWave));
        checkTieredAchievements(false);
      }
    }
  };
  // Layer Navigation Hooks
  var _prevLayerAch = openHomeLayer;
  openHomeLayer = function(layerId) {
    _prevLayerAch(layerId);
    panelAch.classList.toggle('hidden', layerId !== 'panelAch');
    sideAchBtn.classList.toggle('hidden', layerId !== 'homeMain');
    if (layerId === 'panelAch') {
      checkTieredAchievements(true);
      renderAchievementsGrid();
    }
  };
  sideAchBtn.onclick = function() { openHomeLayer('panelAch'); };
  document.getElementById('backFromAch').onclick = function() { openHomeLayer('homeMain'); };
  checkTieredAchievements(true);
})();
// =========================================================================
// DAILY CHALLENGE EXIT & MODE-SWITCH CLEANUP PATCH
// =========================================================================
(function() {
  function clearDailyModifiers() {
    if (typeof isDailyMode !== 'undefined') isDailyMode = false;
    if (typeof dailyActiveMods !== 'undefined') dailyActiveMods = [];
    if (typeof activeLava !== 'undefined') activeLava = null;
    if (typeof activeMeteors !== 'undefined') activeMeteors = [];
    if (typeof meteorSpawners !== 'undefined') meteorSpawners = [];
    if (typeof activeSentinels !== 'undefined') activeSentinels = [];
  }
  // 1. Clear Daily modifiers whenever returning to Home Screen
  var _prevShowHomeDailyFix = showHome;
  showHome = function() {
    clearDailyModifiers();
    _prevShowHomeDailyFix();
  };
  document.getElementById('homeBtn').onclick = showHome;
  document.getElementById('endHomeBtn').onclick = showHome;
  // 2. Clear Daily modifiers before starting Endless, Race, or Campaign
  var _prevStartEndDailyFix = startEndless;
  startEndless = function(diff) {
    clearDailyModifiers();
    _prevStartEndDailyFix(diff);
  };
  var _prevStartRaceDailyFix = startRace;
  startRace = function(cfg) {
    clearDailyModifiers();
    _prevStartRaceDailyFix(cfg);
  };
  var _prevStartCampDailyFix = startCampaign;
  startCampaign = function(idx, resetRun, fullRun) {
    clearDailyModifiers();
    _prevStartCampDailyFix(idx, resetRun, fullRun);
  };
})();
// =========================================================================
// 9 NEW TIERED ACHIEVEMENTS (PART 1 OF 2 — TRACKERS & POPULAR CREATOR)
// =========================================================================
var extraAchLevels = JSON.parse(store.get('cr_extra_ach_levels', '{}'));
// 1. Unique Creator ID & PeerJS Play Receipt Listener for "Popular Creator"
var myAuthorId = store.get('cr_author_id', '');
if (!myAuthorId) {
  myAuthorId = 'auth_' + Math.random().toString(36).slice(2, 10);
  store.set('cr_author_id', myAuthorId);
}
var uniqueLevelPlayers = JSON.parse(store.get('cr_level_players', '[]'));
var authorListenerPeer = null;
function registerUniqueLevelPlayer(visitorKey, visitorName) {
  if (!visitorKey || uniqueLevelPlayers.indexOf(visitorKey) !== -1) return;
  uniqueLevelPlayers.push(visitorKey);
  store.set('cr_level_players', JSON.stringify(uniqueLevelPlayers));
  playSfx('unlock');
  showToast('🌟 ' + (visitorName || 'A PLAYER') + ' PLAYED YOUR LEVEL! (' + uniqueLevelPlayers.length + ')');
}
function initAuthorPlayListener() {
  if (typeof Peer === 'undefined' || authorListenerPeer) return;
  try {
    authorListenerPeer = new Peer('cr-author-' + myAuthorId);
    authorListenerPeer.on('connection', function(conn) {
      conn.on('data', function(data) {
        if (data && data.type === 'LVL_PLAYED' && data.visitorId !== myAuthorId) {
          registerUniqueLevelPlayer(data.visitorId, data.visitorName);
        }
      });
    });
  } catch (e) {}
}
setTimeout(initAuthorPlayListener, 1500);
function notifyLevelAuthor(authorId, lvlId) {
  if (!authorId || authorId === myAuthorId || typeof Peer === 'undefined') return;
  var sentKey = 'cr_sent_play_' + lvlId;
  if (store.get(sentKey, '') === '1') return;
  try {
    var tempPeer = new Peer();
    tempPeer.on('open', function() {
      var conn = tempPeer.connect('cr-author-' + authorId, { reliable: true });
      conn.on('open', function() {
        conn.send({ type: 'LVL_PLAYED', visitorId: myAuthorId, visitorName: username, lvlId: lvlId });
        store.set(sentKey, '1');
        setTimeout(function() { try { tempPeer.destroy(); } catch (e) {} }, 1000);
      });
    });
  } catch (e) {}
}
// 2. Hook Level Builder Export/Import for Author Tracking
(function() {
  var expBtn = document.getElementById('bldExportBtn');
  var impBtn = document.getElementById('bldImportBtn');
  if (expBtn) {
    var _origExport = expBtn.onclick;
    expBtn.onclick = function() {
      var rawPrompt = window.prompt;
      var capturedCode = '';
      window.prompt = function(msg, val) { capturedCode = val || ''; };
      if (_origExport) _origExport();
      window.prompt = rawPrompt;
      if (capturedCode && capturedCode.startsWith('LVL1-')) {
        try {
          var lvlObj = JSON.parse(atob(capturedCode.slice(5)));
          lvlObj._authorId = myAuthorId;
          lvlObj._lvlId = myAuthorId + '_' + Date.now();
          var stampedCode = 'LVL1-' + btoa(JSON.stringify(lvlObj));
          try { navigator.clipboard.writeText(stampedCode); } catch (e) {}
          prompt('Copy your Tracked Level Share Code:', stampedCode);
          showToast('✓ TRACKED LEVEL CODE COPIED!');
        } catch (e) {}
      }
    };
  }
  if (impBtn) {
    var _origImport = impBtn.onclick;
    impBtn.onclick = function() {
      var rawPrompt = window.prompt;
      var pastedCode = '';
      window.prompt = function(msg) {
        pastedCode = rawPrompt(msg) || '';
        return pastedCode;
      };
      if (_origImport) _origImport();
      window.prompt = rawPrompt;
      if (pastedCode && pastedCode.trim().startsWith('LVL1-')) {
        try {
          var parsed = JSON.parse(atob(pastedCode.trim().slice(5)));
          if (parsed && parsed._authorId && parsed._lvlId) {
            notifyLevelAuthor(parsed._authorId, parsed._lvlId);
          }
        } catch (e) {}
      }
    };
  }
})();
// 3. Lifetime Stat Counters (Races, Dailies, Kills, Parries, Deaths, Custom Clears)
var _prevDieStat = die;
die = function() {
  var totalCrashes = parseInt(store.get('cr_stat_deaths', '0'), 10) + 1;
  store.set('cr_stat_deaths', String(totalCrashes));
  _prevDieStat();
};
var _prevToastStat = showToast;
showToast = function(msg) {
  if (typeof msg === 'string' && msg.indexOf('PARRIED & DEFLECTED') !== -1) {
    var parries = parseInt(store.get('cr_stat_parries', '0'), 10) + 1;
    store.set('cr_stat_parries', String(parries));
  }
  _prevToastStat(msg);
};
// =========================================================================
// 9 NEW TIERED ACHIEVEMENTS (PART 2 OF 2 — DEFINITIONS & TROPHY GRID UI)
// =========================================================================
(function() {
  var extraAchievements = [
    {
      id: 'popular', icon: '🌟', title: 'Popular Creator', unit: ' players',
      getVal: function() { return uniqueLevelPlayers.length; },
      tiers: Array.of(1, 3, 5, 10),
      descFn: function(t) { return 'Have ' + t + ' other account' + (t > 1 ? 's' : '') + ' play your custom level'; }
    },
    {
      id: 'speed_demon', icon: '🏁', title: 'Speed Demon', unit: ' wins',
      getVal: function() { return parseInt(store.get('cr_stat_race_wins', '0'), 10); },
      tiers: Array.of(1, 5, 15, 30),
      descFn: function(t) { return 'Win ' + t + ' Multiplayer Race' + (t > 1 ? 's' : ''); }
    },
    {
      id: 'daily_grinder', icon: '📅', title: 'Daily Grinder', unit: ' days',
      getVal: function() { return parseInt(store.get('cr_stat_dailies', '0'), 10); },
      tiers: Array.of(1, 3, 7, 14),
      descFn: function(t) { return 'Complete ' + t + ' Daily Challenge' + (t > 1 ? 's' : ''); }
    },
    {
      id: 'stylist', icon: '👕', title: 'Cyber Stylist', unit: ' skins',
      getVal: function() { return Array.isArray(unlocked) ? unlocked.length : 1; },
      tiers: Array.of(5, 15, 25, 31),
      descFn: function(t) { return 'Unlock ' + t + ' Skins in your Locker'; }
    },
    {
      id: 'exterminator', icon: '💀', title: 'Horde Exterminator', unit: ' kills',
      getVal: function() { return parseInt(store.get('cr_stat_horde_kills', '0'), 10); },
      tiers: Array.of(50, 250, 1000, 2500),
      descFn: function(t) { return 'Eliminate ' + t.toLocaleString() + ' enemies in Cyber Horde'; }
    },
    {
      id: 'blade_master', icon: '⚔️', title: 'Blade Master', unit: ' parries',
      getVal: function() { return parseInt(store.get('cr_stat_parries', '0'), 10); },
      tiers: Array.of(1, 10, 25, 50),
      descFn: function(t) { return 'Deflect ' + t + ' plasma bolt' + (t > 1 ? 's' : '') + ' with the Katana'; }
    },
    {
      id: 'ghost_chaser', icon: '👻', title: 'Ghost Chaser', unit: ' ghosts',
      getVal: function() { return typeof savedGhosts === 'object' && savedGhosts ? Object.keys(savedGhosts).length : 0; },
      tiers: Array.of(5, 15, 30, 50),
      descFn: function(t) { return 'Record a PB Ghost on ' + t + ' different levels'; }
    },
    {
      id: 'crash_dummy', icon: '💥', title: 'Crash Test Dummy', unit: ' crashes',
      getVal: function() { return parseInt(store.get('cr_stat_deaths', '0'), 10); },
      tiers: Array.of(10, 50, 200, 500),
      descFn: function(t) { return 'Rack up ' + t + ' total crashes'; }
    },
    {
      id: 'world_arch', icon: '🧱', title: 'World Architect', unit: '',
      getVal: function() { return store.get('cr_stat_custom_clear', '0') === '1' ? 1 : 0; },
      tiers: Array.of(1),
      descFn: function() { return 'Build and beat your own Custom Level'; }
    }
  ];
  function checkExtraAchievements(silent) {
    var leveledUp = false;
    extraAchievements.forEach(function(ach) {
      var curVal = ach.getVal();
      var newLvl = 0;
      for (var i = 0; i < ach.tiers.length; i++) {
        if (curVal >= ach.tiers[i]) newLvl = i + 1;
      }
      var prevLvl = extraAchLevels[ach.id] || 0;
      if (newLvl > prevLvl) {
        extraAchLevels[ach.id] = newLvl;
        store.set('cr_extra_ach_levels', JSON.stringify(extraAchLevels));
        leveledUp = true;
        if (!silent) {
          playSfx('unlock');
          var maxTag = newLvl === ach.tiers.length ? ' (MAX!)' : ' (LVL ' + newLvl + ')';
          showToast('🏆 ' + ach.title.toUpperCase() + maxTag);
        }
      }
    });
    updateCombinedTrophyHeader();
    if (leveledUp) appendExtraAchievementsToGrid();
  }
  function updateCombinedTrophyHeader() {
    var baseLevels = JSON.parse(store.get('cr_ach_levels', '{}'));
    var baseCount = Object.values(baseLevels).reduce(function(a, b) { return a + b; }, 0);
    var extraCount = Object.values(extraAchLevels).reduce(function(a, b) { return a + b; }, 0);
    var totalEarned = baseCount + extraCount;
    var totalMax = 27 + 33; // 27 base tiers + 33 new tiers = 60 total tiers!
    var sideBtn = document.getElementById('openAchSideBtn');
    if (sideBtn) sideBtn.textContent = '🏆 TROPHIES (' + totalEarned + '/' + totalMax + ')';
    var lbl = document.getElementById('achCountLabel');
    if (lbl) lbl.textContent = totalEarned + ' / ' + totalMax + ' TIERS';
  }
  function appendExtraAchievementsToGrid() {
    var grid = document.getElementById('achGrid');
    if (!grid) return;
    extraAchievements.forEach(function(ach) {
      var oldCard = document.getElementById('extra_ach_' + ach.id);
      if (oldCard) oldCard.remove();
      var curLvl = extraAchLevels[ach.id] || 0;
      var maxLvl = ach.tiers.length;
      var isMax = curLvl >= maxLvl;
      var nextGoal = isMax ? ach.tiers[maxLvl - 1] : ach.tiers[curLvl];
      var curVal = ach.getVal();
      var pct = Math.min(100, Math.floor((curVal / nextGoal) * 100));
      var badgeText = isMax ? '★ MAX' : ('LVL ' + curLvl + '/' + maxLvl);
      var badgeCol = isMax ? '#00ff88' : (curLvl > 0 ? '#ffd700' : '#8c92b8');
      var card = document.createElement('div');
      card.id = 'extra_ach_' + ach.id;
      card.style.cssText =
        'display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:6px;' +
        'background:' + (curLvl > 0 ? '#1a2436' : '#111222') + ';' +
        'border:1px solid ' + (isMax ? '#00ff88' : (curLvl > 0 ? '#ffd700' : '#2d3159')) + ';';
      card.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:12px;font-weight:bold;color:' + badgeCol + ';">' + ach.icon + ' ' + ach.title + '</span>' +
          '<span style="font-size:10px;font-weight:bold;color:' + badgeCol + ';">' + badgeText + '</span>' +
        '</div>' +
        '<div style="font-size:10px;color:#b8b8d9;">' +
          (isMax ? 'All tiers completed!' : 'Next: ' + ach.descFn(nextGoal) + ' (' + Math.min(curVal, nextGoal) + '/' + nextGoal + ach.unit + ')') +
        '</div>' +
        '<div style="width:100%;height:5px;background:#090910;border-radius:3px;overflow:hidden;">' +
          '<div style="width:' + pct + '%;height:100%;background:' + (isMax ? '#00ff88' : '#00f3ff') + ';"></div>' +
        '</div>';
      grid.appendChild(card);
    });
    updateCombinedTrophyHeader();
  }
  // Track Race Wins, Daily Completions, Custom Level Clears & Lifetime Horde Kills
  var prevHordeKillsSnap = 0;
  var _prevUpdateExtraAch = update;
  update = function() {
    var prevMode = mode;
    var prevState = state;
    _prevUpdateExtraAch();
    if (mode === 'HORDE' && typeof hordeKills !== 'undefined' && hordeKills > prevHordeKillsSnap) {
      var diffKills = hordeKills - prevHordeKillsSnap;
      prevHordeKillsSnap = hordeKills;
      var lifetimeKills = parseInt(store.get('cr_stat_horde_kills', '0'), 10) + diffKills;
      store.set('cr_stat_horde_kills', String(lifetimeKills));
    } else if (mode !== 'HORDE') {
      prevHordeKillsSnap = 0;
    }
    if (prevState === 'PLAY' && state === 'OVER') {
      var endTitleTxt = document.getElementById('endTitle').textContent || '';
      if (prevMode === 'RACE' && endTitleTxt.indexOf('WON') !== -1) {
        var rWins = parseInt(store.get('cr_stat_race_wins', '0'), 10) + 1;
        store.set('cr_stat_race_wins', String(rWins));
      } else if (prevMode === 'DAILY' || endTitleTxt.indexOf('DAILY CHALLENGE') !== -1) {
        var dWins = parseInt(store.get('cr_stat_dailies', '0'), 10) + 1;
        store.set('cr_stat_dailies', String(dWins));
      } else if (prevMode === 'CUSTOM_PLAY') {
        store.set('cr_stat_custom_clear', '1');
      }
      checkExtraAchievements(false);
    }
  };
  // Hook into Trophy Room Button Click
  var sideBtn = document.getElementById('openAchSideBtn');
  if (sideBtn) {
    var _prevSideClick = sideBtn.onclick;
    sideBtn.onclick = function() {
      if (_prevSideClick) _prevSideClick();
      checkExtraAchievements(true);
      appendExtraAchievementsToGrid();
    };
  }
  checkExtraAchievements(true);
})();
// =========================================================================
// WIDE FULL-HEIGHT RIGHT SIDEBAR: TROPHIES, PLAYER, LOCKER, SHOP & SYNC
// =========================================================================
(function() {
  var homeScreenEl = document.getElementById('homeScreen');
  var oldSkinBtn = document.getElementById('openSkinsBtn');
  var achBtn = document.getElementById('openAchSideBtn');
  var shopBtn = document.getElementById('openShopBtn');
  if (!homeScreenEl || !oldSkinBtn) return;
  // Locate the Profile Sync / Login button in #homeMain
  var syncBtn = null;
  document.querySelectorAll('#homeMain button').forEach(function(b) {
    if (b.textContent && b.textContent.indexOf('PROFILE SYNC') !== -1) syncBtn = b;
  });
  // 1. Wide Full-Height Right Sidebar Container (270px wide)
  var rightSidebar = document.createElement('div');
  rightSidebar.id = 'rightSidebarDock';
  rightSidebar.style.cssText =
    'position:absolute;top:12px;bottom:12px;right:12px;width:270px;' +
    'background:rgba(16,18,36,0.94);border:1.5px solid #9b5de5;border-radius:10px;' +
    'padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:6px;' +
    'box-shadow:0 0 18px rgba(155,93,229,0.35);z-index:15;';
  // 2. Trophies Button at the Top
  if (achBtn) {
    achBtn.style.cssText =
      'position:static;width:100%;padding:7px 6px;font-size:11px;' +
      'border:1px solid #ffd700;background:#241436;color:#ffd700;' +
      'box-shadow:0 0 10px rgba(255,215,0,0.3);';
    rightSidebar.appendChild(achBtn);
  }
  // 3. Equipped Skin Title + Live Animated Player Showcase
  var playerLabel = document.createElement('div');
  playerLabel.id = 'sidebarSkinLabel';
  playerLabel.style.cssText =
    'font-size:11px;font-weight:bold;color:#00f3ff;letter-spacing:0.8px;text-transform:uppercase;text-align:center;';
  rightSidebar.appendChild(playerLabel);
  var miniCanvas = document.createElement('canvas');
  miniCanvas.width = 246;
  miniCanvas.height = 195;
  miniCanvas.style.cssText =
    'width:100%;flex:1;min-height:145px;background:#090a14;border:1px solid #2d3159;border-radius:8px;cursor:pointer;';
  miniCanvas.title = 'Click to customize your Runner';
  miniCanvas.onclick = function() { openHomeLayer('panelSkins'); renderMenus(); };
  rightSidebar.appendChild(miniCanvas);
  // 4. Stacked Action Buttons Under Player: Skin Locker -> Cyber Shop -> Profile Sync
  oldSkinBtn.classList.remove('mc-btn');
  oldSkinBtn.style.cssText =
    'width:100%;padding:8px 6px;font-size:11px;border-radius:7px;letter-spacing:0.8px;';
  oldSkinBtn.textContent = '★ SKIN LOCKER';
  rightSidebar.appendChild(oldSkinBtn);
  if (shopBtn) {
    shopBtn.classList.remove('mc-btn');
    shopBtn.style.cssText =
      'width:100%;padding:8px 6px;font-size:11px;border-radius:7px;letter-spacing:0.8px;';
    rightSidebar.appendChild(shopBtn);
  }
  if (syncBtn) {
    syncBtn.classList.remove('mc-btn');
    syncBtn.style.cssText =
      'width:100%;padding:8px 6px;font-size:11px;border-radius:7px;letter-spacing:0.8px;background:#3a86ff;color:#fff;';
    rightSidebar.appendChild(syncBtn);
  }
  homeScreenEl.appendChild(rightSidebar);
  // Balance Center Title & Main Stack on the Left
  var homeMainEl = document.getElementById('homeMain');
  var homeTitleEl = homeScreenEl.querySelector('h1');
  if (homeMainEl) homeMainEl.style.marginRight = '265px';
  if (homeTitleEl) homeTitleEl.style.marginRight = '265px';
  var badgePill = document.getElementById('eternalBadgePill');
  if (badgePill) badgePill.style.marginRight = '265px';
  // 5. Show/Hide Sidebar alongside Home Main
  var _prevLayerRightBar = openHomeLayer;
  openHomeLayer = function(layerId) {
    _prevLayerRightBar(layerId);
    rightSidebar.classList.toggle('hidden', layerId !== 'homeMain');
  };
  // 6. Render Centered 2.1x Animated Runner inside the Showcase Canvas
  var mCtx = miniCanvas.getContext('2d');
  var _prevDrawRightBar = draw;
  draw = function() {
    _prevDrawRightBar();
    if (state === 'HOME' && !rightSidebar.classList.contains('hidden')) {
      var curSk = skins.at(eqSkin) || skins.at(0);
      playerLabel.textContent = curSk.name;
      mCtx.clearRect(0, 0, 246, 195);
      // Subtle cyber grid backdrop
      mCtx.strokeStyle = 'rgba(0, 243, 255, 0.06)';
      mCtx.lineWidth = 1;
      for (var gx = 0; gx < 246; gx += 20) { mCtx.beginPath(); mCtx.moveTo(gx, 0); mCtx.lineTo(gx, 195); mCtx.stroke(); }
      for (var gy = 0; gy < 195; gy += 20) { mCtx.beginPath(); mCtx.moveTo(0, gy); mCtx.lineTo(246, gy); mCtx.stroke(); }
      // Wide neon platform pedestal
      mCtx.fillStyle = '#16182e';
      mCtx.fillRect(38, 160, 170, 12);
      mCtx.strokeStyle = '#00f3ff';
      mCtx.lineWidth = 2;
      mCtx.strokeRect(38, 160, 170, 12);
      // Draw 2.1x scaled runner centered on the pedestal
      mCtx.save();
      mCtx.translate(123, 160);
      mCtx.scale(2.1, 2.1);
      drawRunner(mCtx, curSk, -14, -46, 1, frame * 0.12, true, username || 'player');
      mCtx.restore();
    }
  };
})();
// =========================================================================
// CYBERPUNK NEON GRADIENT & BEVELED HUD BUTTON OVERHAUL
// =========================================================================
(function() {
  var cyberCss = document.createElement('style');
  cyberCss.id = 'cyberButtonOverhaulCss';
  cyberCss.textContent =
    /* Base Cyber HUD Geometry & Interactive Shine */
    '#homeScreen button, .top-bar button, #endScreen button, .touch-bar button {' +
      'position: relative;' +
      'font-family: "Courier New", monospace, sans-serif;' +
      'text-transform: uppercase;' +
      'letter-spacing: 1.2px;' +
      'transition: transform 0.12s ease, box-shadow 0.18s ease, filter 0.18s ease;' +
      'clip-path: polygon(8px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 8px);' +
      'text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);' +
    '}' +
    '#homeScreen button:hover, .top-bar button:hover, #endScreen button:hover {' +
      'transform: translateY(-1px) scale(1.015);' +
      'filter: brightness(1.15);' +
    '}' +
    '#homeScreen button:active, .top-bar button:active, #endScreen button:active {' +
      'transform: translateY(1px) scale(0.985);' +
    '}' +
    /* Cyan Play / Primary Cyber Gradient */
    '.btn-play {' +
      'background: linear-gradient(135deg, #00f3ff 0%, #0077b6 55%, #023e8a 100%) !important;' +
      'color: #ffffff !important;' +
      'border: 1.5px solid #80ffdb !important;' +
      'box-shadow: 0 0 14px rgba(0, 243, 255, 0.45), inset 0 0 8px rgba(255, 255, 255, 0.25) !important;' +
    '}' +
    /* Emerald / Bio-Neon Gradient */
    '.btn-easy {' +
      'background: linear-gradient(135deg, #00ff88 0%, #059669 55%, #064e3b 100%) !important;' +
      'color: #ffffff !important;' +
      'border: 1.5px solid #a7f3d0 !important;' +
      'box-shadow: 0 0 14px rgba(0, 255, 136, 0.4), inset 0 0 8px rgba(255, 255, 255, 0.2) !important;' +
    '}' +
    /* Solar Gold / Amber Hazard Gradient */
    '.btn-hard {' +
      'background: linear-gradient(135deg, #ffd700 0%, #ff8800 55%, #9a3412 100%) !important;' +
      'color: #ffffff !important;' +
      'border: 1.5px solid #fef08a !important;' +
      'box-shadow: 0 0 14px rgba(255, 190, 11, 0.45), inset 0 0 8px rgba(255, 255, 255, 0.25) !important;' +
    '}' +
    /* Crimson Plasma / Overdrive Gradient */
    '.btn-imp {' +
      'background: linear-gradient(135deg, #ff0055 0%, #b5179e 55%, #560bad 100%) !important;' +
      'color: #ffffff !important;' +
      'border: 1.5px solid #ff85a1 !important;' +
      'box-shadow: 0 0 15px rgba(255, 0, 85, 0.5), inset 0 0 8px rgba(255, 255, 255, 0.2) !important;' +
    '}' +
    /* Ultraviolet Nebula / Vault Gradient */
    '.btn-code {' +
      'background: linear-gradient(135deg, #9b5de5 0%, #5a189a 55%, #240046 100%) !important;' +
      'color: #ffffff !important;' +
      'border: 1.5px solid #e0aaff !important;' +
      'box-shadow: 0 0 14px rgba(155, 93, 229, 0.45), inset 0 0 8px rgba(255, 255, 255, 0.2) !important;' +
    '}' +
    /* Dark Holo-Steel Navigation & Option Buttons */
    '.btn-home, .opt-btn {' +
      'background: linear-gradient(135deg, #1f2447 0%, #12142b 100%) !important;' +
      'color: #00f3ff !important;' +
      'border: 1px solid #00f3ff !important;' +
      'box-shadow: 0 0 10px rgba(0, 243, 255, 0.2) !important;' +
    '}' +
    '.opt-btn.selected {' +
      'background: linear-gradient(135deg, #00f3ff 0%, #3a86ff 100%) !important;' +
      'color: #090910 !important;' +
      'text-shadow: none !important;' +
      'font-weight: 900 !important;' +
      'box-shadow: 0 0 14px rgba(0, 243, 255, 0.65) !important;' +
    '}' +
    /* Campaign & Prestige Stage Tiles */
    '.lvl-btn {' +
      'background: linear-gradient(160deg, #1b1e3b 0%, #0e1024 100%) !important;' +
      'box-shadow: inset 0 0 6px rgba(0, 243, 255, 0.12) !important;' +
    '}' +
    '.lvl-btn.cleared {' +
      'background: linear-gradient(160deg, #0d2e22 0%, #091714 100%) !important;' +
      'box-shadow: 0 0 8px rgba(0, 255, 136, 0.25) !important;' +
    '}';
  document.head.appendChild(cyberCss);
  // Also upgrade dynamically inline-styled buttons (Profile Sync, Level Builder, Trophies, Tutorial)
  document.querySelectorAll('#homeScreen button').forEach(function(btn) {
    var txt = btn.textContent || '';
    if (txt.indexOf('PROFILE SYNC') !== -1) {
      btn.style.background = 'linear-gradient(135deg, #3a86ff 0%, #1d4ed8 55%, #1e1b4b 100%)';
      btn.style.border = '1.5px solid #93c5fd';
      btn.style.boxShadow = '0 0 14px rgba(58, 134, 255, 0.45)';
    } else if (txt.indexOf('LEVEL BUILDER') !== -1) {
      btn.style.background = 'linear-gradient(135deg, #c77dff 0%, #7b2cbf 55%, #3c096c 100%)';
      btn.style.border = '1.5px solid #e0aaff';
      btn.style.boxShadow = '0 0 14px rgba(199, 125, 255, 0.45)';
    } else if (txt.indexOf('TROPHIES') !== -1) {
      btn.style.background = 'linear-gradient(135deg, #ffbe0b 0%, #b5179e 60%, #240046 100%)';
      btn.style.color = '#ffffff';
      btn.style.border = '1.5px solid #ffd700';
      btn.style.boxShadow = '0 0 14px rgba(255, 215, 0, 0.45)';
    } else if (txt.indexOf('TRAINING TUTORIAL') !== -1) {
      btn.style.background = 'linear-gradient(135deg, #00f5d4 0%, #00bbf9 60%, #023e8a 100%)';
      btn.style.color = '#ffffff';
      btn.style.border = '1.5px solid #80ffdb';
      btn.style.boxShadow = '0 0 14px rgba(0, 245, 212, 0.45)';
    }
  });
})();
// =========================================================================
// CROSS-DEVICE ONLINE PARTY PATCH (JSON SERIALIZATION + DIAGNOSTICS)
// =========================================================================
(function() {
  var crossDeviceIce = {
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      {
        urls: 'turn:openrelay.metered.ca:80',
        username: 'openrelayproject',
        credential: 'openrelayproject'
      },
      {
        urls: 'turn:openrelay.metered.ca:443',
        username: 'openrelayproject',
        credential: 'openrelayproject'
      }
    ]
  }
};

  function ensurePeerReady(cb) {
    if (typeof Peer !== 'undefined') { cb(); return; }
    showToast('⏳ LOADING MULTIPLAYER ENGINE...');
    var s = document.createElement('script');
    s.src = ['https://unpkg.com', 'peerjs@1.5.4', 'dist', 'peerjs.min.js'].join('/');
    s.onload = function() { cb(); };
    s.onerror = function() { showToast('❌ NETWORK BLOCKED PEERJS'); };
    document.head.appendChild(s);
  }
  function refreshLobbyStatus() {
    var statusEl = document.getElementById('partyStatus');
    var createBtn = document.getElementById('createPartyBtn');
    var joinBtn = document.getElementById('joinPartyBtn');
    var disbandBtn = document.getElementById('disbandPartyBtn');
    var leaveBtn = document.getElementById('leavePartyBtn');
    if (!statusEl) return;
    if (isHost && partyCode) {
      createBtn.classList.add('hidden');
      joinBtn.classList.add('hidden');
      disbandBtn.classList.remove('hidden');
      leaveBtn.classList.add('hidden');
      var hostList = [username + ' (HOST)'].concat(
        Object.values(partyPeers).map(function(pl) { return pl.name || 'player'; })
      );
      statusEl.textContent = 'CODE: ' + partyCode + ' (' + (partyConns.length + 1) + '/' + raceCount + ') — ' + hostList.join(', ');
    } else if (!isHost && partyCode && hostConn && hostConn.open) {
      createBtn.classList.add('hidden');
      joinBtn.classList.add('hidden');
      disbandBtn.classList.add('hidden');
      leaveBtn.classList.remove('hidden');
      var guestList = [username].concat(
        Object.values(partyPeers).map(function(pl) { return pl.name || 'player'; })
      );
      statusEl.textContent = 'IN PARTY ' + partyCode + ' — ' + guestList.join(', ');
    } else {
      createBtn.classList.remove('hidden');
      joinBtn.classList.remove('hidden');
      disbandBtn.classList.add('hidden');
      leaveBtn.classList.add('hidden');
      statusEl.textContent = 'NOT IN A PARTY';
    }
  }
  updatePartyUI = refreshLobbyStatus;
  function handlePacket(data, fromConn) {
    if (!data || !data.type) return;
    if (data.type === 'HELLO' || data.type === 'POS') {
      var sid = data.id || (fromConn ? fromConn.peer : 'guest');
      partyPeers[sid] = {
        id: sid,
        name: data.name || 'player',
        x: data.x !== undefined ? data.x : 60,
        y: data.y !== undefined ? data.y : 260,
        dir: data.dir || 1,
        walk: data.walk || 0,
        ground: data.ground !== false,
        skinIdx: data.skinIdx || 0,
        skinData: data.skinData || null,
        accData: data.accData || null,
        isEternalUser: !!data.isEternalUser,
        isEternalAcc: !!data.isEternalAcc
      };
      if (isHost) {
        partyConns.forEach(function(other) {
          if (other !== fromConn && other.open) other.send({ ...data, id: sid });
        });
        if (data.type === 'HELLO') {
          showToast('✓ ' + (data.name || 'PLAYER') + ' JOINED PARTY!');
          if (typeof appendPartyChat === 'function') {
            appendPartyChat('SYSTEM', (data.name || 'Player') + ' joined the party!', true);
          }
          broadcastParty({ type: 'ROSTER', hostName: username, hostId: peer.id, peers: partyPeers });
        }
      }
      refreshLobbyStatus();
    } else if (data.type === 'ROSTER') {
      partyPeers = data.peers || {};
      if (peer && peer.id) delete partyPeers[peer.id];
      partyPeers[data.hostId || 'host'] = {
        id: data.hostId || 'host',
        name: data.hostName || 'HOST',
        x: 60, y: 260, dir: 1, walk: 0, ground: true, skinIdx: 0
      };
      refreshLobbyStatus();
    } else if (data.type === 'START') {
      raceOpp = 'PARTY';
      startRace(data.cfg);
    } else if (data.type === 'PVP_START') {
      raceOpp = 'PARTY';
      if (typeof startPvpArena === 'function') startPvpArena();
    } else if (data.type === 'PVP_SHOT' && mode === 'PVP') {
      if (isHost) {
        partyConns.forEach(function(other) {
          if (other !== fromConn && other.open) other.send(data);
        });
      }
      if (typeof pvpProjectiles !== 'undefined') {
        pvpProjectiles.push({ owner: data.id, ownerName: data.name, x: data.x, y: data.y, w: 14, h: 6, vx: data.vx, col: '#ff0055' });
      }
    } else if (data.type === 'CHAT') {
      if (isHost) {
        partyConns.forEach(function(other) {
          if (other !== fromConn && other.open) other.send(data);
        });
      }
      if (typeof appendPartyChat === 'function') appendPartyChat(data.name || 'Player', data.text, false);
      if (state === 'PLAY') showToast('💬 ' + (data.name || 'Player') + ': ' + data.text);
    } else if (data.type === 'EMOTE') {
      if (isHost) {
        partyConns.forEach(function(other) {
          if (other !== fromConn && other.open) other.send(data);
        });
      }
      if (typeof activeEmotes !== 'undefined') activeEmotes[data.id] = { icon: data.icon, timer: 130 };
      if (typeof appendPartyChat === 'function') appendPartyChat(data.name || 'Player', data.icon, true);
    } else if (data.type === 'WIN') {
      if (isHost) {
        partyConns.forEach(function(other) {
          if (other !== fromConn && other.open) other.send(data);
        });
      }
      if (state === 'PLAY' && mode === 'RACE') finishRace(false, data.name || 'OPPONENT');
    } else if (data.type === 'DISBAND') {
      closePartySession('HOST DISBANDED PARTY');
    }
  }
 document.getElementById('createPartyBtn').onclick = function() {
  ensurePeerReady(function() {
    closePartySession();
    raceOpp = 'PARTY';
    isHost = true;
    partyConns = [];
    partyPeers = {};
    partyCode = String(Math.floor(1000 + Math.random() * 9000));
    document.getElementById('partyStatus').textContent = 'CREATING PARTY...';

    peer = new Peer('cr-party-' + partyCode, peerIceConfig);

    peer.on('open', function() {
      refreshLobbyStatus();
      showToast('✓ PARTY CREATED: ' + partyCode);
    });

    peer.on('error', function(err) {
      showToast('❌ PARTY ERROR: ' + (err.type || 'FAILED'));
      closePartySession();
    });

    peer.on('connection', function(conn) {
      if (partyConns.length >= raceCount - 1) {
        conn.close();
        return;
      }

      partyConns.push(conn);

      conn.on('open', function() {
        conn.send({
          type: 'ROSTER',
          hostName: username,
          hostId: peer.id,
          peers: partyPeers
        });
        refreshLobbyStatus();
      });

      conn.on('data', function(data) {
        handlePacket(data, conn);
      });

      conn.on('close', function() {
        partyConns = partyConns.filter(function(c) {
          return c !== conn;
        });
        delete partyPeers[conn.peer];
        refreshLobbyStatus();
        broadcastParty({
          type: 'ROSTER',
          hostName: username,
          hostId: peer.id,
          peers: partyPeers
        });
      });
    });
  });
};
  document.getElementById('joinPartyBtn').onclick = function() {
    ensurePeerReady(function() {
      var code = prompt('Enter 4-digit Party Code:');
      if (!code || !code.trim()) return;
      closePartySession();
      raceOpp = 'PARTY';
      isHost = false;
      partyPeers = {};
      partyCode = code.trim();
      document.getElementById('partyStatus').textContent = '1/2 CONNECTING TO SIGNAL SERVER...';
      var connectedOk = false;
      peer = new Peer(crossDeviceIce);
      peer.on('open', function() {
        document.getElementById('partyStatus').textContent = '2/2 SIGNALING OK — OPENING P2P TUNNEL...';
        hostConn = peer.connect('cr-party-' + partyCode, { reliable: true, serialization: 'json' });
        hostConn.on('open', function() {
          connectedOk = true;
          refreshLobbyStatus();
          hostConn.send({
            type: 'HELLO',
            id: peer.id,
            name: username,
            x: 60, y: 260, dir: 1, walk: 0, ground: true,
            skinIdx: eqSkin
          });
          showToast('✓ JOINED PARTY ' + partyCode + '!');
        });
        hostConn.on('data', function(data) { handlePacket(data, hostConn); });
        hostConn.on('close', function() { closePartySession('DISCONNECTED FROM PARTY'); });
        hostConn.on('error', function() { closePartySession('COULD NOT REACH PARTY ' + partyCode); });
        setTimeout(function() {
          if (!connectedOk && partyCode) {
            closePartySession('P2P BLOCKED BY FIREWALL — TRY SAME WI-FI OR PERSONAL TURN');
          }
        }, 8000);
      });
      peer.on('error', function(err) {
        closePartySession('PARTY ' + partyCode + ' NOT FOUND (' + (err.type || 'ERR') + ')');
      });
    });
  };
  var _baseLaunchRace = launchRace;
  launchRace = function(cfg) {
    if (partyCode) {
      raceOpp = 'PARTY';
      if (!isHost) { showToast('WAITING FOR HOST TO START!'); return; }
      broadcastParty({ type: 'START', cfg: cfg });
      startRace(cfg);
      return;
    }
    _baseLaunchRace(cfg);
  };
  if (typeof startPvpBtn !== 'undefined' && startPvpBtn) {
    startPvpBtn.onclick = function() {
      if (partyCode) {
        raceOpp = 'PARTY';
        if (!isHost) { showToast('WAITING FOR HOST TO START PVP!'); return; }
        broadcastParty({ type: 'PVP_START' });
        if (typeof startPvpArena === 'function') startPvpArena();
        return;
      }
      if (typeof launchPvpMatch === 'function') launchPvpMatch();
    };
  }
})();
// =========================================================================
// MEGA EXPANSION (PART 1 OF 2 — MYSTERY VAULT & BOSS RUSH LOADOUTS)
// =========================================================================
var vaultSkins = [
  { name: "👑 Sovereign Midas", body: "#ffd700", scarf: "#ff0055", visor: "#00ff88", armor: "#240046", shape: "crown", fx: "chroma" },
  { name: "💎 Astral Diamond", body: "#00f5d4", scarf: "#ffffff", visor: "#00bbf9", armor: "#023e8a", shape: "deity", fx: "astral" },
  { name: "🐉 Infernal Dragon", body: "#ff5400", scarf: "#00ff88", visor: "#ffd700", armor: "#1a0918", shape: "horns", fx: "inferno" }
];
var vaultSkinIndices = [];
vaultSkins.forEach(function(vs) {
  vaultSkinIndices.push(skins.length);
  skins.push({
    name: vs.name, body: vs.body, scarf: vs.scarf,
    visor: vs.visor, armor: vs.armor, shape: vs.shape,
    fx: vs.fx, req: 'Mystery Vault (1,500🪙)'
  });
});
// 1. High-Roller Cyber Mystery Vault in Cyber Shop
(function() {
  var shopPanel = document.getElementById('panelShop');
  if (!shopPanel) return;
  var vaultBar = document.createElement('div');
  vaultBar.className = 'mode-row';
  vaultBar.style.cssText =
    'width:100%;background:linear-gradient(90deg,#1f0d36,#2b0918,#1f0d36);' +
    'border:1px solid #ffd700;border-radius:8px;padding:6px 12px;justify-content:space-between;';
  vaultBar.innerHTML =
    '<span style="font-size:11px;font-weight:bold;color:#ffd700;">🔐 CYBER MYSTERY VAULT — Win up to 10,000🪙 or 3 Exclusive Skins!</span>' +
    '<button type="button" class="btn-hard" id="openMysteryVaultBtn" style="padding:5px 14px;font-size:11px;">🔓 UNLOCK VAULT (1,500 🪙)</button>';
  shopPanel.appendChild(vaultBar);
  document.getElementById('openMysteryVaultBtn').onclick = function() {
    if (coins < 1500) {
      showToast('❌ NEED 1,500 COINS TO UNLOCK VAULT!');
      return;
    }
    addCoins(-1500);
    var roll = Math.random();
    if (roll < 0.30) {
      var lockedVault = vaultSkinIndices.filter(function(idx) { return !unlocked.includes(idx); });
      if (lockedVault.length > 0) {
        var wonIdx = lockedVault[Math.floor(Math.random() * lockedVault.length)];
        unlockSkin(wonIdx);
        renderShop();
        return;
      }
    }
    if (roll < 0.65) {
      addCoins(2000);
      playSfx('win');
      showToast('🪙 VAULT PAYOUT: +2,000 🪙 (+500 PROFIT)!');
    } else if (roll < 0.90) {
      addCoins(4500);
      playSfx('win');
      showToast('💎 HIGH-ROLLER VAULT: +4,500 🪙 JACKPOT!');
    } else {
      addCoins(10000);
      playSfx('unlock');
      showToast('👑 OMEGA JACKPOT: +10,000 🪙!');
    }
    renderShop();
  };
})();
// 2. Boss Rush Button & Weapon Loadout Selector Popup
var bossRushStage = 0;
var rushBoss = null;
var rushPlayerHp = 100;
var rushInvuln = 0;
var rushBullets = [];
var rushSwordHitCd = 0;
(function() {
  var rushBtn = document.createElement('button');
  rushBtn.type = 'button';
  rushBtn.className = 'btn-imp';
  rushBtn.id = 'startBossRushBtn';
  rushBtn.textContent = '👹 BOSS RUSH';
  var endImp = document.getElementById('endImpBtn');
  if (endImp && endImp.parentNode) {
    endImp.parentNode.appendChild(rushBtn);
  }
  var rushWepPopup = document.createElement('div');
  rushWepPopup.className = 'screen hidden';
  rushWepPopup.style.cssText = 'z-index:34;background:rgba(8,8,18,0.96);';
  rushWepPopup.innerHTML =
    '<h1 style="color:#ff0055;text-shadow:0 0 16px #ff0055;font-size:24px;">👹 BOSS RUSH — CHOOSE YOUR WEAPON</h1>' +
    '<p style="font-size:12px;color:#b8b8d9;margin:6px 0 14px 0;">Defeat 3 Cyber Bosses back-to-back! <b>[F] / Left-Click</b> to Attack • <b>[E]</b> for EMP Nova</p>' +
    '<div class="mode-row" style="gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn-play" data-rwep="RIFLE" style="padding:12px 16px;">🔵 PLASMA RIFLE</button>' +
      '<button type="button" class="btn-code" data-rwep="SHOTGUN" style="padding:12px 16px;">🟣 SCATTER SHOTGUN</button>' +
      '<button type="button" class="btn-hard" data-rwep="RAIL" style="padding:12px 16px;">🟡 RAILGUN SNIPER</button>' +
      '<button type="button" class="btn-easy" data-rwep="SWORD" style="padding:12px 16px;">⚔️ CYBER KATANA</button>' +
    '</div>' +
    '<button type="button" class="btn-home" id="cancelRushWepBtn" style="margin-top:14px;">← CANCEL</button>';
  document.querySelector('.game-box').appendChild(rushWepPopup);
  rushWepPopup.querySelectorAll('[data-rwep]').forEach(function(btn) {
    btn.onclick = function() {
      pvpWeapon = btn.getAttribute('data-rwep');
      rushWepPopup.classList.add('hidden');
      startBossRush();
    };
  });
  document.getElementById('cancelRushWepBtn').onclick = function() {
    rushWepPopup.classList.add('hidden');
  };
  rushBtn.onclick = function() {
    rushWepPopup.classList.remove('hidden');
  };
})();
// =========================================================================
// MEGA EXPANSION (PART 2 OF 2 — 3-STAGE BOSS RUSH COMBAT & RENDERING)
// =========================================================================
function startBossRush() {
  mode = 'BOSS_RUSH';
  isPrestigeMode = false;
  isPrestige2Mode = false;
  gravFlipped = false;
  bossRushStage = 1;
  rushPlayerHp = 100;
  rushInvuln = 60;
  rushBullets = [];
  rushSwordHitCd = 0;
  pvpUltCharge = 0;
  pvpShootCd = 0;
  swordSlashTimer = 0;
  pvpProjectiles = [];
  camX = 0; camY = 0; keys = {};
  spikes = []; drones = []; goal = null;
  activeLasers = []; activePads = []; activePortals = [];
  activeSwitches = []; activeDoors = []; activeGravZones = [];
  activePhasePlats = []; activeTurrets = []; turretBullets = [];
  activeFlippers = []; activeDashCrystals = []; activeSlowZones = [];
  activeGrapples = []; activeWarpRings = []; activeMeteors = [];
  meteorSpawners = []; activeSentinels = []; activeLava = null;
  plats = [
    { x: 20, y: 390, w: 820, h: 40 },
    { x: 80, y: 295, w: 180, h: 16 },
    { x: 600, y: 295, w: 180, h: 16 },
    { x: 330, y: 210, w: 200, h: 16 }
  ];
  p.x = 120; p.y = 330; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  runStart = performance.now();
  elapsed = 0;
  if (typeof touchAtkBtn !== 'undefined' && touchAtkBtn) touchAtkBtn.classList.remove('hidden');
  homeScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  state = 'PLAY';
  loadBossRushStage(1);
}
function loadBossRushStage(stageNum) {
  bossRushStage = stageNum;
  rushBullets = [];
  pvpProjectiles = [];
  if (stageNum === 1) {
    rushBoss = { name: 'MK-I SENTINEL TITAN', x: 680, y: 310, w: 54, h: 80, vx: -3.2, hp: 320, maxHp: 320, timer: 68, col: '#ff5400' };
    showToast('👹 BOSS 1/3: MK-I SENTINEL TITAN!');
  } else if (stageNum === 2) {
    rushBoss = { name: 'VALKYRIE DRONE QUEEN', x: 430, y: 95, w: 50, h: 50, vx: 4.0, hp: 400, maxHp: 400, timer: 52, col: '#f15bb5' };
    showToast('👑 BOSS 2/3: VALKYRIE DRONE QUEEN!');
  } else {
    rushBoss = { name: 'OMEGA ARCHITECT PRIME', x: 430, y: 85, w: 60, h: 60, vx: 5.2, hp: 500, maxHp: 500, timer: 40, col: '#00f5d4' };
    showToast('🌌 FINAL BOSS 3/3: OMEGA ARCHITECT PRIME!');
  }
}
// Wire All 4 Weapons (Rifle, Shotgun, Railgun, Cyber Katana) + Ultimate Nova into Boss Rush
var _prevFireRush = window.fireActiveWeapon;
window.fireActiveWeapon = function() {
  if (state === 'PLAY' && mode === 'BOSS_RUSH') {
    if (pvpWeapon === 'SWORD') {
      if (swordSlashTimer > 0) return;
      swordSlashTimer = 14;
      swordComboStep = (swordComboStep % 3) + 1;
      pvpShootCd = 16;
      p.x = Math.max(0, Math.min(832, p.x + p.dir * 26));
      playSfx('djump');
      spawnParts(p.x + 14 + p.dir * 24, p.y + 22, '#00ff88', 12);
      // Parry Boss Projectiles back at the Boss!
      var slashZone = { x: p.dir === 1 ? p.x + 10 : p.x - 54, y: p.y - 6, w: 72, h: 56 };
      for (var b = rushBullets.length - 1; b >= 0; b--) {
        var rb = rushBullets[b];
        if (hit(slashZone, rb)) {
          pvpProjectiles.push({
            owner: 'PLAYER', x: rb.x, y: rb.y, w: 18, h: 10,
            vx: (rushBoss && rushBoss.x >= p.x ? 1 : -1) * 14,
            vy: rushBoss ? ((rushBoss.y + 25 - rb.y) * 0.04) : 0,
            dmg: 65, col: '#00ff88'
          });
          rushBullets.splice(b, 1);
          playSfx('unlock');
          showToast('⚔️ BOSS BOLT PARRIED!');
        }
      }
      return;
    }
    if (pvpShootCd > 0) return;
    var bx = p.dir === 1 ? p.x + p.w + 4 : p.x - 14;
    var by = p.y + 18;
    if (pvpWeapon === 'SHOTGUN') {
      pvpShootCd = 32;
      playSfx('crumble');
      [-1.8, 0, 1.8].forEach(function(vyOff) {
        pvpProjectiles.push({ owner: 'PLAYER', x: bx, y: by, w: 11, h: 6, vx: p.dir * 10, vy: vyOff, dmg: 20, life: 28, col: '#9b5de5' });
      });
    } else if (pvpWeapon === 'RAIL') {
      pvpShootCd = 42;
      playSfx('djump');
      pvpProjectiles.push({ owner: 'PLAYER', x: bx, y: by - 1, w: 28, h: 8, vx: p.dir * 17, vy: 0, dmg: 60, col: '#ffd700' });
    } else {
      pvpShootCd = 18;
      playSfx('jump');
      pvpProjectiles.push({ owner: 'PLAYER', x: bx, y: by, w: 14, h: 6, vx: p.dir * 11.5, vy: 0, dmg: 25, col: '#00f3ff' });
    }
    return;
  }
  if (_prevFireRush) _prevFireRush();
};
var _prevUltRush = triggerUltimateNova;
triggerUltimateNova = function() {
  if (state === 'PLAY' && mode === 'BOSS_RUSH' && pvpUltCharge >= 100 && rushBoss) {
    pvpUltCharge = 0;
    rushInvuln = 150;
    rushBullets = [];
    rushBoss.hp -= 110;
    playSfx('win');
    spawnParts(rushBoss.x + rushBoss.w / 2, rushBoss.y + rushBoss.h / 2, '#00f5d4', 45);
    showToast('⚡ EMP NOVA BLASTED BOSS FOR 110 DMG!');
    return;
  }
  if (_prevUltRush) _prevUltRush();
};
document.querySelector('.game-box').addEventListener('mousedown', function(e) {
  if (state === 'PLAY' && mode === 'BOSS_RUSH' && e.button === 0) window.fireActiveWeapon();
});
window.addEventListener('keydown', function(e) {
  if (state === 'PLAY' && mode === 'BOSS_RUSH' && !e.repeat) {
    if (e.code === 'KeyF' || e.code === 'ShiftLeft') window.fireActiveWeapon();
    if (e.code === 'KeyE' || e.code === 'KeyX') triggerUltimateNova();
  }
});
function damageRushPlayer(amt) {
  if (rushInvuln > 0 || state !== 'PLAY') return;
  rushPlayerHp = Math.max(0, rushPlayerHp - amt);
  rushInvuln = 40;
  playSfx('die');
  spawnParts(p.x + 14, p.y + 23, '#ff0055', 16);
  if (rushPlayerHp <= 0) {
    state = 'OVER';
    if (typeof touchAtkBtn !== 'undefined' && touchAtkBtn) touchAtkBtn.classList.add('hidden');
    document.getElementById('endTitle').textContent = '💀 DEFEATED IN BOSS RUSH';
    document.getElementById('endTitle').style.color = '#ff0055';
    document.getElementById('endStats').innerHTML =
      'Fell at <b>Boss ' + bossRushStage + '/3 (' + rushBoss.name + ')</b><br>Time: <b>' + fmtTime(elapsed) + '</b>';
    endScreen.classList.remove('hidden');
  }
}
function advanceOrWinBossRush() {
  playSfx('win');
  spawnParts(rushBoss.x + rushBoss.w / 2, rushBoss.y + rushBoss.h / 2, '#ffd700', 40);
  if (bossRushStage < 3) {
    rushPlayerHp = Math.min(100, rushPlayerHp + 40);
    loadBossRushStage(bossRushStage + 1);
  } else {
    state = 'OVER';
    if (typeof touchAtkBtn !== 'undefined' && touchAtkBtn) touchAtkBtn.classList.add('hidden');
    addCoins(400);
    store.set('cr_boss_rush_won', '1');
    document.getElementById('endTitle').textContent = '👑 BOSS RUSH CHAMPION!';
    document.getElementById('endTitle').style.color = '#ffd700';
    document.getElementById('endStats').innerHTML =
      'You defeated all 3 Cyber Bosses back-to-back!<br>Time: <b>' + fmtTime(elapsed) + '</b> | Reward: <b>+400 🪙</b>';
    endScreen.classList.remove('hidden');
  }
}
var _prevUpdateRush = update;
update = function() {
  _prevUpdateRush();
  if (state !== 'PLAY' || mode !== 'BOSS_RUSH' || !rushBoss) return;
  camX = 0; camY = 0;
  if (p.x < 0) p.x = 0;
  if (p.x + p.w > 860) p.x = 860 - p.w;
  if (pvpShootCd > 0) pvpShootCd--;
  if (rushInvuln > 0) rushInvuln--;
  if (rushSwordHitCd > 0) rushSwordHitCd--;
  timerDisplay.textContent = '❤️ ' + rushPlayerHp + ' HP | ⚡ ULT: ' + Math.min(100, pvpUltCharge) + '%';
  hud.textContent = '👹 [' + bossRushStage + '/3] ' + rushBoss.name + ' (' + Math.max(0, rushBoss.hp) + ' HP)';
  // Cyber Katana Melee Hit Detection vs Rush Boss
  if (swordSlashTimer > 0) {
    swordSlashTimer--;
    var bladeBox = { x: p.dir === 1 ? p.x + 12 : p.x - 52, y: p.y - 4, w: 68, h: 52 };
    if (rushSwordHitCd === 0 && hit(bladeBox, rushBoss)) {
      rushSwordHitCd = 16;
      var slashDmg = swordComboStep === 3 ? 75 : 50;
      rushBoss.hp -= slashDmg;
      pvpUltCharge = Math.min(100, pvpUltCharge + 22);
      spawnParts(rushBoss.x + rushBoss.w / 2, rushBoss.y + rushBoss.h / 2, '#00ff88', 14);
      if (rushBoss.hp <= 0) { advanceOrWinBossRush(); return; }
    }
  }
  // Boss Movement & Attacks
  rushBoss.x += rushBoss.vx;
  if (rushBoss.x < 50 || rushBoss.x + rushBoss.w > 810) rushBoss.vx *= -1;
  rushBoss.timer--;
  if (rushBoss.timer <= 0) {
    if (bossRushStage === 1) {
      rushBoss.timer = 65;
      var dirToP = p.x >= rushBoss.x ? 1 : -1;
      rushBullets.push({ x: rushBoss.x + 20, y: 368, w: 22, h: 22, vx: dirToP * 6.5, vy: 0, col: '#ff5400' });
    } else if (bossRushStage === 2) {
      rushBoss.timer = 50;
      for (var s = -1; s <= 1; s++) {
        rushBullets.push({ x: rushBoss.x + 25, y: rushBoss.y + 40, w: 12, h: 12, vx: s * 3.2, vy: 5.5, col: '#f15bb5' });
      }
    } else {
      rushBoss.timer = 38;
      var ang = Math.atan2((p.y + 20) - (rushBoss.y + 30), (p.x + 14) - (rushBoss.x + 30));
      rushBullets.push({ x: rushBoss.x + 30, y: rushBoss.y + 30, w: 14, h: 14, vx: Math.cos(ang) * 7.2, vy: Math.sin(ang) * 7.2, col: '#00f5d4' });
    }
  }
  if (hit(p, rushBoss)) damageRushPlayer(20);
  // Player Projectiles vs Rush Boss
  for (var i = pvpProjectiles.length - 1; i >= 0; i--) {
    var pr = pvpProjectiles[i];
    pr.x += pr.vx;
    if (pr.vy) pr.y += pr.vy;
    if (pr.life !== undefined) {
      pr.life--;
      if (pr.life <= 0) { pvpProjectiles.splice(i, 1); continue; }
    }
    if (hit(pr, rushBoss)) {
      rushBoss.hp -= (pr.dmg || 25);
      pvpUltCharge = Math.min(100, pvpUltCharge + 10);
      spawnParts(pr.x, pr.y, '#ffd700', 8);
      pvpProjectiles.splice(i, 1);
      if (rushBoss.hp <= 0) { advanceOrWinBossRush(); return; }
      continue;
    }
    if (pr.x < -30 || pr.x > 890) pvpProjectiles.splice(i, 1);
  }
  // Boss Bullets vs Player
  for (var b = rushBullets.length - 1; b >= 0; b--) {
    var rb = rushBullets[b];
    rb.x += rb.vx;
    rb.y += rb.vy;
    if (hit(rb, p)) {
      damageRushPlayer(18);
      rushBullets.splice(b, 1);
      continue;
    }
    if (rb.x < -40 || rb.x > 900 || rb.y > 460) rushBullets.splice(b, 1);
  }
};
var _prevDrawRush = draw;
draw = function() {
  _prevDrawRush();
  if (state !== 'PLAY' || mode !== 'BOSS_RUSH' || !rushBoss) return;
  // Boss Body & Top Health Bar
  ctx.fillStyle = '#141629';
  ctx.fillRect(rushBoss.x, rushBoss.y, rushBoss.w, rushBoss.h);
  ctx.strokeStyle = rushBoss.col;
  ctx.lineWidth = 3;
  ctx.strokeRect(rushBoss.x, rushBoss.y, rushBoss.w, rushBoss.h);
  ctx.fillStyle = rushBoss.col;
  ctx.fillRect(rushBoss.x + 10, rushBoss.y + 14, rushBoss.w - 20, 10);
  ctx.fillStyle = '#090910';
  ctx.fillRect(230, 18, 400, 12);
  ctx.fillStyle = rushBoss.col;
  ctx.fillRect(232, 20, Math.max(0, (rushBoss.hp / rushBoss.maxHp) * 396), 8);
  // Render Equipped Cyber Katana & Slash Arc in Boss Rush
  var handX = p.x + 14 + p.dir * 8;
  var handY = p.y + 24;
  if (swordSlashTimer > 0) {
    ctx.strokeStyle = swordComboStep === 3 ? '#ffd700' : '#00ff88';
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (p.dir === 1) ctx.arc(p.x + 18, p.y + 22, 42, -1.1, 1.1);
    else ctx.arc(p.x + 10, p.y + 22, 42, Math.PI - 1.1, Math.PI + 1.1);
    ctx.stroke();
  } else if (pvpWeapon === 'SWORD') {
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(handX, handY);
    ctx.lineTo(handX + p.dir * 26, handY - 22);
    ctx.stroke();
  }
  for (var i = 0; i < pvpProjectiles.length; i++) {
    var pr = pvpProjectiles[i];
    ctx.fillStyle = pr.col;
    ctx.fillRect(pr.x, pr.y, pr.w, pr.h);
  }
  for (var b = 0; b < rushBullets.length; b++) {
    var rb = rushBullets[b];
    ctx.fillStyle = rb.col;
    ctx.fillRect(rb.x, rb.y, rb.w, rb.h);
  }
};
var _prevRetryRush = document.getElementById('retryBtn').onclick;
document.getElementById('retryBtn').onclick = function() {
  if (mode === 'BOSS_RUSH') { startBossRush(); return; }
  _prevRetryRush();
};
function loop() { update(); draw(); requestAnimationFrame(loop); }
renderMenus();
updatePartyUI();
loop();
</script>
<script>
// =========================================================================
// PART 1A: CUSTOM WEAPON SKINS (SHOP + PROJECTILE COLORS)
// =========================================================================
var ownedWepSkins = JSON.parse(store.get('cr_wep_skins', '["default"]'));
var eqWepSkin = store.get('cr_eq_wep_skin', 'default');

var weaponSkins = [
  { id: 'default', name: 'Default Cyber', price: 0, primary: '#00f3ff', secondary: '#00ff88', rail: '#ffd700', shot: '#9b5de5' },
  { id: 'crimson', name: '🔥 Crimson Plasma', price: 180, primary: '#ff0055', secondary: '#ff5400', rail: '#ffbe0b', shot: '#ff0055' },
  { id: 'gold',    name: '👑 Solar Sovereign', price: 280, primary: '#ffd700', secondary: '#ffffff', rail: '#ffbe0b', shot: '#ff9e00' },
  { id: 'venom',   name: '☣️ Toxic Venom', price: 360, primary: '#00ff88', secondary: '#ccff00', rail: '#00ff88', shot: '#10b981' },
  { id: 'void',    name: '🌌 Void Eclipse', price: 480, primary: '#9b5de5', secondary: '#f15bb5', rail: '#e0aaff', shot: '#7209b7' },
  { id: 'chroma',  name: '🌈 Hyper Chroma', price: 650, primary: 'rainbow', secondary: 'rainbow', rail: 'rainbow', shot: 'rainbow' }
];

function getActiveWeaponColors() {
  var sk = weaponSkins.find(function(w) { return w.id === eqWepSkin; }) || weaponSkins.at(0);
  if (sk.primary === 'rainbow') {
    var h1 = (frame * 8) % 360, h2 = (h1 + 140) % 360;
    return { primary: 'hsl('+h1+',100%,55%)', secondary: 'hsl('+h2+',100%,60%)', rail: 'hsl('+h1+',100%,65%)', shot: 'hsl('+h2+',100%,55%)' };
  }
  return sk;
}

(function() {
  var shopRow = document.querySelector('#panelShop > div:nth-child(2)');
  if (shopRow) {
    var wepCol = document.createElement('div');
    wepCol.style.cssText = 'flex:1;background:#141629;border:1px solid #2d3159;border-radius:8px;padding:8px;overflow-y:auto;';
    wepCol.innerHTML = '<div class="sec-title" style="margin-bottom:6px;color:#ffd700;">Weapon Skins</div><div id="shopWepSkinsList" style="display:flex;flex-direction:column;gap:5px;"></div>';
    shopRow.appendChild(wepCol);
  }
})();

var _origRenderShopWep = renderShop;
renderShop = function() {
  _origRenderShopWep();
  var wList = document.getElementById('shopWepSkinsList');
  if (!wList) return;
  wList.innerHTML = '';
  if (username === '4DM1N') weaponSkins.forEach(function(w) { if (!ownedWepSkins.includes(w.id)) ownedWepSkins.push(w.id); });
  weaponSkins.forEach(function(ws) {
    var isOwned = ownedWepSkins.includes(ws.id);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn' + (eqWepSkin === ws.id ? ' selected' : '');
    btn.style.cssText = 'width:100%;text-align:left;';
    btn.textContent = isOwned ? (eqWepSkin === ws.id ? '✓ ' : '') + ws.name : ws.name + ' — ' + ws.price + '🪙';
    btn.onclick = function() {
      if (isOwned) { eqWepSkin = ws.id; store.set('cr_eq_wep_skin', eqWepSkin); renderShop(); }
      else if (coins >= ws.price) { addCoins(-ws.price); ownedWepSkins.push(ws.id); store.set('cr_wep_skins', JSON.stringify(ownedWepSkins)); eqWepSkin = ws.id; store.set('cr_eq_wep_skin', eqWepSkin); playSfx('unlock'); renderShop(); }
      else showToast('NEED ' + ws.price + ' COINS!');
    };
    wList.appendChild(btn);
  });
};

var _origFireWeaponSkin = window.fireActiveWeapon;
window.fireActiveWeapon = function() {
  var beforeLen = Array.isArray(pvpProjectiles) ? pvpProjectiles.length : 0;
  if (_origFireWeaponSkin) _origFireWeaponSkin();
  if (Array.isArray(pvpProjectiles) && pvpProjectiles.length > beforeLen) {
    var cols = getActiveWeaponColors();
    for (var i = beforeLen; i < pvpProjectiles.length; i++) {
      var pr = pvpProjectiles.at(i);
      if (pr && pr.owner === 'PLAYER') pr.col = pvpWeapon === 'RAIL' ? cols.rail : (pvpWeapon === 'SHOTGUN' ? cols.shot : cols.primary);
    }
  }
};
</script>

<script>
// =========================================================================
// PART 1B: DAILY CHALLENGE FIX (1 MODIFIER + 1 FEATURE + STREAK)
// =========================================================================
var dailyStreak = parseInt(store.get('cr_daily_streak', '0'), 10);
function getYesterdayStr() { var d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); }
(function() {
  var lastDone = store.get('cr_daily_date', ''), todayStr = new Date().toISOString().slice(0, 10);
  if (lastDone && lastDone !== todayStr && lastDone !== getYesterdayStr()) { dailyStreak = 0; store.set('cr_daily_streak', '0'); }
})();

getDailySeedAndMods = function() {
  var today = new Date().toISOString().slice(0, 10), hash = 0;
  for (var i = 0; i < today.length; i++) hash = ((hash << 5) - hash) + today.charCodeAt(i);
  hash = Math.abs(hash) + 1337;
  var modifiers = [
    { id: 'lowg', name: '🌙 Low Gravity' }, { id: 'turbo', name: '⚡ Hyper Speed' },
    { id: 'lava', name: '🔥 Rising Plasma' }, { id: 'blackout', name: '🌫️ Neon Blackout' },
    { id: 'wind', name: '💨 Headwind Gale' }, { id: 'fragile', name: '💥 Fragile World' }
  ];
  var features = [
    { id: 'flippers', name: '🔄 Gravity Orbs' }, { id: 'sentinels', name: '⚔️ Sentinel Bots' },
    { id: 'crystals', name: '⚡ Dash Crystals' }, { id: 'grapples', name: '🧲 Grapple Nodes' },
    { id: 'pads', name: '🟩 Jump Pads' }, { id: 'meteors', name: '☄️ Meteor Storm' }
  ];
  return { today: today, seed: hash, mods: Array.of(modifiers.at(hash % modifiers.length), features.at(Math.floor(hash / 7) % features.length)) };
};

(function() {
  var spPanel = document.getElementById('panelSingle'), btn = document.getElementById('dailyChallengeBtn');
  if (!spPanel || !btn) return;
  var topRow = spPanel.querySelector('.mode-row');
  var pill = document.createElement('div');
  pill.id = 'dailyComboPill';
  pill.style.cssText = 'font-size:10px;background:#141629;border:1px solid #2d3159;border-radius:6px;padding:3px 10px;letter-spacing:0.6px;display:inline-block;';
  if (topRow) spPanel.insertBefore(pill, topRow.nextSibling);

  updateDailyButtonUI = function() {
    var info = getDailySeedAndMods();
    dailyBestDone = store.get('cr_daily_date', '') === info.today;
    var streakTxt = dailyStreak > 0 ? ' 🔥' + dailyStreak + 'd' : '';
    btn.style.cssText = 'padding:5px 10px;font-size:11px;white-space:nowrap;';
    btn.textContent = dailyBestDone ? ('📅 DAILY ✓' + streakTxt) : ('📅 DAILY (+150🪙' + streakTxt + ')');
    btn.style.borderColor = dailyBestDone ? '#00ff88' : '#ffd700';
    btn.style.color = dailyBestDone ? '#00ff88' : '#ffd700';
    var m1 = info.mods.at(0), m2 = info.mods.at(1);
    if (pill && m1 && m2) pill.innerHTML = '<span style="color:#ffd700;font-weight:bold;">TODAY\'S DAILY:</span> <span style="color:#00f3ff;font-weight:bold;">' + m1.name + '</span> + <span style="color:#f15bb5;font-weight:bold;">' + m2.name + '</span>';
  };

  startDailyChallenge = function(resetTimer) {
    var info = getDailySeedAndMods(), m1 = info.mods.at(0), m2 = info.mods.at(1);
    dailyActiveMods = Array.of(m1.id, m2.id);
    isDailyMode = true; mode = 'DAILY'; isFullCamp = false;
    if (resetTimer) { deaths = 0; runStart = performance.now(); elapsed = 0; }
    lvlStart = performance.now();
    buildCustomRaceTrack('EASY', info.seed, 160);
    isPrestigeMode = true; isPrestige2Mode = true; gravFlipped = false;
    activeLasers=[];activePads=[];activePortals=[];activeSwitches=[];activeDoors=[];activeGravZones=[];
    activePhasePlats=[];activeTurrets=[];turretBullets=[];activeFlippers=[];activeDashCrystals=[];
    activeSlowZones=[];activeGrapples=[];activeWarpRings=[];activeMeteors=[];meteorSpawners=[];activeSentinels=[];
    activeLava = dailyActiveMods.includes('lava') ? { y: 475, spd: 0.16 } : null;

    if (dailyActiveMods.includes('fragile')) plats.forEach(function(pl, i) { if (i > 0 && i < plats.length - 1 && !pl.type && pl.w <= 150) { pl.type = 'crumble'; pl.h = 22; } });
    if (dailyActiveMods.includes('meteors')) meteorSpawners.push({ x1: 250, x2: 3200, rate: 58, timer: 20 });
    if (dailyActiveMods.includes('sentinels')) plats.forEach(function(pl, i) { if (i > 1 && i < plats.length - 1 && i % 2 === 0 && pl.w >= 100 && !pl.type) activeSentinels.push({ x: pl.x + pl.w - 34, y: pl.y - 46, w: 28, h: 46, minX: pl.x + 6, maxX: pl.x + pl.w - 32, dir: -1, walk: 0, state: 'PATROL', timer: 0 }); });
    if (dailyActiveMods.includes('flippers')) {
      for (var f = 2; f < plats.length - 3; f += 4) {
        var p1 = plats.at(f), p2 = plats.at(f + 1);
        if (p1 && p2) { plats.push({ x: p1.x + 15, y: 48, w: Math.max(180, (p2.x + p2.w) - p1.x), h: 22 }); activeFlippers.push({ x: p1.x + p1.w / 2, y: p1.y - 38, r: 14, toFlip: true }); activeFlippers.push({ x: p2.x + p2.w / 2, y: 92, r: 14, toFlip: false }); }
      }
    }
    if (dailyActiveMods.includes('crystals')) plats.forEach(function(cp, i) { if (i > 0 && i < plats.length - 1 && i % 2 === 1) activeDashCrystals.push({ x: cp.x + cp.w + 40, y: cp.y - 35, r: 13, cd: 0 }); });
    if (dailyActiveMods.includes('grapples')) plats.forEach(function(gp, i) { if (i > 0 && i < plats.length - 1 && i % 2 === 1) activeGrapples.push({ x: gp.x + gp.w / 2, y: gp.y - 120, range: 155 }); });
    if (dailyActiveMods.includes('pads')) plats.forEach(function(pp, i) { if (i > 0 && i < plats.length - 1 && i % 2 === 1 && pp.w >= 70 && !pp.type) activePads.push({ x: pp.x + pp.w / 2 - 15, y: pp.y - 12, w: 30, h: 12, power: -16.5 }); });

    p.x = 60; p.y = 260; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1; camX = 0; camY = 0; keys = {};
    hud.textContent = '📅 DAILY [' + m1.name + ' + ' + m2.name + '] | DEATHS: ' + deaths;
    homeScreen.classList.add('hidden'); endScreen.classList.add('hidden'); state = 'PLAY';
  };
  btn.onclick = function() { startDailyChallenge(true); };
  updateDailyButtonUI();
})();

var _prevUpdDaily = update;
update = function() {
  var wasD = isDailyMode, prevS = state, prevDt = store.get('cr_daily_date', '');
 if (state === 'PLAY' && isDailyMode) {
  // Keep the normal two-jump allowance in Daily Challenges.
  if (p.ground) p.jumps = 2;

  if (dailyActiveMods.includes('wind') && !p.ground) {
    p.x = Math.max(0, p.x - 1.45);
    if (frame % 6 === 0) parts.push({
      x: camX + 860, y: Math.random() * 400, vx: -12, vy: 0.5,
      col: 'rgba(0,243,255,0.45)', a: 0.8
    });
  }
}

  _prevUpdDaily();
  if (wasD && prevS === 'PLAY' && state === 'OVER') {
    var todayStr = new Date().toISOString().slice(0, 10);
    if (prevDt !== todayStr) {
      dailyStreak = (prevDt === getYesterdayStr()) ? (dailyStreak + 1) : 1;
      store.set('cr_daily_streak', String(dailyStreak));
      store.set('cr_daily_best_streak', String(Math.max(dailyStreak, parseInt(store.get('cr_daily_best_streak', '0'), 10))));
      document.getElementById('endStats').innerHTML += '<br><span style="color:#ffbe0b;font-weight:bold;">🔥 DAILY STREAK: ' + dailyStreak + ' DAY' + (dailyStreak > 1 ? 'S' : '') + '!</span>';
    }
    updateDailyButtonUI();
  }
};

var _prevDrwDaily = draw;
draw = function() {
  _prevDrwDaily();
  if (state === 'PLAY' && isDailyMode && dailyActiveMods.includes('blackout')) {
    var sx = (p.x + 14) - camX, sy = (p.y + 23) - camY;
    ctx.save();
    var grad = ctx.createRadialGradient(sx, sy, 55, sx, sy, 185);
    grad.addColorStop(0, 'rgba(8,8,16,0)'); grad.addColorStop(0.7, 'rgba(8,8,16,0.86)'); grad.addColorStop(1, 'rgba(8,8,16,0.98)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 860, 440); ctx.restore();
  }
};
</script>

<script>
// =========================================================================
// PART 2B-1: 3,200PX CTF ARENA GENERATOR, MATCH LAUNCHER & COMBAT CONTROLS
// =========================================================================
function buildLargeCtfMap(choice) {
  spikes=[];drones=[];goal=null;activeLasers=[];activePads=[];activePortals=[];activeSwitches=[];activeDoors=[];
  activeGravZones=[];activePhasePlats=[];activeTurrets=[];turretBullets=[];activeFlippers=[];activeDashCrystals=[];
  activeSlowZones=[];activeGrapples=[];activeWarpRings=[];activeMeteors=[];meteorSpawners=[];activeSentinels=[];activeLava=null;
  if (choice === 'CUSTOM') {
    plats = JSON.parse(JSON.stringify(customCtfMap.plats)); spikes = JSON.parse(JSON.stringify(customCtfMap.spikes || []));
    activePads = JSON.parse(JSON.stringify(customCtfMap.pads || [])); activeDashCrystals = JSON.parse(JSON.stringify(customCtfMap.crystals || []));
    activeGrapples = JSON.parse(JSON.stringify(customCtfMap.grapples || []));
    return { blue: { ...customCtfMap.blueBase }, red: { ...customCtfMap.redBase } };
  }
  if (choice === 'NEBULA') {
    plats = [{x:0,y:350,w:340,h:90},{x:430,y:290,w:180,h:22},{x:700,y:210,w:160,h:22},{x:960,y:320,w:320,h:120},{x:1380,y:240,w:240,h:22},{x:1380,y:120,w:240,h:18},{x:1720,y:320,w:320,h:120},{x:2140,y:210,w:160,h:22},{x:2390,y:290,w:180,h:22},{x:2660,y:350,w:360,h:90}];
    spikes = [{x:1090,y:300,w:60,h:20},{x:1850,y:300,w:60,h:20}];
    activeDashCrystals = [{x:640,y:235,r:13,cd:0},{x:1320,y:200,r:13,cd:0},{x:1680,y:200,r:13,cd:0},{x:2340,y:235,r:13,cd:0}];
    activeGrapples = [{x:910,y:170,range:155},{x:1500,y:165,range:145},{x:2090,y:170,range:155}];
    drones = [{x:1480,y:205,min:1390,max:1600,spd:3.4}];
    return { blue: {x:95,y:310}, red: {x:2910,y:310} };
  }
  if (choice === 'REACTOR') {
    plats = [{x:0,y:360,w:360,h:80},{x:450,y:310,w:140,h:22},{x:680,y:230,w:110,h:20,type:'crumble'},{x:880,y:330,w:360,h:110},{x:1340,y:250,w:160,h:22,type:'move',mx:1320,mw:90,spd:2.2},{x:1660,y:250,w:160,h:22,type:'move',mx:1640,mw:90,spd:-2.2},{x:1960,y:330,w:360,h:110},{x:2410,y:230,w:110,h:20,type:'crumble'},{x:2610,y:310,w:140,h:22},{x:2840,y:360,w:360,h:80}];
    spikes = [{x:980,y:310,w:60,h:20},{x:1120,y:310,w:60,h:20},{x:2040,y:310,w:60,h:20},{x:2180,y:310,w:60,h:20}];
    activePads = [{x:545,y:298,w:30,h:12,power:-16.5},{x:2625,y:298,w:30,h:12,power:-16.5}];
    drones = [{x:1050,y:255,min:900,max:1220,spd:4.5},{x:2120,y:255,min:1980,max:2300,spd:-4.5}];
    return { blue: {x:100,y:320}, red: {x:3080,y:320} };
  }
  plats = [{x:0,y:360,w:420,h:80},{x:180,y:250,w:180,h:18},{x:510,y:310,w:220,h:22},{x:820,y:240,w:200,h:22},{x:840,y:365,w:260,h:75},{x:1190,y:290,w:340,h:24},{x:1260,y:175,w:200,h:18},{x:1620,y:365,w:260,h:75},{x:1700,y:240,w:200,h:22},{x:1990,y:310,w:220,h:22},{x:2300,y:360,w:440,h:80},{x:2360,y:250,w:180,h:18}];
  spikes = [{x:940,y:345,w:60,h:20},{x:1330,y:270,w:60,h:20},{x:1720,y:345,w:60,h:20}];
  activePads = [{x:1050,y:353,w:30,h:12,power:-16},{x:1640,y:353,w:30,h:12,power:-16}];
  drones = [{x:600,y:270,min:520,max:710,spd:3.2},{x:1360,y:225,min:1210,max:1510,spd:4},{x:2080,y:270,min:2000,max:2190,spd:-3.2}];
  return { blue: {x:95,y:320}, red: {x:2620,y:320} };
}

function startCtfMatch() {
  mode = 'CTF'; isPrestigeMode = true; isPrestige2Mode = true; gravFlipped = false;
  deaths = 0; runStart = performance.now(); elapsed = 0; camX = 0; camY = 0; keys = {};
  var bases = buildLargeCtfMap(ctfMapChoice);
  ctfScore = { BLUE: 0, RED: 0 }; pvpPlayerHp = 100; pvpInvuln = 60; pvpShootCd = 0; swordSlashTimer = 0; ctfRespawnTimer = 0; pvpProjectiles = [];
  ctfFlags = { BLUE: { baseX: bases.blue.x, baseY: bases.blue.y, x: bases.blue.x, y: bases.blue.y, carrierId: null, droppedTimer: 0 }, RED: { baseX: bases.red.x, baseY: bases.red.y, x: bases.red.x, y: bases.red.y, carrierId: null, droppedTimer: 0 } };
  p.x = bases.blue.x + 25; p.y = bases.blue.y - 25; p.vx = 0; p.vy = 0; p.jumps = 2; p.dir = 1;
  ctfUnits = []; var botSkins = Array.of(1, 2, 4, 8);
  for (var i = 1; i < Math.max(2, raceCount); i++) {
    var team = (i % 2 === 1) ? 'RED' : 'BLUE', sp = team === 'BLUE' ? bases.blue : bases.red;
    ctfUnits.push({ id: 'ctf_bot_' + i, name: team + ' BOT ' + i, team: team, x: sp.x, y: sp.y - 25, w: 28, h: 46, vx: 0, vy: 0, jumps: 2, ground: false, dir: team === 'BLUE' ? 1 : -1, walk: 0, hp: 100, invuln: 40, shootCd: 35 + i * 10, respawn: 0, skinIdx: team === 'BLUE' ? 0 : botSkins.at(i % botSkins.length) });
  }
  var tAtk = document.getElementById('touchAtk'); if (tAtk) tAtk.classList.remove('hidden');
  homeScreen.classList.add('hidden'); endScreen.classList.add('hidden'); state = 'PLAY';
  showToast('🚩 PUSH EAST & CAPTURE THE RED FLAG!');
}

function finishCtfMatch(blueWon) {
  if (state === 'OVER') return; state = 'OVER';
  var tAtk = document.getElementById('touchAtk'); if (tAtk) tAtk.classList.add('hidden');
  playSfx(blueWon ? 'win' : 'die'); if (blueWon) addCoins(220);
  document.getElementById('endTitle').textContent = blueWon ? '🚩 BLUE TEAM VICTORY!' : '💀 RED TEAM CAPTURED 3 FLAGS!';
  document.getElementById('endTitle').style.color = blueWon ? '#00f3ff' : '#ff0055';
  document.getElementById('endStats').innerHTML = 'Final Score: <b>BLUE ' + ctfScore.BLUE + ' — ' + ctfScore.RED + ' RED</b><br>Time: <b>' + fmtTime(elapsed) + '</b>' + (blueWon ? ' | Reward: <b>+220 🪙</b>' : '');
  endScreen.classList.remove('hidden');
}

function dropFlagIfCarried(id) {
  if (!ctfFlags) return;
  ['BLUE', 'RED'].forEach(function(s) { if (ctfFlags[s].carrierId === id) { ctfFlags[s].carrierId = null; ctfFlags[s].droppedTimer = 420; showToast('⚠️ ' + s + ' FLAG DROPPED!'); } });
}

var _prevDieCtf = die;
die = function() {
  if (mode === 'CTF') { if (ctfRespawnTimer === 0) { playSfx('die'); spawnParts(p.x + 14, p.y + 23, '#ff0055', 20); dropFlagIfCarried('PLAYER'); ctfRespawnTimer = 110; showToast('💥 CRASHED! RESPAWNING...'); } return; }
  _prevDieCtf();
};

var _prevFireCtf = window.fireActiveWeapon;
window.fireActiveWeapon = function() {
  if (state === 'PLAY' && mode === 'CTF' && ctfRespawnTimer === 0) {
    if (pvpWeapon === 'SWORD') {
      if (swordSlashTimer > 0) return;
      swordSlashTimer = 14; swordComboStep = (swordComboStep % 3) + 1; swordHitIds = []; pvpShootCd = 16;
      p.x = Math.max(0, p.x + p.dir * 26); playSfx('djump'); spawnParts(p.x + 14 + p.dir * 24, p.y + 22, getActiveWeaponColors().secondary, 12); return;
    }
    if (pvpShootCd > 0) return;
    var cols = getActiveWeaponColors(), bx = p.dir === 1 ? p.x + p.w + 4 : p.x - 14, by = p.y + 18;
    if (pvpWeapon === 'SHOTGUN') { pvpShootCd = 34; playSfx('crumble'); [-1.8, 0, 1.8].forEach(function(v) { pvpProjectiles.push({ owner: 'PLAYER', team: 'BLUE', x: bx, y: by, w: 11, h: 6, vx: p.dir * 9.5, vy: v, dmg: 18, life: 28, col: cols.shot }); }); }
    else if (pvpWeapon === 'RAIL') { pvpShootCd = 46; playSfx('djump'); pvpProjectiles.push({ owner: 'PLAYER', team: 'BLUE', x: bx, y: by - 1, w: 28, h: 8, vx: p.dir * 16.5, vy: 0, dmg: 55, pierce: true, col: cols.rail }); }
    else { pvpShootCd = 20; playSfx('jump'); pvpProjectiles.push({ owner: 'PLAYER', team: 'BLUE', x: bx, y: by, w: 14, h: 6, vx: p.dir * 11, vy: 0, dmg: 25, col: cols.primary }); }
    return;
  }
  if (_prevFireCtf) _prevFireCtf();
};
document.querySelector('.game-box').addEventListener('mousedown', function(e) { if (state === 'PLAY' && mode === 'CTF' && e.button === 0) window.fireActiveWeapon(); });
window.addEventListener('keydown', function(e) { if (state === 'PLAY' && mode === 'CTF' && !e.repeat && (e.code === 'KeyF' || e.code === 'ShiftLeft')) window.fireActiveWeapon(); });
</script>

<script>
// =========================================================================
// PART 2B-2: CTF BOT AI, FLAG SCORING, RENDERING & LIVE RADAR BAR
// =========================================================================
var _prevUpdCtf = update;
update = function() {
  _prevUpdCtf();
  if (state !== 'PLAY' || mode !== 'CTF' || !ctfFlags) return;
  if (p.ground && p.jumps < 2) p.jumps = 2;
  if (pvpShootCd > 0) pvpShootCd--; if (pvpInvuln > 0) pvpInvuln--;

  var distM = Math.round((ctfFlags.RED.x - p.x) / 18);
  timerDisplay.textContent = '🚩 BLUE ' + ctfScore.BLUE + ' — ' + ctfScore.RED + ' RED';
  hud.textContent = '❤️ ' + pvpPlayerHp + ' HP | RED FLAG: ' + (distM > 0 ? '➡ ' + distM + 'm' : '⬅ ' + Math.abs(distM) + 'm');

  if (ctfRespawnTimer > 0) {
    ctfRespawnTimer--; p.x = ctfFlags.BLUE.baseX; p.y = ctfFlags.BLUE.baseY - 25; p.vx = 0; p.vy = 0;
    if (ctfRespawnTimer === 0) { pvpPlayerHp = 100; pvpInvuln = 75; showToast('⚡ RESPAWNED!'); }
  } else if (ctfFlags.RED.carrierId === 'PLAYER' && Math.abs(p.vx) > 0.5) p.x -= p.dir * 0.75;

  if (swordSlashTimer > 0) {
    swordSlashTimer--;
    var sb = { x: p.dir === 1 ? p.x + 12 : p.x - 52, y: p.y - 4, w: 68, h: 52 };
    ctfUnits.forEach(function(u) {
      if (u.team === 'RED' && u.respawn === 0 && swordHitIds.indexOf(u.id) === -1 && hit(sb, u)) {
        swordHitIds.push(u.id); u.hp -= (swordComboStep === 3 ? 65 : 42); u.x = Math.max(10, u.x + p.dir * 30);
        if (u.hp <= 0) { dropFlagIfCarried(u.id); u.respawn = 150; }
      }
    });
  }

  ctfUnits.forEach(function(bot) {
    if (bot.respawn > 0) { if (--bot.respawn === 0) { bot.hp = 100; bot.invuln = 60; bot.x = ctfFlags[bot.team].baseX; bot.y = ctfFlags[bot.team].baseY - 25; bot.vy = 0; } return; }
    if (bot.invuln > 0) bot.invuln--; if (bot.shootCd > 0) bot.shootCd--;
    var en = bot.team === 'BLUE' ? 'RED' : 'BLUE', hasF = ctfFlags[en].carrierId === bot.id, gx = hasF ? ctfFlags[bot.team].baseX : ctfFlags[en].x;
    bot.dir = gx >= bot.x ? 1 : -1;
    bot.vx = Math.abs(gx - bot.x) > 10 ? bot.dir * (botSkill === 'BAD' ? 2.8 : (botSkill === 'GOOD' ? 3.8 : 4.7)) : 0;
    var lookX = bot.dir === 1 ? bot.x + 76 : bot.x - 48, flr = plats.some(function(pl) { return !pl.falling && lookX >= pl.x && lookX <= pl.x + pl.w; });
    if (bot.ground && (!flr || Math.random() < 0.025)) { bot.vy = -11.5; bot.ground = false; }
    bot.x = Math.max(10, bot.x + bot.vx); bot.vy = Math.min(14, bot.vy + 0.62); bot.y += bot.vy; bot.ground = false;
    plats.forEach(function(pl) { if (!pl.falling && hit(bot, pl) && bot.vy > 0 && (bot.y + bot.h - bot.vy) <= pl.y + 14) { bot.y = pl.y - bot.h; bot.vy = 0; bot.ground = true; } });
    if (bot.y > 490) { dropFlagIfCarried(bot.id); bot.respawn = 120; }
    bot.walk = (Math.abs(bot.vx) > 0.4 && bot.ground) ? bot.walk + 0.25 : 0;
    if (bot.shootCd <= 0 && Math.abs(bot.x - p.x) < 420 && Math.abs(bot.y - p.y) < 55) {
      bot.shootCd = botSkill === 'BAD' ? 85 : 45;
      pvpProjectiles.push({ owner: bot.id, team: bot.team, x: bot.x + (bot.dir === 1 ? 32 : -14), y: bot.y + 18, w: 14, h: 6, vx: bot.dir * 10, dmg: 20, col: bot.team === 'BLUE' ? '#00f3ff' : '#ff0055' });
    }
  });

  for (var b = pvpProjectiles.length - 1; b >= 0; b--) {
    var pr = pvpProjectiles.at(b); pr.x += pr.vx; if (pr.vy) pr.y += pr.vy;
    if ((pr.life !== undefined && --pr.life <= 0) || plats.some(function(pl) { return !pl.falling && hit(pr, pl); }) || Math.abs(pr.x - p.x) > 1200) { pvpProjectiles.splice(b, 1); continue; }
    if (pr.team === 'RED' && ctfRespawnTimer === 0 && pvpInvuln === 0 && hit(pr, p)) {
      pvpPlayerHp = Math.max(0, pvpPlayerHp - (pr.dmg || 20)); pvpInvuln = 25; pvpProjectiles.splice(b, 1);
      if (pvpPlayerHp <= 0) { dropFlagIfCarried('PLAYER'); ctfRespawnTimer = 110; showToast('💀 KO! RESPAWNING...'); }
      continue;
    }
    for (var k = 0; k < ctfUnits.length; k++) {
      var u = ctfUnits.at(k);
      if (u.respawn === 0 && u.invuln === 0 && u.team !== pr.team && hit(pr, u)) { u.hp -= (pr.dmg || 25); u.invuln = 18; if (u.hp <= 0) { dropFlagIfCarried(u.id); u.respawn = 150; } if (!pr.pierce) { pvpProjectiles.splice(b, 1); break; } }
    }
  }

  ['BLUE', 'RED'].forEach(function(side) {
    var fl = ctfFlags[side], en = side === 'BLUE' ? 'RED' : 'BLUE';
    if (fl.carrierId) {
      var cr = fl.carrierId === 'PLAYER' ? (ctfRespawnTimer === 0 ? p : null) : ctfUnits.find(function(u) { return u.id === fl.carrierId && u.respawn === 0; });
      if (!cr) { fl.carrierId = null; fl.droppedTimer = 420; }
      else {
        fl.x = cr.x + 8; fl.y = cr.y - 18;
        if (!ctfFlags[en].carrierId && Math.hypot(fl.x - ctfFlags[en].baseX, fl.y - ctfFlags[en].baseY) < 52) {
          ctfScore[en]++; fl.carrierId = null; fl.x = fl.baseX; fl.y = fl.baseY; playSfx('win');
          showToast('🚩 ' + en + ' TEAM SCORED! (' + ctfScore.BLUE + ' - ' + ctfScore.RED + ')');
          if (ctfScore[en] >= 3) finishCtfMatch(en === 'BLUE');
        }
      }
    } else {
      if (fl.x !== fl.baseX && --fl.droppedTimer <= 0) { fl.x = fl.baseX; fl.y = fl.baseY; }
      var rns = ctfRespawnTimer === 0 ? [{ id: 'PLAYER', team: 'BLUE', x: p.x, y: p.y }].concat(ctfUnits) : ctfUnits;
      rns.forEach(function(rn) {
        if (!rn.respawn && Math.hypot((rn.x + 14) - fl.x, (rn.y + 23) - fl.y) < 36) {
          if (rn.team === side && fl.x !== fl.baseX) { fl.x = fl.baseX; fl.y = fl.baseY; playSfx('unlock'); showToast('🛡️ ' + side + ' FLAG RECOVERED!'); }
          else if (rn.team !== side && !fl.carrierId) { fl.carrierId = rn.id; playSfx('djump'); showToast('🚨 ' + side + ' FLAG STOLEN!'); }
        }
      });
    }
  });
};

var _prevDrwCtf = draw;
draw = function() {
  _prevDrwCtf();
  if (state !== 'PLAY' || mode !== 'CTF' || !ctfFlags) return;
  ctx.save(); ctx.translate(-camX, -camY);
  ['BLUE', 'RED'].forEach(function(s) {
    var fl = ctfFlags[s], col = s === 'BLUE' ? '#00f3ff' : '#ff0055';
    ctx.fillStyle = col; ctx.fillRect(fl.baseX - 18, fl.baseY + 28, 36, 12); ctx.fillRect(fl.x, fl.y, 22, 16);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(fl.x, fl.y); ctx.lineTo(fl.x, fl.y + 38); ctx.stroke();
  });
  ctfUnits.forEach(function(u) { if (u.respawn === 0) drawRunner(ctx, skins.at(u.skinIdx || 0), u.x, u.y, u.dir, u.walk, u.ground, u.name); });
  pvpProjectiles.forEach(function(pr) { ctx.fillStyle = pr.col; ctx.fillRect(pr.x, pr.y, pr.w, pr.h); });
  if (swordSlashTimer > 0) { ctx.strokeStyle = getActiveWeaponColors().secondary; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p.x + 14, p.y + 22, 42, p.dir === 1 ? -1.1 : 2.0, p.dir === 1 ? 1.1 : 4.2); ctx.stroke(); }
  ctx.restore();

  var span = Math.max(2800, ctfFlags.RED.baseX + 200);
  ctx.fillStyle = 'rgba(10,12,28,0.88)'; ctx.fillRect(240, 10, 380, 14); ctx.strokeStyle = '#00f3ff'; ctx.strokeRect(240, 10, 380, 14);
  ctx.fillStyle = '#00ff88'; ctx.fillRect(240 + (p.x / span) * 380 - 2, 13, 4, 8);
  ctx.fillStyle = '#00f3ff'; ctx.beginPath(); ctx.arc(240 + (ctfFlags.BLUE.x / span) * 380, 17, 4, 0, 6.28); ctx.fill();
  ctx.fillStyle = '#ff0055'; ctx.beginPath(); ctx.arc(240 + (ctfFlags.RED.x / span) * 380, 17, 4, 0, 6.28); ctx.fill();
};
var _prevRetryCtf = document.getElementById('retryBtn').onclick;
document.getElementById('retryBtn').onclick = function() { if (mode === 'CTF') { endScreen.classList.add('hidden'); document.getElementById('ctfSelectModal').classList.remove('hidden'); return; } _prevRetryCtf(); };
</script>
<script>
// =========================================================================
// PART 3: CTF & STREAK TROPHIES, CATEGORIZED TROPHY ROOM & PROFILE SYNC
// =========================================================================
var ctfAchLvls = JSON.parse(store.get('cr_ctf_ach_levels', '{}'));
var streakAchLvl = parseInt(store.get('cr_streak_ach_lvl', '0'), 10);
var activeTrophyCat = 'ALL';

var _prevToastAch = showToast;
showToast = function(msg) {
  if (typeof msg === 'string') {
    if (msg.indexOf('BLUE TEAM SCORED!') !== -1) store.set('cr_stat_ctf_caps', String(parseInt(store.get('cr_stat_ctf_caps', '0'), 10) + 1));
    else if (msg.indexOf('BLUE FLAG RECOVERED!') !== -1) store.set('cr_stat_ctf_recovers', String(parseInt(store.get('cr_stat_ctf_recovers', '0'), 10) + 1));
  }
  _prevToastAch(msg);
};

var _prevUpdAch = update;
update = function() {
  var pm = mode, ps = state;
  _prevUpdAch();
  if (pm === 'CTF' && ps === 'PLAY' && state === 'OVER' && (document.getElementById('endTitle').textContent || '').indexOf('BLUE TEAM VICTORY') !== -1) {
    store.set('cr_stat_ctf_wins', String(parseInt(store.get('cr_stat_ctf_wins', '0'), 10) + 1));
  }
};

function getAllCategorizedTrophies() {
  var b1 = JSON.parse(store.get('cr_ach_levels', '{}')), b2 = JSON.parse(store.get('cr_extra_ach_levels', '{}')), b3 = JSON.parse(store.get('cr_ctf_ach_levels', '{}'));
  return [
    { cat:'CAMPAIGN', icon:'⚡', title:'Campaign Conqueror', unit:' lvls', lvl:b1.campaign||0, tiers:Array.of(5,10,15,20), val:cleared.filter(function(i){return i<20;}).length, desc:function(t){return 'Clear '+t+' Standard Levels';} },
    { cat:'CAMPAIGN', icon:'👑', title:'Prestige Ascendant', unit:' trials', lvl:b1.prestige||0, tiers:Array.of(1,15,30,60), val:(typeof prestigeCleared!=='undefined'?prestigeCleared.length:0)+(typeof prestige2Cleared!=='undefined'?prestige2Cleared.length:0), desc:function(t){return 'Clear '+t+' Prestige Trials';} },
    { cat:'CAMPAIGN', icon:'🔥', title:'Unstoppable Streak', unit:' days', lvl:streakAchLvl, tiers:Array.of(2,5,10,30), val:Math.max(dailyStreak,parseInt(store.get('cr_daily_best_streak','0'),10)), desc:function(t){return 'Reach a '+t+'-day Daily streak';} },
    { cat:'CAMPAIGN', icon:'📅', title:'Daily Grinder', unit:' days', lvl:b2.daily_grinder||0, tiers:Array.of(1,3,7,14), val:parseInt(store.get('cr_stat_dailies','0'),10), desc:function(t){return 'Complete '+t+' Daily Challenges';} },
    { cat:'MULTIPLAYER', icon:'🚩', title:'Flag Bearer', unit:' caps', lvl:b3.ctf_caps||0, tiers:Array.of(1,5,15,30), val:parseInt(store.get('cr_stat_ctf_caps','0'),10), desc:function(t){return 'Capture '+t+' enemy flags in CTF';} },
    { cat:'MULTIPLAYER', icon:'🏆', title:'CTF Champion', unit:' wins', lvl:b3.ctf_wins||0, tiers:Array.of(1,3,10,25), val:parseInt(store.get('cr_stat_ctf_wins','0'),10), desc:function(t){return 'Win '+t+' CTF matches';} },
    { cat:'MULTIPLAYER', icon:'🛡️', title:'Base Defender', unit:' returns', lvl:b3.ctf_recovers||0, tiers:Array.of(1,5,15,30), val:parseInt(store.get('cr_stat_ctf_recovers','0'),10), desc:function(t){return 'Recover '+t+' dropped Blue flags';} },
    { cat:'MULTIPLAYER', icon:'⚔️', title:'Arena Gladiator', unit:' wins', lvl:b1.pvp||0, tiers:Array.of(1,3,5,10), val:parseInt(store.get('cr_pvp_wins','0'),10), desc:function(t){return 'Win '+t+' PvP Arena matches';} },
    { cat:'SURVIVAL', icon:'🏃', title:'Marathon Runner', unit:'m', lvl:b1.marathon||0, tiers:Array.of(250,500,750,1000), val:Math.max(bestMeters.EASY||0,bestMeters.HARD||0,bestMeters.IMPOSSIBLE||0), desc:function(t){return 'Reach '+t+'m in Endless';} },
    { cat:'SURVIVAL', icon:'🧟', title:'Horde Survivor', unit:' waves', lvl:b1.horde||0, tiers:Array.of(3,5,8,12), val:parseInt(store.get('cr_horde_best','0'),10), desc:function(t){return 'Reach Wave '+t+' in Horde';} },
    { cat:'CREATOR', icon:'🪙', title:'Shard Hoarder', unit:'🪙', lvl:b1.hoarder||0, tiers:Array.of(100,300,600,1000,10000), val:typeof coins!=='undefined'?coins:0, desc:function(t){return 'Hold '+t.toLocaleString()+' Shards';} },
    { cat:'CREATOR', icon:'👕', title:'Cyber Stylist', unit:' skins', lvl:b2.stylist||0, tiers:Array.of(5,15,25,31), val:Array.isArray(unlocked)?unlocked.length:1, desc:function(t){return 'Unlock '+t+' Skins';} }
  ];
}

(function() {
  var panelAch = document.getElementById('panelAch'), achGrid = document.getElementById('achGrid');
  if (panelAch && achGrid) {
    var bar = document.createElement('div');
    bar.className = 'mode-row'; bar.style.cssText = 'width:100%;max-width:740px;gap:4px;margin-bottom:2px;';
    bar.innerHTML = '<button type="button" class="opt-btn selected" data-acat="ALL">🏆 ALL</button><button type="button" class="opt-btn" data-acat="CAMPAIGN">⚡ CAMPAIGN</button><button type="button" class="opt-btn" data-acat="MULTIPLAYER">🚩 MULTIPLAYER &amp; CTF</button><button type="button" class="opt-btn" data-acat="SURVIVAL">🧟 SURVIVAL</button><button type="button" class="opt-btn" data-acat="CREATOR">🎨 CREATOR</button>';
    panelAch.insertBefore(bar, achGrid);
    bar.querySelectorAll('[data-acat]').forEach(function(b) {
      b.onclick = function() { activeTrophyCat = b.getAttribute('data-acat'); bar.querySelectorAll('[data-acat]').forEach(function(x) { x.classList.remove('selected'); }); b.classList.add('selected'); renderCatTrophies(); };
    });
    achGrid.style.cssText = 'display:flex;flex-direction:column;gap:8px;width:100%;max-width:740px;max-height:255px;overflow-y:auto;';
  }

  window.renderCatTrophies = function() {
    if (!achGrid) return;
    achGrid.innerHTML = '';
    var list = getAllCategorizedTrophies();
    ['CAMPAIGN', 'MULTIPLAYER', 'SURVIVAL', 'CREATOR'].forEach(function(cat) {
      if (activeTrophyCat !== 'ALL' && activeTrophyCat !== cat) return;
      var items = list.filter(function(t) { return t.cat === cat; });
      var hdr = document.createElement('div'); hdr.style.cssText = 'font-size:10px;font-weight:bold;color:#00f3ff;border-bottom:1px solid #2d3159;padding-bottom:2px;'; hdr.textContent = cat; achGrid.appendChild(hdr);
      var sub = document.createElement('div'); sub.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:6px;';
      items.forEach(function(a) {
        var cur = 0; a.tiers.forEach(function(t, i) { if (a.val >= t) cur = i + 1; });
        var mx = cur >= a.tiers.length, goal = a.tiers.at(mx ? a.tiers.length - 1 : cur), pct = Math.min(100, Math.floor((a.val / goal) * 100));
        var card = document.createElement('div'); card.style.cssText = 'padding:7px 9px;border-radius:6px;background:' + (cur > 0 ? '#1a2436' : '#111222') + ';border:1px solid ' + (mx ? '#00ff88' : (cur > 0 ? '#ffd700' : '#2d3159')) + ';';
        card.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:bold;color:' + (mx ? '#00ff88' : '#ffd700') + ';"><span>' + a.icon + ' ' + a.title + '</span><span>' + (mx ? '★ MAX' : 'LVL ' + cur + '/' + a.tiers.length) + '</span></div><div style="font-size:10px;color:#b8b8d9;margin:3px 0;">' + (mx ? 'Completed!' : a.desc(goal) + ' (' + Math.min(a.val, goal) + '/' + goal + a.unit + ')') + '</div><div style="height:4px;background:#090910;border-radius:3px;"><div style="width:' + pct + '%;height:100%;background:#00f3ff;"></div></div>';
        sub.appendChild(card);
      });
      achGrid.appendChild(sub);
    });
  };
  var sideBtn = document.getElementById('openAchSideBtn');
  if (sideBtn) sideBtn.onclick = function() { openHomeLayer('panelAch'); renderCatTrophies(); };
})();
</script>
<script>
// =========================================================================
// 75-TIER TROPHY EXPANSION — PART 1 OF 2: TRACKERS & 20-TROPHY REGISTRY
// =========================================================================
function getAllCategorizedTrophies() {
  var b1 = JSON.parse(store.get('cr_ach_levels', '{}'));
  var b2 = JSON.parse(store.get('cr_extra_ach_levels', '{}'));
  var b3 = JSON.parse(store.get('cr_ctf_ach_levels', '{}'));
  var sLvl = parseInt(store.get('cr_streak_ach_lvl', '0'), 10);

  return [
    // ⚡ CAMPAIGN & PRESTIGE (21 Tiers)
    { cat:'CAMPAIGN', icon:'⚡', title:'Campaign Conqueror', unit:' lvls', tiers:Array.of(5,10,15,20), val:cleared.filter(function(i){return i<20;}).length, desc:function(t){return 'Clear '+t+' Standard Levels';} },
    { cat:'CAMPAIGN', icon:'👑', title:'Prestige Ascendant', unit:' trials', tiers:Array.of(1,15,30,60), val:(typeof prestigeCleared!=='undefined'?prestigeCleared.length:0)+(typeof prestige2Cleared!=='undefined'?prestige2Cleared.length:0), desc:function(t){return 'Clear '+t+' Prestige Trials';} },
    { cat:'CAMPAIGN', icon:'🔥', title:'Unstoppable Streak', unit:' days', tiers:Array.of(2,5,10,30), val:Math.max(typeof dailyStreak!=='undefined'?dailyStreak:0,parseInt(store.get('cr_daily_best_streak','0'),10)), desc:function(t){return 'Reach a '+t+'-day Daily streak';} },
    { cat:'CAMPAIGN', icon:'📅', title:'Daily Grinder', unit:' days', tiers:Array.of(1,3,7,14), val:parseInt(store.get('cr_stat_dailies','0'),10), desc:function(t){return 'Complete '+t+' Daily Challenges';} },
    { cat:'CAMPAIGN', icon:'👻', title:'Ghost Chaser', unit:' ghosts', tiers:Array.of(5,15,30,50), val:typeof savedGhosts!=='undefined'?Object.keys(savedGhosts).length:0, desc:function(t){return 'Record PB Ghosts on '+t+' levels';} },
    { cat:'CAMPAIGN', icon:'🎓', title:'Dojo Graduate', unit:'', tiers:Array.of(1), val:store.get('cr_tut_done','0')==='1'?1:0, desc:function(){return 'Complete the Training Tutorial';} },

    // 🚩 MULTIPLAYER, PVP & CTF (20 Tiers)
    { cat:'MULTIPLAYER', icon:'🚩', title:'Flag Bearer', unit:' caps', tiers:Array.of(1,5,15,30), val:parseInt(store.get('cr_stat_ctf_caps','0'),10), desc:function(t){return 'Capture '+t+' enemy flags in CTF';} },
    { cat:'MULTIPLAYER', icon:'🏆', title:'CTF Champion', unit:' wins', tiers:Array.of(1,3,10,25), val:parseInt(store.get('cr_stat_ctf_wins','0'),10), desc:function(t){return 'Win '+t+' Capture the Flag matches';} },
    { cat:'MULTIPLAYER', icon:'🛡️', title:'Base Defender', unit:' returns', tiers:Array.of(1,5,15,30), val:parseInt(store.get('cr_stat_ctf_recovers','0'),10), desc:function(t){return 'Recover '+t+' dropped Blue flags';} },
    { cat:'MULTIPLAYER', icon:'⚔️', title:'Arena Gladiator', unit:' wins', tiers:Array.of(1,3,5,10), val:parseInt(store.get('cr_pvp_wins','0'),10), desc:function(t){return 'Win '+t+' PvP Arena matches';} },
    { cat:'MULTIPLAYER', icon:'🏁', title:'Speed Demon', unit:' wins', tiers:Array.of(1,5,15,30), val:parseInt(store.get('cr_stat_race_wins','0'),10), desc:function(t){return 'Win '+t+' Multiplayer Races';} },

    // 🧟 SURVIVAL & BOSSES (17 Tiers)
    { cat:'SURVIVAL', icon:'🏃', title:'Marathon Runner', unit:'m', tiers:Array.of(250,500,750,1000), val:Math.max(bestMeters.EASY||0,bestMeters.HARD||0,bestMeters.IMPOSSIBLE||0), desc:function(t){return 'Reach '+t+'m in Endless';} },
    { cat:'SURVIVAL', icon:'🧟', title:'Horde Survivor', unit:' waves', tiers:Array.of(3,5,8,12), val:parseInt(store.get('cr_horde_best','0'),10), desc:function(t){return 'Reach Wave '+t+' in Cyber Horde';} },
    { cat:'SURVIVAL', icon:'💀', title:'Horde Exterminator', unit:' kills', tiers:Array.of(50,250,1000,2500), val:parseInt(store.get('cr_stat_horde_kills','0'),10), desc:function(t){return 'Defeat '+t.toLocaleString()+' Horde enemies';} },
    { cat:'SURVIVAL', icon:'🗡️', title:'Blade Master', unit:' parries', tiers:Array.of(1,10,25,50), val:parseInt(store.get('cr_stat_parries','0'),10), desc:function(t){return 'Deflect '+t+' bolts with Katana';} },
    { cat:'SURVIVAL', icon:'👹', title:'Architect Slayer', unit:'', tiers:Array.of(1), val:store.get('cr_final_boss_defeated','0')==='1'?1:0, desc:function(){return 'Defeat the Omega Architect Boss';} },

    // 🎨 CREATOR & COLLECTION (17 Tiers)
    { cat:'CREATOR', icon:'🪙', title:'Shard Hoarder', unit:'🪙', tiers:Array.of(100,300,600,1000,10000), val:typeof coins!=='undefined'?coins:0, desc:function(t){return 'Hold '+t.toLocaleString()+' Shards at once';} },
    { cat:'CREATOR', icon:'👕', title:'Cyber Stylist', unit:' skins', tiers:Array.of(5,15,25,31), val:Array.isArray(unlocked)?unlocked.length:1, desc:function(t){return 'Unlock '+t+' Runner Skins';} },
    { cat:'CREATOR', icon:'🔫', title:'Arsenal Collector', unit:' skins', tiers:Array.of(2,4,6), val:Array.isArray(ownedWepSkins)?ownedWepSkins.length:1, desc:function(t){return 'Own '+t+' Weapon Skins';} },
    { cat:'CREATOR', icon:'🌟', title:'Popular Creator', unit:' players', tiers:Array.of(1,3,5,10), val:typeof uniqueLevelPlayers!=='undefined'?uniqueLevelPlayers.length:0, desc:function(t){return 'Have '+t+' players try your level';} },
    { cat:'CREATOR', icon:'🧱', title:'World Architect', unit:'', tiers:Array.of(1), val:store.get('cr_stat_custom_clear','0')==='1'?1:0, desc:function(){return 'Build and beat your own level';} }
  ];
}
</script>
<script>
// =========================================================================
// 75-TIER TROPHY EXPANSION — PART 2 OF 2: LIVE 75-TIER COUNTER & RENDERER
// =========================================================================
function refresh75TrophyCounter() {
  var list = getAllCategorizedTrophies();
  var earned = 0, maxTiers = 0;

  list.forEach(function(a) {
    maxTiers += a.tiers.length; // Sums to exactly 75 tiers
    var cur = 0;
    a.tiers.forEach(function(t, idx) { if (a.val >= t) cur = idx + 1; });
    earned += cur;
  });

  var sideBtn = document.getElementById('openAchSideBtn');
  if (sideBtn) sideBtn.textContent = '🏆 TROPHIES (' + earned + '/' + maxTiers + ')';
  var countLbl = document.getElementById('achCountLabel');
  if (countLbl) countLbl.textContent = earned + ' / ' + maxTiers + ' TIERS';
  var allTab = document.querySelector('#panelAch [data-acat="ALL"]');
  if (allTab) allTab.textContent = '🏆 ALL (' + list.length + ')';
}

var _prevRenderCat75 = window.renderCatTrophies;
window.renderCatTrophies = function() {
  refresh75TrophyCounter();
  if (_prevRenderCat75) _prevRenderCat75();
};

// Keep the 75-tier counter live whenever you return to Home or finish a run
var _prevShowHome75 = showHome;
showHome = function() {
  _prevShowHome75();
  refresh75TrophyCounter();
};

refresh75TrophyCounter();
</script>
<script>
// =========================================================================
// RESTORE CAPTURE THE FLAG BUTTON & MAP PICKER
// =========================================================================
(function() {
  var pvpBtn = document.getElementById('startPvpBtn');
  if (pvpBtn && pvpBtn.parentNode && !document.getElementById('startCtfBtn')) {
    var ctfBtn = document.createElement('button');
    ctfBtn.type = 'button'; ctfBtn.className = 'btn-play'; ctfBtn.id = 'startCtfBtn';
    ctfBtn.style.cssText = 'padding:8px 16px;font-size:13px;border:2px solid #00f3ff;box-shadow:0 0 14px rgba(0,243,255,0.45);';
    ctfBtn.textContent = '🚩 CAPTURE THE FLAG';
    pvpBtn.parentNode.appendChild(ctfBtn);
    ctfBtn.onclick = function() {
      if (partyCode && !isHost) { showToast('WAITING FOR HOST TO PICK CTF MAP!'); return; }
      homeScreen.classList.add('hidden');
      document.getElementById('ctfSelectModal').classList.remove('hidden');
    };
  }

  if (!document.getElementById('ctfSelectModal')) {
    var selModal = document.createElement('div');
    selModal.className = 'screen hidden'; selModal.id = 'ctfSelectModal';
    selModal.style.cssText = 'z-index:35;background:rgba(8,8,18,0.97);';
    selModal.innerHTML =
      '<h1 style="color:#00f3ff;font-size:24px;margin-bottom:4px;">🚩 SELECT CTF BATTLEGROUND</h1>' +
      '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;width:100%;max-width:620px;margin:10px 0;">' +
        '<button type="button" class="btn-play" data-pickctf="CITADEL" style="padding:12px;text-align:left;">🏟️ <b>NEON CITADEL</b><br><span style="font-size:10px;">Multi-tier bridges, spikes &amp; drones</span></button>' +
        '<button type="button" class="btn-code" data-pickctf="NEBULA" style="padding:12px;text-align:left;">🌌 <b>COSMIC SKYWAY</b><br><span style="font-size:10px;">Dash crystals &amp; grapple swings</span></button>' +
        '<button type="button" class="btn-imp" data-pickctf="REACTOR" style="padding:12px;text-align:left;">🔥 <b>MELTDOWN CORE</b><br><span style="font-size:10px;">Crumble bridges &amp; hyper jump pads</span></button>' +
        '<button type="button" class="btn-easy" data-pickctf="CUSTOM" style="padding:12px;text-align:left;">🧱 <b>CUSTOM CTF MAP</b><br><span style="font-size:10px;">Play your custom scrolling CTF arena</span></button>' +
      '</div>' +
      '<div class="mode-row" style="gap:10px;"><button type="button" class="btn-hard" id="openBigCtfBuilderBtn">✏️ CTF MAP BUILDER</button><button type="button" class="btn-home" id="cancelCtfSelectBtn">← BACK</button></div>';
    document.querySelector('.game-box').appendChild(selModal);

    selModal.querySelectorAll('[data-pickctf]').forEach(function(btn) {
      btn.onclick = function() {
        ctfMapChoice = btn.getAttribute('data-pickctf'); selModal.classList.add('hidden');
        if (typeof startCtfMatch === 'function') startCtfMatch();
        else showToast('⚠️ MISSING PART 2B-1 (CTF ENGINE)');
      };
    });
    document.getElementById('cancelCtfSelectBtn').onclick = function() { selModal.classList.add('hidden'); homeScreen.classList.remove('hidden'); };
    var bldBtn = document.getElementById('openBigCtfBuilderBtn');
    if (bldBtn) bldBtn.onclick = function() {
      var bm = document.getElementById('ctfBldModal');
      if (bm) { selModal.classList.add('hidden'); bm.classList.remove('hidden'); }
      else showToast('⚠️ MISSING PART 2A-2 (CTF BUILDER)');
    };
  }
})();
</script>
<script>
// =========================================================================
// CTF AI PRO: SOLID PLATFORM COLLISIONS, HAZARD DAMAGE & SMART A/D CONTROL
// =========================================================================
(function() {
  var _rawUpd = update;
  update = function() {
    if (state === 'PLAY' && mode === 'CTF' && ctfFlags) {
      ctfUnits.forEach(function(b) {
        b._oldX = b.x; b._oldY = b.y; b._oldVy = b.vy; b._oldG = b.ground; b._oldRsp = b.respawn;
      });
    }
    _rawUpd();
    if (state !== 'PLAY' || mode !== 'CTF' || !ctfFlags) return;

    ctfUnits.forEach(function(bot) {
      bot.respawn = bot._oldRsp;
      if (bot.respawn > 0) {
        bot.respawn--;
        if (bot.respawn === 0) {
          var home = ctfFlags[bot.team];
          bot.hp = 100; bot.invuln = 60;
          bot.x = home.baseX;
          bot.y = home.baseY + 40 - bot.h;
          bot.vx = 0; bot.vy = 0; bot.ground = true; bot.jumps = 2;
        }
        return;
      }

      bot.x = bot._oldX; bot.y = bot._oldY; bot.vy = bot._oldVy; bot.ground = bot._oldG;

      var en = bot.team === 'BLUE' ? 'RED' : 'BLUE';
      var hasF = ctfFlags[en].carrierId === bot.id;
      var playerHasRedFlag = (bot.team === 'RED' && ctfFlags.RED.carrierId === 'PLAYER' && ctfRespawnTimer === 0);
      var playerInDuelRange = (bot.team === 'RED' && ctfRespawnTimer === 0 && Math.abs(p.x - bot.x) < 420 && Math.abs(p.y - bot.y) < 110);

      var goalX = hasF ? ctfFlags[bot.team].baseX : ctfFlags[en].x;
      var goalY = hasF ? ctfFlags[bot.team].baseY : ctfFlags[en].y;

      if (!hasF && (playerHasRedFlag || (playerInDuelRange && (pvpPlayerHp <= 60 || botSkill !== 'BAD')))) {
        goalX = p.x + (bot.x > p.x ? 170 : -170);
        goalY = p.y;
      }

      var dx = goalX - bot.x;
      var maxSpd = (botSkill === 'BAD' ? 3.8 : (botSkill === 'GOOD' ? 4.7 : 5.5)) * (hasF ? 0.92 : 1.0);
      var centerX = bot.x + bot.w / 2;
      var footY = bot.y + bot.h;

      var platformDirectlyBelow = plats.find(function(pl) {
        return !pl.falling && centerX >= pl.x + 6 && centerX <= pl.x + pl.w - 6 && pl.y >= footY - 8;
      });

      // 1. Ground & Mid-Air A/D Steering
      if (bot.ground) {
        bot.dir = dx >= 0 ? 1 : -1;
        bot.vx = Math.abs(dx) > 12 ? bot.dir * maxSpd : 0;
      } else {
        if (platformDirectlyBelow && bot.vy > 2.5 && Math.abs(dx) < 95) {
          bot.vx *= 0.55;
        } else if (!platformDirectlyBelow) {
          var bestPlat = null, bestDist = 9999;
          plats.forEach(function(pl) {
            if (pl.falling || pl.y < bot.y - 40) return;
            var mid = pl.x + pl.w / 2, dist = Math.abs(mid - centerX);
            if ((mid - centerX) * (dx >= 0 ? 1 : -1) >= -40 && dist < bestDist) { bestDist = dist; bestPlat = pl; }
          });
          if (bestPlat) bot.vx = ((bestPlat.x + bestPlat.w / 2) >= centerX ? 1 : -1) * maxSpd;
        } else {
          bot.vx = (dx >= 0 ? 1 : -1) * maxSpd;
        }
      }

      // 2. Edge, Ledge & Spike Jump Detection
      var moveDir = bot.vx >= 0 ? 1 : -1;
      var edgeProbe = moveDir === 1 ? (bot.x + bot.w + 22) : (bot.x - 22);
      var hasEdgeFloor = false, highLedge = false, spikeNear = false;

      plats.forEach(function(pl) {
        if (pl.falling) return;
        if (edgeProbe >= pl.x && edgeProbe <= pl.x + pl.w && Math.abs(pl.y - footY) <= 24) hasEdgeFloor = true;
        if (edgeProbe >= pl.x && edgeProbe <= pl.x + pl.w && pl.y < footY - 18 && pl.y >= footY - 135) highLedge = true;
      });
      spikes.forEach(function(sp) {
        if (Math.abs((sp.x + sp.w / 2) - edgeProbe) < 55 && Math.abs(sp.y - footY) < 40) spikeNear = true;
      });

      if (bot.ground) {
        bot.jumps = 2;
        if (!hasEdgeFloor || highLedge || spikeNear || (goalY < bot.y - 45 && Math.abs(dx) < 280)) {
          bot.vy = -12.0; bot.ground = false; bot.jumps = 1;
        }
      } else if (bot.jumps === 1 && bot.vy > 1.2 && (!platformDirectlyBelow || highLedge || goalY < bot.y - 35)) {
        bot.vy = -11.8; bot.jumps = 0;
      }

      // 3. Solid Horizontal Platform Collision (Zero Phasing!)
      bot.x = Math.max(10, Math.min(3150, bot.x + bot.vx));
      plats.forEach(function(wp) {
        if (!wp.falling && hit(bot, wp)) {
          bot.x = bot.vx > 0 ? wp.x - bot.w : wp.x + wp.w;
          if (bot.ground) { bot.vy = -12.0; bot.ground = false; bot.jumps = 1; }
        }
      });

      // 4. Solid Vertical Platform & Jump Pad Collision
      bot.vy = Math.min(14, bot.vy + 0.62);
      bot.y += bot.vy;
      bot.ground = false;
      plats.forEach(function(gp) {
        if (!gp.falling && hit(bot, gp)) {
          if (bot.vy > 0 && (bot.y + bot.h - bot.vy) <= gp.y + 18) {
            bot.y = gp.y - bot.h; bot.vy = 0; bot.ground = true; bot.jumps = 2;
            if (gp.type === 'move' && gp.dx) bot.x += gp.dx;
            if (gp.type === 'crumble' && !gp.triggered) { gp.triggered = true; gp.timer = 18; }
          } else if (bot.vy < 0 && (bot.y - bot.vy) >= gp.y + gp.h - 14) {
            bot.y = gp.y + gp.h; bot.vy = 0;
          }
        }
      });
      activePads.forEach(function(pd) {
        if (hit(bot, pd)) { bot.vy = pd.power || -16.5; bot.ground = false; bot.jumps = 1; }
      });

      // 5. Spike, Drone & Pitfall Respawn
      var hitHazard = spikes.some(function(s) { return hit(bot, { x: s.x + 4, y: s.y + 6, w: s.w - 8, h: s.h - 6 }); }) ||
                      drones.some(function(d) { return hit(bot, { x: d.x - 11, y: d.y - 11, w: 22, h: 22 }); });
      if (bot.y > 460 || hitHazard) {
        spawnParts(bot.x + 14, bot.y + 23, '#ff0055', 14);
        dropFlagIfCarried(bot.id);
        bot.respawn = 90;
        return;
      }
      bot.walk = (Math.abs(bot.vx) > 0.4 && bot.ground) ? bot.walk + 0.25 : 0;

      // 6. Combat Aiming & Firing
      var tgt = (bot.team === 'RED' && ctfRespawnTimer === 0 && Math.abs(p.x - bot.x) < 560)
        ? p
        : ctfUnits.find(function(o) { return o.team !== bot.team && o.respawn === 0 && Math.abs(o.x - bot.x) < 560; });

      if (tgt) {
        bot.dir = tgt.x >= bot.x ? 1 : -1;
        if (bot.ground && tgt.y < bot.y - 32 && Math.abs(tgt.x - bot.x) < 380) {
          bot.vy = -11.5; bot.ground = false; bot.jumps = 1;
        }
        if (bot.shootCd <= 0 && Math.abs(tgt.y - bot.y) < 55) {
          bot.shootCd = botSkill === 'BAD' ? 48 : (botSkill === 'GOOD' ? 28 : 18);
          pvpProjectiles.push({
            owner: bot.id, team: bot.team,
            x: bot.x + (bot.dir === 1 ? 32 : -14), y: bot.y + 18,
            w: 16, h: 6, vx: bot.dir * 12, dmg: botSkill === 'OVERLORD' ? 28 : 22,
            col: bot.team === 'BLUE' ? '#00f3ff' : '#ff0055'
          });
        }
      }
    });
  };
})();

// Top Radar Bot Markers + Edge-of-Screen Enemy Pointers
var _prevDrwSmartCtf = draw;
draw = function() {
  _prevDrwSmartCtf();
  if (state !== 'PLAY' || mode !== 'CTF' || !ctfFlags) return;

  var span = Math.max(2800, ctfFlags.RED.baseX + 200);
  ctfUnits.forEach(function(u) {
    if (u.respawn > 0) return;
    var rx = 240 + (u.x / span) * 380;
    ctx.fillStyle = u.team === 'BLUE' ? '#3a86ff' : '#ff0055';
    ctx.fillRect(rx - 2.5, 11, 5, 12);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.strokeRect(rx - 2.5, 11, 5, 12);
  });

  ctx.font = 'bold 11px monospace';
  ctfUnits.forEach(function(u, idx) {
    if (u.respawn > 0 || u.team !== 'RED') return;
    var sx = u.x - camX, py = Math.max(45, Math.min(415, u.y + 18)), distM = Math.round(Math.abs(u.x - p.x) / 18);
    if (sx < -10) {
      ctx.fillStyle = 'rgba(255,0,85,0.88)'; ctx.fillRect(8, py - 10 + (idx * 22), 118, 18);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText('◀ 🔴 ' + u.name + ' ' + distM + 'm', 12, py + 3 + (idx * 22));
    } else if (sx > 850) {
      ctx.fillStyle = 'rgba(255,0,85,0.88)'; ctx.fillRect(734, py - 10 + (idx * 22), 118, 18);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.fillText('🔴 ' + u.name + ' ' + distM + 'm ▶', 848, py + 3 + (idx * 22));
    }
  });
};
</script>

</body>
</html>


