import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
export default function AmbientField(){
  const reduced=useReducedMotion(),x=useMotionValue(800),y=useMotionValue(200),sx=useSpring(x,{stiffness:35,damping:25}),sy=useSpring(y,{stiffness:35,damping:25});
  useEffect(()=>{if(reduced)return;const move=e=>{if(e.pointerType==='mouse'){x.set(e.clientX);y.set(e.clientY)}};addEventListener('pointermove',move);return()=>removeEventListener('pointermove',move)},[reduced,x,y]);
  return <div className="ambient" aria-hidden="true"><motion.div className="ambient-light" style={{x:reduced?800:sx,y:reduced?200:sy}}/><div className="margin-scale left"/><div className="margin-scale right"/></div>
}
