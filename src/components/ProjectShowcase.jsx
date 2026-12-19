import React, { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowRight, LayoutGrid, Plus } from 'lucide-react';
import { ARCHIVE, SHOWROOM } from '../data/projects';
import { PROFILE } from '../data/profile';
import useStage from './useStage';
import Hero from './Hero';
import Panel from './Panel';
import Reception from './Reception';
import Gym from './Gym';
import Exchange from './Exchange';
import Savings from './Savings';
import Timer from './Timer';

const demos = {
  mawsemi: Reception,
  gymlog: Gym,
  hedeya: Exchange,
  'life-transformer': Savings,
  hustle: Timer,
  'cpp-lb': lazy(() => import('./Routing')),
};
const ArchiveDemo = lazy(() => import('./ProjectVisuals'));
const number = n => String(n).padStart(2, '0');
const inquiry = p => 'mailto:' + PROFILE.email + '?subject=' + encodeURIComponent('Project inquiry — '+p.title);
const archiveFromURL = () => ARCHIVE.find(p => p.id === location.hash.slice(1));

function ProductLinks({ project, full = false }) {
  return <>
    {project.live && <a href={project.live} target="_blank" rel="noreferrer">{full?'View live project':'Open app'} <ArrowUpRight/></a>}
    {project.repo && (!project.live || full) && <a href={project.repo} target="_blank" rel="noreferrer">{full?'Explore source code':'View source'} <ArrowUpRight/></a>}
  </>;
}

function CaseStudy({ project, close }) {
  const entries = [['The challenge',project.challenge],['The solution',project.solution],
    ['My contribution',project.contribution],['The technology',project.technology],['The outcome',project.desc]];
  function tryDemo() {
    close();
    requestAnimationFrame(() => {
      const demo = document.getElementById('demo-'+project.id);
      if(!demo) return;
      demo.scrollIntoView({block:'center'});
      (demo.querySelector('button:not(:disabled),input,select') || demo).focus({preventScroll:true});
    });
  }
  return <Panel title={project.title} label={project.category} onClose={close}>
    <div className="study">
      <dl>{entries.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <p>{project.note}</p>
      <div className="study-links">
        <button onClick={tryDemo}>Try interactive demo <ArrowRight/></button>
        <ProductLinks project={project} full/>
      </div>
      <a className="inquiry" href={inquiry(project)}>Build something similar <ArrowUpRight/></a>
    </div>
  </Panel>;
}

function Directory({ close, select, initialArchive }) {
  const [archive, setArchive] = useState(initialArchive);
  return <Panel title="Project index" label="KASHEF" onClose={close}>
    <div className="index-switch">
      <button aria-pressed={!archive} onClick={()=>setArchive(false)}>Showroom</button>
      <button aria-pressed={archive} onClick={()=>setArchive(true)}>Engineering Archive</button>
    </div>
    {(archive?ARCHIVE:SHOWROOM).map((project,i)=>
      <a key={project.id} className="index-link" href={'#'+project.id}
         onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){select(archive?project:null);close()}}}>
        <small>{number(i+1)}</small>{project.title}<ArrowUpRight/>
      </a>
    )}
  </Panel>;
}

function Exhibit({ project:p, index, open, archived=false }){
  const ref = useRef();
  const [near,setNear] = useState(p.id!=='cpp-lb');
  const [visible,setVisible] = useState(false);
  const Demo = archived ? ArchiveDemo : demos[p.id];
  const next = SHOWROOM[index+1];
  const [lead,rest]=p.headline.split('. ');
  useEffect(()=>{
    const node=ref.current;
    const load = new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setNear(true);load.disconnect()}
    },{rootMargin:'80% 0px'});
    const watch = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    if(p.id==='cpp-lb')load.observe(node);
    watch.observe(node);
    return ()=>{load.disconnect();watch.disconnect()};
  },[p.id]);
  return <section ref={ref} id={p.id} className={'exhibit '+p.id} data-visible={visible} aria-labelledby={'name-'+p.id} tabIndex={-1}>
    <div className="exhibit-content">
      <div className="story">
        <div className="folio"><button title="Project index" aria-label="Open project index" onClick={()=>open(archived?'archive':'index')}><LayoutGrid/>{archived?'Archive':number(index+1)+' / 06'}</button><i/><h2 id={'name-'+p.id}>{p.title}</h2></div>
        <h3>{rest?<>{lead}. <br/>{rest.replace(/ (\S+)$/, '\u00a0$1')}</>:lead}</h3>
        <p>{p.intro}</p>
        <div className="project-actions">
          <button className="study-button" onClick={()=>open(p)}>Case study <Plus/></button>
          <ProductLinks project={p}/>
          {index===0&&!archived&&<a href={inquiry(p)}>Build something similar <ArrowUpRight/></a>}
        </div>
      </div>
      <div className="instrument" id={'demo-'+p.id} role="group" aria-label={p.title+' interactive demo'} tabIndex={-1}>
        <Suspense fallback={<span role="status">Loading demo…</span>}>
          {near && <Demo project={p} visible={visible}/>}
        </Suspense>
        <small className="demo-label">{p.demo || 'Interactive illustration'}</small>
      </div>
    </div>
    <div className="exhibit-foot">
      <button onClick={()=>open(archived?'archive':'index')}><LayoutGrid/>Project index</button>
      {archived?<a href="#work">Showroom <ArrowRight/></a>:
        <a href={next?'#'+next.id:'#brief'}>{next?<><span>Next</span> {next.title}</>:'Get in touch'} <ArrowDown/></a>}
    </div>
  </section>
}

export default function ProjectShowcase(){
  const ref=useRef();
  const [panel,setPanel]=useState(null);
  const [archive,setArchive]=useState(archiveFromURL);
  const close=()=>setPanel(null);
  const previousArchive=useRef(archive);
  useStage(ref,archive);
  useEffect(()=>{
    const sync=()=>setArchive(archiveFromURL());
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  useLayoutEffect(()=>{
    // Removing an archive exhibit moves all following anchors up by its height.
    const target=archive?.id || location.hash.slice(1);
    if(archive || (previousArchive.current && ['brief','journey','contact'].includes(target))){
      document.getElementById(target)?.scrollIntoView({behavior:'instant'});
    }
    previousArchive.current=archive;
  },[archive]);
  return <>
    <div ref={ref} id="top" className="track">
      <div className="opening"><Hero/></div>
      <div id="work">
        {SHOWROOM.map((p,index)=><Exhibit project={p} index={index} key={p.id} open={setPanel}/>)}
        {archive&&<Exhibit archived project={archive} index={ARCHIVE.indexOf(archive)} key={archive.id} open={setPanel}/>}
      </div>
    </div>
    <section id="brief" className="closing">
      <h2>Have something in mind?</h2>
      <p>From a landing page to a complete business platform, let’s build something that works for you.</p>
      <a href={'mailto:'+PROFILE.email+'?subject=Project%20inquiry'}>Let’s talk <ArrowUpRight/></a>
      <a href="#contact">More ways to reach me</a>
    </section>
    {typeof panel==='string'?<Directory close={close} select={setArchive} initialArchive={panel==='archive'}/>:
      panel&&<CaseStudy project={panel} close={close}/>}
  </>;
}
