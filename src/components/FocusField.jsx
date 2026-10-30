import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion, useMotionTemplate } from 'framer-motion';

// A quiet light follows only deliberate mouse movement. No perpetual animation.
export default function FocusField({ children }) {
  const ref = useRef(null), reduced = useReducedMotion();
  const x = useMotionValue(700), y = useMotionValue(120);
  const sx = useSpring(x, {stiffness: 70, damping: 28}), sy = useSpring(y, {stiffness: 70, damping: 28});
  const background = useMotionTemplate`radial-gradient(450px circle at ${sx}px ${sy}px, rgba(100, 200, 156, .065), transparent 85%)`;
  return <section id="about" ref={ref} className="hero" onPointerMove={e => {if (reduced || e.pointerType !== 'mouse') return; const rect = ref.current.getBoundingClientRect(); x.set(e.clientX - rect.left); y.set(e.clientY - rect.top);}}><motion.div className="focus-field" aria-hidden="true" style={reduced ? {} : {background}}/>{children}</section>;
}
