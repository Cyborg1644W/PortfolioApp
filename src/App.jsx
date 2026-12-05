import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Moon, Sun } from 'lucide-react';
import { about, certificates, projects, site } from './data';
import { PlatformIcon } from './components/icons';

const LazyLocationMap = lazy(() => import('./components/LocationMap'));
const LazyProjectView = lazy(() => import('./views/ProjectView'));
const PROJECT_BY_SLUG = new Map(projects.map((project) => [project.slug, project]));

function parseHash(hash = window.location.hash) {
  const value = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  if (!value || value === 'work' || value === 'identity') return { type: 'home' };
  if (value === 'about' || value === 'foundations') return { type: 'about' };
  if (value === 'contact') return { type: 'contact' };
  if (PROJECT_BY_SLUG.has(value)) return { type: 'project', slug: value };
  return { type: 'home' };
}

function routeHash(route) {
  if (route.type === 'project') return `#/${route.slug}`;
  if (route.type === 'about') return '#/about';
  if (route.type === 'contact') return '#/contact';
  return '#/';
}

function routeKey(route) {
  return route.type === 'project' ? route.slug : route.type;
}

function routeTitle(route) {
  if (route.type === 'project') return PROJECT_BY_SLUG.get(route.slug)?.title || site.copy.routeProject;
  if (route.type === 'about') return site.copy.routeAbout;
  if (route.type === 'contact') return site.copy.routeContact;
  return site.copy.routeHome;
}

