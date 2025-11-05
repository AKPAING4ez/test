// Very small particle background (canvas)
const canvas = document.createElement('canvas');
canvas.id = 'pCanvas';
document.getElementById('particles').appendChild(canvas);
const ctx = canvas.getContext('2d');
let w, h, particles=[];
function resize(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight}
window.addEventListener('resize',resize);resize();
class P{constructor(){this.reset()} reset(){this.x=Math.random()*w;this.y=Math.random()*h;this.vx=(Math.random()-0.5)*0.2;this.vy=(Math.random()-0.5)*0.6;this.r=1+Math.random()*2;this.alpha=0.2+Math.random()*0.6} draw(){ctx.beginPath();ctx.fillStyle='rgba(162,76,240,'+this.alpha+')';ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill()} update(){this.x+=this.vx;this.y+=this.vy; if(this.x<0||this.x>w||this.y<0||this.y>h) this.reset()}}
for(let i=0;i<120;i++)particles.push(new P());
function anim(){ctx.clearRect(0,0,w,h);particles.forEach(p=>{p.update();p.draw()});requestAnimationFrame(anim)}anim();