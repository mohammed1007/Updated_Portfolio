import { useLayoutEffect } from 'react';

const clamp = x => Math.max(-1, Math.min(1, x));

// Normal document flow keeps each demo usable even when it exceeds the viewport.
// Only the presentation follows the scroll. No wheel handlers or snap targets.
export default function useStage(track, archive) {
  useLayoutEffect(() => {
    const root = track.current;
    const opening = root.querySelector('.opening');
    const glass = opening.querySelector('canvas');
    const header = document.querySelector('header');
    const exhibits = [...root.querySelectorAll('.exhibit')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0, lastReveal=-1;
    function render(){
      frame=0;
      const rects=exhibits.map(node=>node.getBoundingClientRect());
      const y=header.offsetHeight / 2;
      const current=rects.findIndex(r=>r.top<=y && r.bottom>y);
      const first=rects[0].top, height=opening.offsetHeight;
      const reveal=reduced.matches?0:Math.max(0,clamp(1-first/height));
      header.classList.toggle('dark',current>=0 && exhibits[current].id!=='hedeya');
      header.classList.toggle('over',first<y);
      if(reveal!==lastReveal){
        opening.style.setProperty('--out', reveal);
        glass.dispatchEvent(new CustomEvent('reveal',{detail:reveal}));
        lastReveal=reveal;
      }
      rects.forEach((r,i)=>{
        if(r.bottom < -100 || r.top>innerHeight+100)return;
        const offset=reduced.matches?0:clamp((r.top+r.height/2-innerHeight/2)/Math.max(innerHeight,r.height));
        exhibits[i].style.setProperty('--travel',offset.toFixed(4));
      });
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(render)}
    function navigate(event){
      const link=event.target.closest('a[href^="#"]');
      if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey)return;
      const target=document.getElementById(link.hash.slice(1));
      if(!target||Math.abs(target.getBoundingClientRect().top)<innerHeight*1.4||!document.startViewTransition||reduced.matches)return;
      event.preventDefault();
      requestAnimationFrame(()=>document.startViewTransition(()=>{
        if(location.hash!==link.hash)history.pushState(null,'',link.hash);
        target.scrollIntoView({behavior:'instant'});
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        render();
        window.dispatchEvent(new Event('hashchange'));
      }));
    }
    const observer=new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    document.addEventListener('click',navigate,true);
    reduced.addEventListener('change',schedule);
    const target=document.getElementById(location.hash.slice(1));
    if(target && !window.scrollY)target.scrollIntoView({behavior:'instant'});
    render();
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      document.removeEventListener('click',navigate,true);
      reduced.removeEventListener('change',schedule);
    };
  },[track,archive]);
}
