import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.js';
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.js';
import MapPin from 'lucide-react/dist/esm/icons/map-pin.js';
import Github from 'lucide-react/dist/esm/icons/github.js';
import BrainCircuit from 'lucide-react/dist/esm/icons/brain-circuit.js';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.js';
import Code2 from 'lucide-react/dist/esm/icons/code-2.js';
import { profile } from '../data';

export default function Identity({navigate}) {
  return <div className="identity-view"><div className="identity-topline"><span className="eyebrow"><i className="status-dot"/> THE PERSON BEHIND THE CODE</span><span className="coordinate">BASED IN THE PHILIPPINES</span></div>
    <div className="identity-main"><div className="identity-copy"><p className="intro-label">Curiosity is the starting point.</p><h1>Reindel<br/><span>Andrada<span className="name-period">.</span></span></h1><p className="role-line">Computer Science student <span>/</span> AI & security</p><p className="mission">I build to understand.<br/>How machines learn. How systems hold up.<br/><span>How technology earns our trust.</span></p><p className="bio">Studying at TUP, grounded in mathematics, and exploring the intersection of machine learning and AI security.</p><div className="hero-actions"><button className="button-primary" onClick={()=>navigate('work')}>Explore my work <ArrowRight size={17}/></button><a className="icon-button" href={profile.links[0].url} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={19}/></a></div></div>
    <aside className="identity-aside"><div className="focus-header"><span className="eyebrow">CURRENT EXPLORATIONS</span><span className="small-cross">+</span></div><div className="focus-item"><BrainCircuit size={21}/><div><span className="mono">01 / INTELLIGENCE</span><h2>Learning from patterns.</h2><p>Machine learning, forecasting,<br/>and computer vision.</p></div></div><div className="focus-item"><ShieldCheck size={21}/><div><span className="mono">02 / TRUST</span><h2>Thinking beyond accuracy.</h2><p>Exploring the security questions<br/>behind intelligent systems.</p></div></div><div className="focus-item"><Code2 size={21}/><div><span className="mono">03 / CRAFT</span><h2>Making ideas work.</h2><p>Practical software, clear logic,<br/>and a mathematical foundation.</p></div></div><div className="aside-foot"><span className="status-dot"/> Learning, building, iterating.</div></aside></div>
    <div className="identity-footer"><span><MapPin size={13}/> Taguig City, Philippines</span><div>{['Python','C++','Java','Mathematics'].map(s=><span key={s}>{s}</span>)}</div></div></div>;
}
