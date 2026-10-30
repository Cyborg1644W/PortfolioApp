import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
export default function Scramble({text}) {
  const [display,setDisplay]=useState(text),timer=useRef(),reduced=useReducedMotion();
  useEffect(()=>()=>clearInterval(timer.current),[]);
  function run(){if(reduced)return;clearInterval(timer.current);let frame=0;timer.current=setInterval(()=>{frame++;setDisplay([...text].map((c,i)=>i<frame/2||c===' '?c:'0123456789ABCDEF'[(i*7+frame*3)%16]).join(''));if(frame>=text.length*2){clearInterval(timer.current);setDisplay(text)}},25)}
  return <span onMouseEnter={run} aria-label={text}><span aria-hidden="true">{display}</span></span>;
}
