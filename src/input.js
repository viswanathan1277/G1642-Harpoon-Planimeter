import { clamp } from './math.js';
export class Input{
 constructor(canvas,game){this.canvas=canvas;this.game=game;this.keys=new Set();this.bind();}
 bind(){
  window.addEventListener('keydown',e=>{
   const k=e.key.toLowerCase();
   if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
   this.keys.add(k);
   if(k==='arrowup')this.moveCursor(0,-1);
   if(k==='arrowdown')this.moveCursor(0,1);
   if(k==='arrowleft')this.moveCursor(-1,0);
   if(k==='arrowright')this.moveCursor(1,0);
   if(k==='r')this.game.start(this.game.levelIndex);
   if(k==='escape')this.game.cancelTrace();
   if(k==='enter')this.game.sealTrace();
   if(k===' ')this.game.addTrace(this.game.cursor);
  });
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));
  this.canvas.addEventListener('pointerdown',e=>this.pointer(e));
 }
 moveCursor(dx,dy){const g=this.game.level.grid;this.game.cursor={x:clamp(this.game.cursor.x+dx,0,g.cols),y:clamp(this.game.cursor.y+dy,0,g.rows)};}
 pointer(e){
  const r=this.canvas.getBoundingClientRect(),x=(e.clientX-r.left)*this.canvas.width/r.width,y=(e.clientY-r.top)*this.canvas.height/r.height;
  const b=this.game.board;if(!b)return;
  const ax=(x-b.x)/b.cell,ay=(y-b.y)/b.cell;
  const anchor=this.game.level.anchors.findIndex(a=>Math.hypot(ax-a.x,ay-a.y)<.38);
  if(anchor>=0){this.game.pairAnchor(anchor);return;}
  const point={x:Math.round(ax),y:Math.round(ay)};
  if(point.x>=0&&point.x<=this.game.level.grid.cols&&point.y>=0&&point.y<=this.game.level.grid.rows){this.game.cursor=point;this.game.addTrace(point);}
 }
}