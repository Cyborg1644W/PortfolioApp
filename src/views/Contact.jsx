import { useEffect, useRef, useState } from 'react';
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.js';
import Copy from 'lucide-react/dist/esm/icons/copy.js';
import Check from 'lucide-react/dist/esm/icons/check.js';
import MapPin from 'lucide-react/dist/esm/icons/map-pin.js';
import { profile } from '../data';
import Scramble from '../components/Scramble';

export default function Contact() {
  const [copied,setCopied]=useState(false), [error,setError]=useState(false); const timer=useRef();
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  async function copy(){try{await navigator.clipboard.writeText(profile.email);setCopied(true);setError(false);clearTimeout(timer.current);timer.current=setTimeout(()=>setCopied(false),2400);}catch{setError(true);}}
  return <div className="contact-view"><span className="eyebrow">04 / CONTACT</span><h1>Let’s exchange<br/><span>ideas.</span></h1><p>AI, mathematics, software, or a problem worth solving.<br/>I’m open to a good conversation.</p><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={22}/></a><button onClick={copy} className="icon-button" aria-label="Copy email address">{copied?<Check size={18}/>:<Copy size={18}/>}</button></div><span className="copy-status" role="status">{copied?'Email copied.':error?'Select the email text to copy it manually.':' '}</span><div className="contact-socials">{profile.links.map(link=><a key={link.label} href={link.url} target="_blank" rel="noreferrer"><Scramble text={link.label}/><ArrowUpRight size={16}/></a>)}</div><div className="contact-location"><MapPin size={14}/> Taguig City, Philippines <span>UTC +08:00</span></div></div>;
}
