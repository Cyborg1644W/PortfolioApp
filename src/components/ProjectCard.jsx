import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.js';
import Code2 from 'lucide-react/dist/esm/icons/code-2.js';
import Plus from 'lucide-react/dist/esm/icons/plus.js';
import Minus from 'lucide-react/dist/esm/icons/minus.js';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.js';

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return <article className="project-card">
    <div className="project-top"><span className="eyebrow"><span className="project-number">{project.number}</span>{project.category}</span><span className="project-status"><span/>{project.status}</span></div>
    <div className="project-title"><h3>{project.title}</h3><p>{project.subtitle}</p></div>
    <dl className="story-grid">{['problem', 'purpose', 'solution'].map((key, i) => <div key={key}><dt><span>0{i + 1}</span> The {key}</dt><dd>{project[key]}</dd></div>)}</dl>
    <button className="spec-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`${project.id}-specs`}><span><Code2 size={16}/>{open ? 'Hide technical specs' : 'View technical specs'}</span>{open ? <Minus size={18}/> : <Plus size={18}/>}</button>
    <AnimatePresence initial={false}>{open && <motion.div key="specs" id={`${project.id}-specs`} role="region" aria-label={`${project.title} technical specifications`} initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} transition={{duration: reduced ? 0 : .26, ease: [.22, 1, .36, 1]}} className="spec-drawer">
      <div className="spec-content"><div className="flex flex-wrap gap-2">{project.stack.map(tech => <span className="chip" key={tech}>{tech}</span>)}</div><ol className="data-flow" aria-label="Data flow">{project.flow.map((step, i) => <li key={step}>{i > 0 && <ArrowRight size={13} aria-hidden="true"/>}<span>{step}</span></li>)}</ol><div className="spec-grid"><div><h4>Architecture</h4><p>{project.architecture}</p></div><div><h4>Data & structures</h4><p>{project.structures}</p></div></div><div className="security-note"><ShieldCheck size={18}/><p>{project.security}</p></div></div>
    </motion.div>}</AnimatePresence>
  </article>;
}
