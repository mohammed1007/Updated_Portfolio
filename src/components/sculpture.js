// Mesh outlines in the same coordinate system as the studio texture.
const letters = [
  [[247,289],[278,257],[407,257],[551,462],[676,256],[801,255],[806,290],[806,722],[670,725],[668,481],[540,677],[401,481],[398,722],[253,725]],
  [[848,256],[969,255],[978,284],[978,426],[1120,255],[1262,255],[1295,283],[1077,495],[1281,722],[1126,722],[976,556],[976,720],[850,723]]
];
const clamp = n=>Math.max(0,Math.min(1,n));
const outline = points=>{
  const path = new Path2D();
  points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));
  path.closePath();
  return path;
};
const faces=letters.map(outline);

function drawLetter(ctx,texture,points,i,yaw,light,gap){
  // Orthographic camera. Extrude each edge 108 units along the local z axis.
  const c=Math.cos(yaw), s=Math.sin(yaw), center=768+(i?1:-1)*gap;
  const project=([x,y],z)=>[center+(x-768)*c+z*s,y];
  const z=c>=0?54:-54;
  const front=points.map(p=>project(p,z)),back=points.map(p=>project(p,-z));
  const sides=[];
  points.forEach(([x,y],j)=>{
    const k=(j+1)%points.length;
    const [u,v]=points[k];
    if ((v-y)*s>=0) return;
    sides.push({depth:-(x+u-1536)*s/2,path:outline([front[j],front[k],back[k],back[j]]),j,k});
  });
  sides.sort((a,b)=>a.depth-b.depth);
  for(const {path,j,k} of sides){
    const [x,y]=front[j], [a,b]=back[k];
    const grad=ctx.createLinearGradient(x,y,a,b);
    const shine=.44+.18*Math.sin(yaw*3+j);
    for(const [t,col] of [[0,'#333238'],[.02,'#fff'],[.08,'#938a84'],[.16,'#d8e2ec'],[shine-.08,'#f7f4f0'],[shine,'#fff'],[shine+.02,'#a6b8c7'],[.78,'#615f5b'],[.93,'#ffe5c6'],[.98,'#fff'],[1,'#3b3836']]) grad.addColorStop(t,col);
    ctx.fillStyle=grad;ctx.fill(path);
    ctx.strokeStyle='#ffffffcd';ctx.lineWidth=2;ctx.stroke(path);
    ctx.strokeStyle='#2621248a';ctx.lineWidth=.85;ctx.stroke(path);
  }
  if(Math.abs(c)<.001)return;
  ctx.save();
  ctx.translate(center+z*s,0);ctx.scale(c,1);ctx.translate(-768,0);
  ctx.clip(faces[i]);ctx.drawImage(texture,0,0);
  const gleam=ctx.createLinearGradient(210+light,80,580+light,230);
  gleam.addColorStop(0,'#fff0');gleam.addColorStop(.35,'#fff2');
  gleam.addColorStop(.39,'#fff8');gleam.addColorStop(.42,'#fff3');gleam.addColorStop(1,'#fff0');
  ctx.fillStyle=gleam;ctx.fillRect(200,240,1120,500);
  ctx.restore();
}

export function paint(ctx,image,angle,light,progress) {
  const w=ctx.canvas.width,h=ctx.canvas.height;
  ctx.setTransform(w/1536,0,0,h/1024,0,0);
  ctx.clearRect(0,0,1536,1024);
  const split=progress;
  const moving=clamp(Math.abs(Math.sin(angle/2))*12+split*8);
  if(moving){
    ctx.save();ctx.globalAlpha=moving*.24;
    const width=85+450*Math.abs(Math.cos(angle));
    ctx.translate(790,718);ctx.scale(width+46,42);
    const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
    shadow.addColorStop(0,'#40342c');shadow.addColorStop(1,'#40342c00');
    ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  const order=Math.sin(angle)>0?[1,0]:[0,1];
  for(const i of order)drawLetter(ctx,image,letters[i],i,angle+(i?1:-1)*split*1.15,light+300*Math.sin(angle)+split*700,split*320);
}