function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash());

  useEffect(() => {
    const syncRoute = () => {
      const nextRoute = parseHash();
      const canonical = routeHash(nextRoute);
      if (window.location.hash !== canonical) window.history.replaceState({}, '', canonical);
      setRoute(nextRoute);
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = useCallback((nextRoute) => {
    const canonical = routeHash(nextRoute);
    if (window.location.hash === canonical) {
      setRoute(nextRoute);
      return;
    }
    window.history.pushState({}, '', canonical);
    setRoute(nextRoute);
  }, []);

  return [route, navigate];
}

function ThemeToggle({ theme, onToggle, mobile = false }) {
  if (mobile) {
    return <button className="theme-toggle theme-toggle-mobile" type="button" onClick={onToggle} aria-label={site.copy.theme} title={site.copy.theme}>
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

function navIsActive(route, id) {
  if (id === 'home') return route.type === 'home' || route.type === 'project';
  return route.type === id;
}

function Header({ route, theme, onToggleTheme, navigate }) {
  const go = (event, nextRoute) => {
    event.preventDefault();
    navigate(nextRoute);
  };

  return <>
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#/" onClick={(event) => go(event, { type: 'home' })}>{site.name}</a>
        <nav className="desktop-nav" aria-label={site.copy.routeHome}>
          {site.nav.map((item) => {
            const nextRoute = item.id === 'home' ? { type: 'home' } : { type: item.id };
            const active = navIsActive(route, item.id);
            return <a
              className={`${active ? 'is-active ' : ''}${item.id === 'contact' ? 'nav-contact' : ''}`}
              key={item.id}
              href={item.href}
              onClick={(event) => go(event, nextRoute)}
              aria-current={active ? 'page' : undefined}
            >{item.label}</a>;
          })}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
        <div className="mobile-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} mobile />
        </div>
      </div>
    </header>
    <nav className="mobile-tabbar" aria-label={site.copy.routeHome}>
      {site.nav.map((item) => {
        const nextRoute = item.id === 'home' ? { type: 'home' } : { type: item.id };
        const active = navIsActive(route, item.id);
        return <a key={item.id} href={item.href} onClick={(event) => go(event, nextRoute)} aria-current={active ? 'page' : undefined}>
          <span className={active ? 'tab-indicator is-active' : 'tab-indicator'} aria-hidden="true" />
          {item.label}
        </a>;
      })}
    </nav>
  </>;
}

function accountAccessibleName(account) {
  const handle = account.handle ? `, ${account.handle}` : '';
  return `${account.label}${handle}, ${site.copy.opensInNewTab}`;
}

function externalAccountProps(account) {
  return {
    href: account.url,
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-label': accountAccessibleName(account),
  };
}

function ProjectIcon({ project, size = 'large' }) {
  return project.icon
    ? <img className={`project-icon project-icon-${size}`} src={project.icon} alt={`${project.title} app icon`} width="64" height="64" loading="eager" />
    : <span className={`project-icon project-icon-${size} project-icon-fallback`} role="img" aria-label={`${project.title} — ${site.copy.projectFallback}`}>{project.initial}</span>;
}

function ProjectMedia({ project }) {
  const rawSource = project.kind === 'mobile'
    ? project.screens?.[0]
    : project.cover
      ? { src: project.cover, alt: `${project.title} project visual` }
      : null;
  const source = typeof rawSource === 'string' ? { src: rawSource, alt: `${project.title} project visual` } : rawSource;

  if (!source) return <span className="project-row-initial" aria-hidden="true">{project.initial}</span>;

  const image = <img src={source.src} alt={source.alt} width="640" height="360" loading="eager" />;
  if (project.kind === 'mobile') {
    return <span className="project-row-media project-row-media-mobile" aria-hidden="true">
      <span className="project-phone project-phone-back">{image}</span>
      <span className="project-phone project-phone-front">{image}</span>
    </span>;
  }

  if (project.kind === 'web') {
    return <span className="project-row-media project-row-media-browser" aria-hidden="true">
      <span className="browser-bar"><i /><i /><i /></span>
      {image}
    </span>;
  }

  return <span className="project-row-media project-row-media-vision" aria-hidden="true">{image}</span>;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setError(false);
    } catch {
      setCopied(false);
      setError(true);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setCopied(false); setError(false); }, 2400);
  };

  return <span className="email-action">
    <a className="email-link" href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={18} aria-hidden="true" /></a>
    <button className="copy-button" type="button" onClick={copy} aria-label={site.copy.copyEmail}>
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
    <span className="copy-status" role="status" aria-live="polite">{copied ? site.copy.copied : error ? site.copy.copyFailed : ''}</span>
  </span>;
}

function useViewFocus(selector = '[data-view-heading]') {
  useEffect(() => {
    const focusHeading = window.setTimeout(() => document.querySelector(selector)?.focus({ preventScroll: true }), 0);
    return () => window.clearTimeout(focusHeading);
  }, [selector]);
}

function Portrait() {
  const [available, setAvailable] = useState(null);

  useEffect(() => {
    const image = new window.Image();
    image.onload = () => setAvailable(true);
    image.onerror = () => setAvailable(false);
    image.src = site.portrait;
  }, []);

  if (available === true) return <img className="profile-portrait" src={site.portrait} alt={site.portraitAlt} width="112" height="140" fetchPriority="high" />;
  return <div className="profile-monogram" role="img" aria-label={site.copy.portraitFallback}>{site.monogram}</div>;
}

function AccountIconRow() {
  const accounts = site.accounts.filter((account) => account.url);
  if (!accounts.length) return null;

  return <div className="account-icon-row" aria-label={site.copy.accountsTitle}>
    {accounts.map((account) => <a
      className="account-icon-button"
      key={account.platform + account.url}
      data-tooltip={account.label}
      title={account.label}
      {...externalAccountProps(account)}
    >
      <PlatformIcon platform={account.platform} />
    </a>)}
  </div>;
}

function AccountRows({ className = '' }) {
  const accounts = site.accounts.filter((account) => account.url);
  if (!accounts.length) return null;

  return <div className={`account-rows ${className}`.trim()}>
    {accounts.map((account) => <a className="account-row" key={account.platform + account.url} {...externalAccountProps(account)}>
      <span className="account-row-icon"><PlatformIcon platform={account.platform} /></span>
      <span className="account-row-copy">
        <strong>{account.label}</strong>
        {account.handle && <span>{account.handle}</span>}
      </span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>)}
  </div>;
}

function ResumeLink() {
  if (!site.resume?.url) return null;
  return <a className="text-link resume-link" href={site.resume.url}>{site.resume.label || site.copy.resume} <ArrowUpRight size={18} aria-hidden="true" /></a>;
}

function ProjectRow({ project }) {
  return <a className="home-project-row" href={`#/${project.slug}`} style={{ backgroundColor: project.color, color: project.onColor, '--project-color': project.color, '--project-on-color': project.onColor }}>
    <ProjectIcon project={project} size="row" />
    <span className="project-row-copy">
      <strong>{project.title}</strong>
      <small className="project-context">{project.context}</small>
      <span>{project.oneLiner}</span>
      <span className="chip-row">{project.stack.slice(0, 3).map((tech) => <span className="chip" key={tech}>{tech}</span>)}</span>
    </span>
    <ProjectMedia project={project} />
    <ArrowUpRight className="row-arrow" size={22} aria-hidden="true" />
  </a>;
}

function HomeView({ navigate }) {
  useViewFocus();

  return <section className="view view-home" aria-labelledby="view-heading">
    <div className="home-first-screen">
      <div className="container home-layout">
        <div className="home-identity">
          <div className="profile-line"><Portrait /><span>{site.location}{site.availability ? ` · ${site.availability}` : ''}</span></div>
          <h1 id="view-heading" data-view-heading tabIndex="-1">{site.name}</h1>
          <p className="home-sentence">{site.sentence}</p>
          <div className="home-actions">
            <button className="button button-primary" type="button" onClick={() => navigate({ type: 'contact' })}>{site.copy.getInTouch} <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
          <AccountIconRow />
          <ResumeLink />
        </div>
        <div className="home-projects" aria-label={site.copy.homeProjectsLabel}>
          <div className="home-projects-heading"><span>{site.copy.homeTitle}</span><span>{projects.length}</span></div>
          {projects.map((project) => <ProjectRow key={project.slug} project={project} />)}
        </div>
      </div>
    </div>
    <div className="home-lower">
      <div className="container home-lower-grid">
        <section className="home-background" aria-labelledby="background-title">
          <h2 id="background-title">{site.copy.backgroundTitle}</h2>
          {about.education && <p className="education-line">{about.education.school} <span aria-hidden="true">·</span> {about.education.program} <span aria-hidden="true">·</span> {about.education.years}</p>}
          {certificates.length > 0 && <div className="home-certificates">
            {certificates.slice(0, 3).map((certificate) => <div className="home-certificate-row" key={certificate.title}>
              <span><strong>{certificate.title}</strong><small>{certificate.issuer}</small></span>
              <span>{certificate.year}</span>
            </div>)}
          </div>}
          {about.tools?.length > 0 && <p className="tools-line"><strong>{site.copy.tools}</strong> {about.tools.join(', ')}</p>}
          <a className="text-link" href="#/about">{site.copy.moreAboutMe} <ArrowRight size={18} aria-hidden="true" /></a>
        </section>
        {(site.email || site.accounts.some((account) => account.url) || site.resume?.url) && <section className="home-contact-closer" aria-labelledby="contact-closer-title">
          <h2 id="contact-closer-title">{site.copy.contactCloserTitle}</h2>
          {site.email && <CopyEmail />}
          <AccountRows />
          <ResumeLink />
        </section>}
      </div>
      <footer className="site-footer"><div className="container"><span>{site.footerLine}</span><span>{new Date().getFullYear()}</span></div></footer>
    </div>
  </section>;
}

function AboutView({ theme }) {
  const [mapOpen, setMapOpen] = useState(false);
  useViewFocus();

  return <section className="view view-about" aria-labelledby="view-heading">
    <div className="container about-layout">
      <div className="about-copy">
        <h1 id="view-heading" data-view-heading tabIndex="-1">{site.copy.aboutTitle}</h1>
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="tools-line"><strong>{site.copy.tools}</strong> {about.tools.join(', ')}</p>
        <button className="button button-secondary" type="button" onClick={() => setMapOpen((open) => !open)} aria-expanded={mapOpen}>{site.copy.whereStudy}</button>
        {mapOpen && <Suspense fallback={<p className="map-loading" role="status">{site.copy.mapLoading}</p>}><LazyLocationMap theme={theme} /></Suspense>}
      </div>
      <div className="about-details">
        <div className="education-card">
          <span className="card-label">{site.copy.education}</span>
          <strong>{about.education.program}</strong>
          <span>{about.education.school}</span>
          <span>{about.education.years}</span>
          <p>{about.education.note}</p>
        </div>
        <div className="certificate-list">
          <span className="card-label">{site.copy.certificates}</span>
          {certificates.map((certificate) => <div className="certificate-row" key={certificate.title}>
            <span><strong>{certificate.title}</strong><small>{certificate.issuer}</small></span>
            <span>{certificate.url ? <a href={certificate.url} target="_blank" rel="noreferrer">{certificate.year} <ArrowUpRight size={16} /></a> : certificate.year}</span>
          </div>)}
        </div>
      </div>
    </div>
    <footer className="site-footer"><div className="container"><span>{site.footerLine}</span><span>{new Date().getFullYear()}</span></div></footer>
  </section>;
}

function ContactView() {
  useViewFocus();

  return <section className="view view-contact" aria-labelledby="view-heading">
    <div className="container contact-layout">
      <h1 id="view-heading" data-view-heading tabIndex="-1">{site.copy.contactTitle}</h1>
      <p className="contact-intro">{site.email}</p>
      <CopyEmail />
      {site.availability && <p className="contact-availability">{site.availability}</p>}
      <AccountRows className="contact-links contact-account-rows" />
      <ResumeLink />
    </div>
  </section>;
}

export default function App() {
  const [route, navigate] = useHashRoute();
  const [theme, setTheme] = useState(() => {
    try {
      const stored = window.localStorage.getItem('ra-theme');
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {}
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const reducedMotion = useReducedMotion();
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem('ra-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const title = routeTitle(route);
    document.title = `${site.name} — ${title}`;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setAnnouncement(title);
    const focusHeading = window.setTimeout(() => document.querySelector('[data-view-heading]')?.focus({ preventScroll: true }), 0);
    return () => window.clearTimeout(focusHeading);
  }, [route]);

  const project = route.type === 'project' ? PROJECT_BY_SLUG.get(route.slug) : null;

  return <>
    <a className="skip-link" href="#main">{site.copy.skip}</a>
    <div className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</div>
    <Header route={route} theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} navigate={navigate} />
    <main id="main">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="route-view"
          key={routeKey(route)}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {route.type === 'home' && <HomeView navigate={navigate} />}
          {route.type === 'project' && project && <Suspense fallback={<p className="route-loading">{site.copy.loading}</p>}><LazyProjectView project={project} navigate={navigate} /></Suspense>}
          {route.type === 'about' && <AboutView theme={theme} />}
          {route.type === 'contact' && <ContactView />}
        </motion.div>
      </AnimatePresence>
    </main>
  </>;
}
