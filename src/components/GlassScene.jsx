import React,{useEffect,useImperativeHandle,useRef} from 'react';
import {paint} from './sculpture';

export default function GlassScene({ref}){
  const canvas=useRef(),plate=useRef(),controller=useRef();
  useImperativeHandle(ref,()=>({spin:()=>controller.current?.spin()}),[]);
  useEffect(()=>{
    const el=canvas.current, image=plate.current, ctx=el.getContext('2d');
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let yaw=0,aim=0,light=390,target=390,start=null,last=0,velocity=0,frame=0,progress=0,dirty=true;
    const draw=()=>{
      frame=0;
      if(!image.naturalWidth)return;
      yaw+=(aim-yaw)*(motion.matches?1:.22);
      light+=(target-light)*(motion.matches?1:.13);
      if(Math.abs(yaw-aim)<.0005)yaw=aim;
      if(Math.abs(light-target)<.4)light=target;
      const tilt=Math.abs(Math.sin(yaw/2));
      const blend=Math.min(1,tilt*16+progress*10);
      if(dirty || progress<1){
        // The photograph supplies the contact shadows while the model is at rest.
        image.style.opacity=1-blend;
        paint(ctx,image,yaw,light,progress);dirty=false;
      }
      if(yaw!==aim || light!==target)request();
    };
    function request(){if(!frame)frame=requestAnimationFrame(draw)}
    const size=()=>{
      const width=Math.min(1920,Math.round(el.clientWidth*Math.min(devicePixelRatio,2)));
      if(width>0){el.width=width;el.height=Math.round(width*2/3);dirty=true;request()}
    };
    const observer=new ResizeObserver(size);observer.observe(el);
    // The stage already runs inside requestAnimationFrame. Draw in that frame
    // so the physical split and the CSS camera move are always synchronized.
    const scroll=event=>{
      progress=event.detail;dirty=true;
      cancelAnimationFrame(frame);
      draw();
    };
    const spin=()=>{aim+=motion.matches?Math.PI/4:2*Math.PI;request()};
    controller.current={spin};
    const pointer=e=>{
      if(start!==null || motion.matches || progress>=1)return;
      target=(e.clientX/innerWidth)*1200-140;request();
    };
    const down=e=>{
      if(e.button!==0)return;
      el.setPointerCapture(e.pointerId);start=last=e.clientX;velocity=0;aim=yaw;
    };
    const move=e=>{
      if(start===null)return;
      velocity=(e.clientX-last)*6/el.clientWidth;last=e.clientX;
      aim+=velocity;request();
    };
    const release=()=>{
      if(start===null)return;
      start=null;
      if(!motion.matches)aim=Math.round((aim+velocity*2)/(2*Math.PI))*2*Math.PI;
      request();
    };
    const key=e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();spin()}
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();aim+=(e.key==='ArrowRight'?1:-1)*Math.PI/6;request();
      }
      if(e.key==='Home'){e.preventDefault();aim=0;request()}
    };
    const listeners=[[image,'load',size],[window,'pointermove',pointer],[el,'pointerdown',down],[el,'pointermove',move],[el,'lostpointercapture',release],[el,'keydown',key],[el,'reveal',scroll]];
    listeners.forEach(([node,type,fn])=>node.addEventListener(type,fn));
    size();
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);listeners.forEach(([node,type,fn])=>node.removeEventListener(type,fn))};
  },[]);
  return <div className="sculpture">
    <img ref={plate} src="/kashef.jpg" alt="" fetchPriority="high" draggable="false"/>
    <canvas ref={canvas} tabIndex="0" role="button" aria-label="Rotate the glass MK. Drag, use arrow keys, or press Enter to spin. Home resets."/>
  </div>
}
