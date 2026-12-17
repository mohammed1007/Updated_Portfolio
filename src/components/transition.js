// The same points change roles between exhibits. Rebuild only while scrolling.
const tau=2*Math.PI;
function sample(chapter,i,n){
  const t=i/n, lane=i%3, a=t*tau;
  switch(chapter){
    case 0: return [(.19+.61*t),.68-.55*t];
    case 1: return [.18+.64*t,.48+(lane-1)*.24*Math.sin(t*Math.PI/2)];
    case 2: return [.5+.14*Math.cos(a),.40+.14*Math.sin(a)];
    case 3: return [.5+.32*Math.cos(3*a),.32+.115*lane+.092*Math.sin(3*a)];
    case 4: {
      const x=[.34,.19,.53,.39,.68][i%5],y=[.21,.41,.41,.62,.62][i%5];
      return [x+.048*Math.cos(a),y+.048*Math.sin(a)];
    }
    case 5: return [.19+.62*t,.32+.17*lane];
    default:return [.24+(i%9)*.066,.22+Math.floor(i/9)*.066];
  }
}
const colors=[[255,250,235],[206,228,255],[255,108,57],[98,243,198],[191,164,249],[251,200,125],[166,255,202]];
const points=colors.map((_,chapter)=>Array.from({length:81},(_,i)=>sample(chapter,i,81)));
const sprites=new Map();

// A small reusable texture replaces a shadow blur for every particle in every frame.
function glow(rgb){
  const key=rgb.join(',');
  if(sprites.has(key))return sprites.get(key);
  const tile=document.createElement('canvas');
  tile.width=tile.height=48;
  const pen=tile.getContext('2d');
  const gradient=pen.createRadialGradient(24,24,0,24,24,24);
  for(const [radius,alpha] of [[0,1],[.19,1],[.25,.48],[.48,.21],[1,0]]){
    gradient.addColorStop(radius,'rgba('+key+','+alpha+')');
  }
  pen.fillStyle=gradient;
  pen.fillRect(0,0,48,48);
  sprites.set(key,tile);
  return tile;
}

export function transition(canvas,position,reduced){
  const chapter=Math.floor(position), t=(position-chapter-.18)/.64;
  if(reduced||t<=0||t>=1||chapter>=6){
    if(!canvas.hidden)canvas.hidden=true;
    return;
  }
  const w=canvas.parentElement.clientWidth,h=canvas.parentElement.clientHeight;
  const ratio=Math.min(devicePixelRatio,1.5,1600/Math.max(w,h));
  if(canvas.hidden)canvas.hidden=false;
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  const ctx=canvas.getContext('2d');
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const blend=t*t*(3-2*t),arc=Math.sin(t*Math.PI);
  const tint=Math.round(blend*16)/16;
  const sprite=glow(colors[chapter].map((v,k)=>Math.round(v*(1-tint)+colors[chapter+1][k]*tint)));
  const portrait=matchMedia('(max-width:620px),(max-aspect-ratio:9/10)').matches;
  const span=portrait?Math.min(w,.6*h):Math.min(.59*w,h);
  const cx=w*(portrait?.50:.695),cy=h*(portrait?.65:.49);
  for(let i=0;i<81;i++){
    const [u,v]=points[chapter][i],[x,y]=points[chapter+1][i];
    const r=arc*(.023+.115*Math.sin(4*i));
    const px=cx+span*(u*(1-blend)+x*blend-.5+r*Math.cos(t*tau+i));
    const py=cy+span*(v*(1-blend)+y*blend-.5+r*Math.sin(t*tau+i));
    ctx.globalAlpha=arc*arc*(.65+.3*Math.cos(i));
    const radius=Math.max(1,span*.003)*(1+.4*Math.sin(i))*5;
    ctx.drawImage(sprite,px-radius,py-radius,radius*2,radius*2);
  }
}
