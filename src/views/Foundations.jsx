import { lazy, Suspense, useState } from 'react';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.js';
import { education, certificates } from '../data';
import ViewHeading from '../components/ViewHeading';
const LocationMap = lazy(() => import('../components/LocationMap'));

export default function Foundations({theme}) {
  const [tab,setTab]=useState('education');
  return <><ViewHeading index="03" title="Built on fundamentals." text="Mathematical thinking. A growing security mindset."/><div className="segmented" aria-label="Foundation categories"><button aria-pressed={tab==='education'} onClick={()=>setTab('education')}>Education & places</button><button aria-pressed={tab==='learning'} onClick={()=>setTab('learning')}>Learning & credentials</button></div>{tab==='education'?<div className="foundation-grid"><div className="education-list">{education.map(s=><article key={s.id}><span className="eyebrow">{s.years}</span><h2>{s.program}</h2><p>{s.school}</p><small>{s.note}</small></article>)}<div className="math-note"><span className="mono">THE MATHEMATICAL THREAD</span><p>From combinatorics to algorithms: learning to see the structure behind a problem.</p></div></div><Suspense fallback={<div className="map-loading">Opening the map…</div>}><LocationMap theme={theme}/></Suspense></div>:<div className="credentials-view"><div><ShieldCheck size={32}/><h2>Always a student.</h2><p>A foundation in AI, cybersecurity, and software—built one concept at a time.</p><div className="flex flex-wrap gap-2 mt-6">{['Python','C','C++','Java','OpenCV','Mathematics'].map(s=><span className="chip" key={s}>{s}</span>)}</div></div><ul className="certificates">{certificates.map(([title,issuer,date])=><li key={title}><div><h3>{title}</h3><p>{issuer}</p></div><span>{date}</span></li>)}</ul></div>}</>;
}
