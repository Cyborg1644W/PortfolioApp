import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Menu, Moon, Sun, X } from 'lucide-react';
import { about, projects, site } from './data';

const LEGACY_HASHES = { identity: 'work', foundations: 'about' };
const sectionIds = ['work', 'about', 'contact'];

function normaliseHash(hash = window.location.hash) {
  const id = hash.replace(/^#/, '');
  if (LEGACY_HASHES[id]) return LEGACY_HASHES[id];
  return sectionIds.includes(id) ? id : 'about';
}

function scrollToId(id, { updateHash = true } = {}) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (updateHash) window.history.pushState({}, '', `#${id}`);
}

function ThemeToggle({ theme, onToggle, mobile = false }) {
  if (mobile) {
    return <button className="theme-toggle theme-toggle-mobile" type="button" onClick={onToggle} aria-label={site.copy.theme}>
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>;
  }

  return <div className="theme-cord" aria-label={site.copy.theme}>
    <span className="cord-line" aria-hidden="true" />
    <motion.button
      className="cord-handle"
      type="button"
      drag="y"
      dragConstraints={{ top: 0, bottom: 90 }}
      dragElastic={{ top: 0, bottom: 0.35 }}
      dragMomentum={false}
      onClick={onToggle}
      onDragEnd={(_, info) => { if (info.offset.y > 22) onToggle(); }}
      aria-label={site.copy.theme}
      title={site.copy.theme}
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </motion.button>
  </div>;
}

function Header({ active, theme, onToggleTheme, scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    returnFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
      if (event.key !== 'Tab') return;
      const sheet = event.currentTarget.querySelector('.menu-sheet');
      const focusable = sheet?.querySelectorAll('button, a[href]');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      returnFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [menuOpen]);

  const navigate = (id) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
    <div className="container header-inner">
      <a className="wordmark" href="#about" onClick={(event) => { event.preventDefault(); navigate('about'); }}>
        {site.name}
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {site.nav.map((item) => <a key={item.id} className={active === item.id ? 'is-active' : ''} href={`#${item.id}`} onClick={(event) => { event.preventDefault(); navigate(item.id); }}>
          {item.label}
        </a>)}
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </nav>
      <div className="mobile-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} mobile />
        <button className="menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label={site.copy.menu} aria-expanded={menuOpen}>
          <Menu size={22} />
        </button>
      </div>
    </div>
    <AnimatePresence>
      {menuOpen && <motion.div className="menu-sheet" role="dialog" aria-modal="true" aria-label={site.copy.menu} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="menu-sheet-head">
          <span className="menu-sheet-name">{site.name}</span>
          <button ref={closeButtonRef} className="menu-button" type="button" onClick={() => setMenuOpen(false)} aria-label={site.copy.close}><X size={22} /></button>
        </div>
        <nav className="menu-sheet-links" aria-label="Mobile navigation">
          {site.nav.map((item) => <a key={item.id} href={`#${item.id}`} onClick={(event) => { event.preventDefault(); navigate(item.id); }}>
            <span>0{site.nav.findIndex((navItem) => navItem.id === item.id) + 1}</span>{item.label}<ArrowUpRight size={20} />
          </a>)}
        </nav>
      </motion.div>}
    </AnimatePresence>
  </header>;
}

function ProjectIcon({ project, size = 'large' }) {
  return project.icon
    ? <img className={`project-icon project-icon-${size}`} src={project.icon} alt={`${project.title} app icon`} width="64" height="64" loading="lazy" />
    : <span className={`project-icon project-icon-${size} project-icon-fallback`} aria-label={`${project.title} ${site.copy.projectFallback}`}>{project.initial}</span>;
}

function CopyEmail({ compact = false }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setError(false);
    } catch {
      setError(true);
      setCopied(false);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setCopied(false); setError(false); }, 2400);
  };

  return <span className={`email-action${compact ? ' email-action-compact' : ''}`}>
    <a className="text-link" href={`mailto:${site.email}`}>{compact ? site.copy.email : site.email} <ArrowUpRight size={18} /></a>
    <button className="copy-button" type="button" onClick={copy} aria-label={site.copy.copyEmail}>
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
    {!compact && <span className="copy-status" role="status">{copied ? site.copy.copied : error ? site.copy.copyFailed : ''}</span>}
  </span>;
}

