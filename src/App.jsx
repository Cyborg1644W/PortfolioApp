import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import Fingerprint from 'lucide-react/dist/esm/icons/fingerprint.js';
import Layers from 'lucide-react/dist/esm/icons/layers.js';
import GraduationCap from 'lucide-react/dist/esm/icons/graduation-cap.js';
import Mail from 'lucide-react/dist/esm/icons/mail.js';
import Sun from 'lucide-react/dist/esm/icons/sun.js';
import Moon from 'lucide-react/dist/esm/icons/moon.js';
import AmbientField from './components/AmbientField';
import Scramble from './components/Scramble';
import Identity from './views/Identity';
import Work from './views/Work';
import Foundations from './views/Foundations';
import Contact from './views/Contact';

const views = [
  {id:'about',      label:'Identity',     icon:Fingerprint},
  {id:'work',       label:'Work',         icon:Layers},
  {id:'foundations',label:'Foundations',  icon:GraduationCap},
  {id:'contact',    label:'Contact',      icon:Mail},
];
const getView = () =>
  views.some(v => v.id === location.hash.slice(1)) ? location.hash.slice(1) : 'about';

/* ── Pull Cord – real spring physics ─────────────────────────────── */
const PULL_TRIGGER = 22;

function PullCord({ theme, onToggle, reduced }) {
  const rawY    = useMotionValue(0);
  const springY = useSpring(rawY, { stiffness: 320, damping: 16, mass: 0.55 });

  const lineScaleY  = useTransform(springY, [0, 90], [1, 2.1]);
  const lineOpacity = useTransform(springY, [0, 12, 90], [0.55, 1, 0.35]);
  const glowOpacity = useTransform(springY, [0, PULL_TRIGGER, 90], [0, 1, 0.5]);
  const iconRotate  = useTransform(springY, [0, 90], [0, 200]);
  const labelOp     = useTransform(springY, [0, 10], [0, 1]);

  const isDragging = useRef(false);
  const didTrigger = useRef(false);

  const onDragStart = useCallback(() => {
    isDragging.current = true;
    didTrigger.current = false;
  }, []);

  const onDragEnd = useCallback((_, info) => {
    if (info.offset.y > PULL_TRIGGER && !didTrigger.current) {
      didTrigger.current = true;
      onToggle();
    }
    rawY.set(0);
    setTimeout(() => { isDragging.current = false; }, 0);
  }, [rawY, onToggle]);

  const onClick = useCallback(() => {
    if (!isDragging.current) {
      rawY.set(14);
      setTimeout(() => rawY.set(0), 90);
      onToggle();
    }
  }, [rawY, onToggle]);

  if (reduced) {
    return (
      <div className="theme-cord">
        <span className="cord-line"/>
        <button className="cord-handle" onClick={onToggle}
          aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`}>
          {theme==='dark' ? <Sun size={16}/> : <Moon size={16}/>}
        </button>
        <span className="cord-label">CLICK</span>
      </div>
    );
  }

  return (
    <div className="theme-cord">
      <motion.span
        className="cord-line"
        style={{ scaleY: lineScaleY, opacity: lineOpacity, transformOrigin: 'top center' }}
      />
      <motion.button
        className="cord-handle"
        aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode. Click or pull down.`}
        drag="y"
        dragConstraints={{ top: 0, bottom: 95 }}
        dragElastic={{ top: 0, bottom: 0.45 }}
        dragMomentum={false}
        style={{ y: springY }}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onClick={onClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.88 }}
      >
        <motion.span className="cord-icon-wrap" style={{ rotate: iconRotate }}>
          {theme==='dark' ? <Sun size={16}/> : <Moon size={16}/>}
        </motion.span>
        <motion.span className="cord-handle-glow" style={{ opacity: glowOpacity }}/>
      </motion.button>
      <motion.span className="cord-label" style={{ opacity: labelOp }}>
        PULL TO SWITCH
      </motion.span>
    </div>
  );
}

/* ── App ─────────────────────────────────────────────────────────── */
export default function App() {
  const [active,   setActive]   = useState(getView);
  const [selected, setSelected] = useState(0);
  const [theme,    setTheme]    = useState(() => {
    try { return localStorage.getItem('ra-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  const reduced = useReducedMotion();
  const stage   = useRef(null);
  const first   = useRef(true);

  useEffect(() => {
    const update = () => setActive(getView());
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ra-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    stage.current?.scrollTo({ top: 0 });
  }, [active]);

  const navigate    = (id) => { if (id !== active) { setActive(id); location.hash = id; } };
  const toggleTheme = ()   => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <MotionConfig reducedMotion="user">
      <AmbientField/>
      <a href="#main" className="skip-link"
        onClick={e => { e.preventDefault(); stage.current?.focus(); }}>
        Skip to content
      </a>
      <header className="app-header">
        <button className="brand" onClick={() => navigate('about')} aria-label="Reindel Andrada home">
          <span className="brand-mark">ra<span>.</span></span>
          <span>Reindel Andrada</span>
        </button>
        <div className="header-context">
          <span className="status-dot"/> PERSONAL PORTFOLIO <span className="header-slash">/</span> 2026
        </div>
      </header>
      <PullCord theme={theme} onToggle={toggleTheme} reduced={reduced}/>
      <main id="main" ref={stage} className="stage" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={active}
            className={`view view-${active}`}
            aria-label={views.find(v => v.id === active).label}
            initial={{ opacity: 0, y: reduced ? 0 : 16, filter: reduced ? 'none' : 'blur(6px)' }}
            animate={{ opacity: 1, y: 0,                 filter: 'blur(0px)' }}
            exit  ={{ opacity: 0, y: reduced ? 0 : -10,  filter: reduced ? 'none' : 'blur(4px)' }}
            transition={{ duration: reduced ? 0 : .27, ease: [.16, .77, .38, 1] }}
            onAnimationComplete={() => {
              if (document.activeElement?.closest('.dock'))
                stage.current?.focus({ preventScroll: true });
            }}
          >
            {active === 'about'       ? <Identity navigate={navigate}/>
            :active === 'work'        ? <Work selected={selected} setSelected={setSelected}/>
            :active === 'foundations' ? <Foundations theme={theme}/>
            :<Contact/>}
          </motion.section>
        </AnimatePresence>
      </main>
      <footer className="app-footer">
        <span>© {new Date().getFullYear()} REINDEL ANDRADA</span>
        <span>THOUGHTFULLY BUILT. ALWAYS EVOLVING.</span>
      </footer>
      <nav className="dock" aria-label="Portfolio views">
        {views.map(({ id, label, icon: Icon }) => (
          <button key={id}
            aria-current={active === id ? 'page' : undefined}
            aria-label={label} title={label}
            onClick={() => navigate(id)}>
            {active === id &&
              <motion.span className="dock-active" layoutId="dock-active"
                transition={{ type:'spring', stiffness:420, damping:36 }}/>}
            <Icon size={19}/>
            <span className="dock-label"><Scramble text={label}/></span>
          </button>
        ))}
      </nav>
    </MotionConfig>
  );
}
