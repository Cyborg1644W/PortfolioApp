import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.js';
import Github from 'lucide-react/dist/esm/icons/github.js';
import { projects, profile } from '../data';
import ProjectCard from '../components/ProjectCard';
import ViewHeading from '../components/ViewHeading';

export default function Work({selected,setSelected}) {
  const reduced = useReducedMotion();
  return <><ViewHeading index="02" title="Ideas, made tangible." text="The problem first. The engineering when you want it."/><div className="work-layout"><div className="project-index" aria-label="Select a project">{projects.map((p,i)=><button key={p.id} onClick={()=>setSelected(i)} aria-pressed={selected===i} className={selected===i?'project-option selected':'project-option'}><span className="mono">/{p.number}</span><div><strong>{p.title}</strong><small>{p.category}</small></div><ArrowUpRight size={16}/></button>)}<a href={profile.links[0].url} target="_blank" rel="noreferrer" className="index-github"><Github size={14}/> Explore GitHub <ArrowUpRight size={13}/></a><p className="index-note">Three projects.<br/>Three different ways<br/>to solve a real problem.</p></div><AnimatePresence mode="wait" initial={false}><motion.div key={selected} className="project-detail" initial={{opacity:0,x:reduced?0:12}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-8}} transition={{duration:reduced?0:.18}}><ProjectCard project={projects[selected]}/></motion.div></AnimatePresence></div></>;
}