function Hero({ onSeeWork }) {
  const [portraitAvailable, setPortraitAvailable] = useState(null);
  const github = site.links.find((link) => link.label === site.copy.github);
  useEffect(() => {
    const image = new window.Image();
    image.onload = () => setPortraitAvailable(true);
    image.onerror = () => setPortraitAvailable(false);
    image.src = site.portrait;
  }, []);
  return <section className="hero-section" data-section="about" id="about">
    <div className="container">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            {portraitAvailable === true ? <img className="hero-portrait-mobile" src={site.portrait} alt={site.portraitAlt} width="88" height="110" /> : <span className="hero-monogram-mobile">{site.monogram}</span>}
            <div><span>{site.location}</span>{site.availability && <span>{site.availability}</span>}</div>
          </div>
          <h1 className="hero-name">Reindel<br />Andrada<span className="hero-dot">.</span></h1>
          <p className="hero-sentence">{site.heroSentence}</p>
          <div className="hero-actions">
            <button className="button button-primary" type="button" onClick={onSeeWork}>{site.copy.seeWork}<ArrowRight size={18} /></button>
            <CopyEmail compact />
            {site.resume && <a className="text-link" href={site.resume.url} target="_blank" rel="noreferrer">{site.copy.resume} <ArrowUpRight size={18} /></a>}
            {github && <a className="text-link" href={github.url} target="_blank" rel="noreferrer">{site.copy.github} <ArrowUpRight size={18} /></a>}
          </div>
        </div>
        <div className="hero-portrait-wrap">
          {portraitAvailable === true ? <img className="hero-portrait" src={site.portrait} alt={site.portraitAlt} width="800" height="1000" fetchPriority="high" /> : <div className="hero-monogram" role="img" aria-label={site.copy.portraitFallback}>{site.monogram}</div>}
        </div>
      </div>
      <ProjectStrip />
    </div>
  </section>;
}

function ProjectStrip() {
  return <div className="project-strip" aria-label="Selected projects">
    {projects.map((project) => <a className="project-tile" key={project.id} href={`#${project.id}`} style={{ backgroundColor: project.color, color: project.onColor }} onClick={(event) => {
      event.preventDefault();
      document.getElementById(project.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState({}, '', `#${project.id}`);
    }}>
      <ProjectIcon project={project} size="tile" />
      <span className="project-tile-copy"><strong>{project.title}</strong><span>{project.oneLiner}</span></span>
      <ArrowUpRight size={20} />
    </a>)}
  </div>;
}

function Work() {
  return <section className="section work-section" data-section="work" id="work">
    <div className="container">
      <div className="section-heading"><span className="section-index">01</span><h2>{site.copy.workIntro}</h2></div>
      <div className="work-panels">
        {projects.map((project) => <article className="work-panel" id={project.id} key={project.id} style={{ backgroundColor: project.color, color: project.onColor }}>
          <div className="work-panel-copy">
            <ProjectIcon project={project} />
            <p className="project-label">{project.label}</p>
            <h3>{project.title}</h3>
            <p className="project-one-liner">{project.oneLiner}</p>
            <div className="chip-row">{project.stack.map((tech) => <span className="chip" key={tech}>{tech}</span>)}</div>
          </div>
          <div className="work-panel-proof" aria-label={site.copy.projectFallback}>
            <span className="proof-wordmark">{project.title}</span>
            <span className="proof-status">{project.status}</span>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function About() {
  return <section className="section about-section" data-section="about" id="about-details">
    <div className="container about-grid">
      <div><span className="section-index">02</span><h2>{site.copy.aboutIntro}</h2></div>
      <div className="about-content">
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="education-entry"><span>{about.education.years}</span><strong>{about.education.program}</strong><p>{about.education.school}</p><small>{about.education.note}</small></div>
        <p className="tools-line"><span>Tools</span>{about.tools.join(' · ')}</p>
      </div>
    </div>
  </section>;
}

function Contact() {
  return <section className="section contact-section" data-section="contact" id="contact">
    <div className="container">
      <div className="section-heading"><span className="section-index">03</span><h2>{site.copy.contactIntro}</h2></div>
      <div className="contact-main"><CopyEmail />{site.availability && <p>{site.availability}</p>}</div>
      <div className="contact-links">{site.links.filter((link) => ['GitHub', 'LinkedIn'].includes(link.label)).map((link) => <a key={link.label} className="text-link" href={link.url} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={18} /></a>)}{site.resume && <a className="text-link" href={site.resume.url}>{site.copy.resume} <ArrowUpRight size={18} /></a>}</div>
    </div>
  </section>;
}

export default function App() {
  const [active, setActive] = useState(() => normaliseHash());
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const stored = window.localStorage.getItem('ra-theme');
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {}
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const current = window.location.hash.replace(/^#/, '');
    if (LEGACY_HASHES[current]) window.history.replaceState({}, '', `#${LEGACY_HASHES[current]}`);
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (LEGACY_HASHES[hash]) {
        window.history.replaceState({}, '', `#${LEGACY_HASHES[hash]}`);
        scrollToId(LEGACY_HASHES[hash], { updateHash: false });
        return;
      }
      if (sectionIds.includes(hash)) scrollToId(hash, { updateHash: false });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem('ra-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const observed = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.dataset.section || visible[0].target.id);
    }, { rootMargin: '-25% 0px -65% 0px', threshold: [0.1, 0.35, 0.6] });
    observed.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goToWork = useCallback(() => scrollToId('work'), []);

  return <>
    <a className="skip-link" href="#main">{site.copy.skip}</a>
    <Header active={active} scrolled={scrolled} theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
    <main id="main">
      <Hero onSeeWork={goToWork} />
      <Work />
      <About />
      <Contact />
    </main>
    <footer className="site-footer"><div className="container"><span>{site.footerLine}</span><span>{new Date().getFullYear()}</span></div></footer>
  </>;
}
