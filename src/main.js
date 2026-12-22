import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { Input } from './input.js';
import { HUD } from './hud.js';
import { LEVELS } from './levels.js';

const canvas=document.querySelector('#game');
const ctx=canvas.getContext('2d');
const overlay=document.querySelector('#overlay');
const startButton=document.querySelector('#start');
const title=document.querySelector('#panel-title');
const copy=document.querySelector('#panel-copy');
const kicker=document.querySelector('#panel-kicker');
const game=new Game(LEVELS);
const renderer=new Renderer(ctx,canvas);
const input=new Input(canvas,game);
const hud=new HUD(game);

function showPanel(kind){
  overlay.classList.remove('hidden');
  if(kind==='ready'){kicker.textContent='TETHER SYSTEM READY';title.textContent='Trace the sky.';copy.textContent='Pair opposite-polarity anchors, then trace a closed boundary whose area matches the dock target.';startButton.textContent='Launch level 1';}
  else if(kind==='won'){kicker.textContent='DOCK SURVEY COMPLETE';title.textContent=game.levelIndex===0?'A clean enclosure.':'Both lanes charted.';copy.textContent=game.levelIndex===0?'The first cloud dock is stable. The split-lane survey is ready.':'You mapped both territories and secured the sky-whale docks.';startButton.textContent=game.levelIndex===0?'Launch level 2':'Play again';}
  else{kicker.textContent='WINCH FAILURE';title.textContent='Cable slack lost.';copy.textContent=game.message||'The planimeter run has ended. Reset the winch and try again.';startButton.textContent='Restart level';}
}
startButton.addEventListener('click',()=>{if(game.status==='won'&&game.levelIndex===0)game.start(1);else game.start(game.levelIndex);overlay.classList.add('hidden');});
game.onEnd=(status)=>showPanel(status);
showPanel('ready');
let last=0;
function frame(now){const dt=Math.min((now-last)/1000,.04)||0;last=now;game.update(dt);renderer.draw(game);hud.draw(ctx);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
