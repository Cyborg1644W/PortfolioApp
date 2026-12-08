import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { about, certificates, projects, site } from './data';
import { AccountIconRow, AccountRows, CopyEmail, ResumeLink } from './components/portfolio-links';

const loadMotionFeatures = () => import('framer-motion').then(({ domAnimation }) => domAnimation);

const LazyProjectView = lazy(() => import('./views/ProjectView'));
const LazyAboutView = lazy(() => import('./views/AboutView'));
const LazyContactView = lazy(() => import('./views/ContactView'));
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
  return <button
    className={`theme-toggle${mobile ? ' theme-toggle-mobile' : ''}`}
    type="button"
    onClick={onToggle}
    aria-label={site.copy.theme}
    aria-pressed={theme === 'dark'}
    title={site.copy.theme}
  >
    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
  </button>;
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

function LiquidGlassFilters() {
  const chipMapRef = useRef(null);
  const pillMapRef = useRef(null);

  useEffect(() => {
    const brands = navigator.userAgentData?.brands || [];
    const isChromium = brands.some(({ brand }) => /Chromium|Google Chrome/i.test(brand));
    document.documentElement.classList.toggle('refract', isChromium);
    if (!isChromium) return undefined;

    const makeMap = (width, height) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      const context = canvas.getContext('2d');
      const pixels = context.createImageData(canvas.width, canvas.height);

      for (let y = 0; y < canvas.height; y += 1) {
        for (let x = 0; x < canvas.width; x += 1) {
          const nx = (x / Math.max(1, canvas.width - 1)) * 2 - 1;
          const ny = (y / Math.max(1, canvas.height - 1)) * 2 - 1;
          const edge = Math.min(1, Math.max(0, (Math.max(Math.abs(nx), Math.abs(ny)) - .35) / .65));
          const index = (y * canvas.width + x) * 4;
          pixels.data[index] = Math.round(128 - nx * edge * 46);
          pixels.data[index + 1] = Math.round(128 - ny * edge * 46);
          pixels.data[index + 2] = 128;
          pixels.data[index + 3] = 255;
        }
      }
      context.putImageData(pixels, 0, 0);
      return canvas.toDataURL('image/png');
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      if (chipMapRef.current) chipMapRef.current.setAttribute('href', makeMap(48, 48));
      if (pillMapRef.current) pillMapRef.current.setAttribute('href', makeMap(168, 48));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('resize', schedule, { passive: true });
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    document.querySelectorAll('.row-arrow').forEach((chip) => observer?.observe(chip));

    return () => {
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove('refract');
    };
  }, []);

  return <svg className="liquid-glass-filters" aria-hidden="true" focusable="false" width="0" height="0">
    <defs>
      <filter id="lg-chip" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feImage ref={chipMapRef} x="0" y="0" width="48" height="48" preserveAspectRatio="none" result="chip-map" />
        <feDisplacementMap in="SourceGraphic" in2="chip-map" scale="22" xChannelSelector="R" yChannelSelector="G" result="chip-displaced" />
        <feGaussianBlur in="chip-displaced" stdDeviation="1.5" result="chip-blur" />
        <feColorMatrix in="chip-blur" type="saturate" values="1.6" />
      </filter>
      <filter id="lg-pill" x="-12%" y="-20%" width="124%" height="140%" colorInterpolationFilters="sRGB">
        <feImage ref={pillMapRef} x="0" y="0" width="168" height="48" preserveAspectRatio="none" result="pill-map" />
        <feDisplacementMap in="SourceGraphic" in2="pill-map" scale="22" xChannelSelector="R" yChannelSelector="G" result="pill-displaced" />
        <feGaussianBlur in="pill-displaced" stdDeviation="1.5" result="pill-blur" />
        <feColorMatrix in="pill-blur" type="saturate" values="1.6" />
      </filter>
    </defs>
  </svg>;
}

function ProjectRow({ project, index }) {
  return <a className="home-project-row" href={`#/${project.slug}`} style={{ backgroundColor: project.color, color: project.onColor, '--project-color': project.color, '--project-on-color': project.onColor, '--entry-delay': `${index * 80}ms` }}>
    <ProjectIcon project={project} size="row" />
    <span className="project-row-copy">
      <strong>{project.title}</strong>
      <small className="project-context">{project.context}</small>
      <span>{project.oneLiner}</span>
      <span className="chip-row">{project.stack.slice(0, 3).map((tech) => <span className="chip" key={tech}>{tech}</span>)}</span>
    </span>
    <ProjectMedia project={project} />
    <span className="row-arrow" aria-hidden="true"><span className="row-arrow-label">{site.copy.viewProject}</span><ArrowUpRight size={22} /></span>
  </a>;
}

function HomeView({ navigate }) {
  return <section className="view view-home" aria-labelledby="view-heading">
    <div className="home-first-screen">
      <div className="container home-layout">
        <div className="home-identity">
          <div className="home-identity-content">
            <div className="profile-line"><Portrait /><span>{site.location}{site.availability ? ` · ${site.availability}` : ''}</span></div>
            <h1 id="view-heading" data-view-heading tabIndex="-1">{site.name}</h1>
            <p className="home-sentence">{site.sentence}</p>
            <div className="home-actions">
              <button className="button button-primary" type="button" onClick={() => navigate({ type: 'contact' })}>{site.copy.getInTouch} <ArrowRight size={18} aria-hidden="true" /></button>
            </div>
            <AccountIconRow />
            <ResumeLink />
          </div>
        </div>
        <div className="home-projects" aria-label={site.copy.homeProjectsLabel}>
          <div className="home-projects-heading"><span>{site.copy.homeTitle}</span><span>{projects.length}</span></div>
          {projects.map((project, index) => <ProjectRow key={project.slug} project={project} index={index} />)}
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
    <LiquidGlassFilters />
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
  const initialRoute = useRef(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem('ra-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const title = routeTitle(route);
    document.title = `${site.name} — ${title}`;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setAnnouncement(title);
    const shouldFocusHeading = !initialRoute.current;
    initialRoute.current = false;
    let focusTimeout;
    if (shouldFocusHeading) {
      const headingSelector = `.view-${route.type} [data-view-heading]`;
      const focusHeading = () => {
        const heading = document.querySelector(headingSelector);
        if (heading) {
          heading.focus({ preventScroll: true });
          return;
        }
        focusTimeout = window.setTimeout(focusHeading, 25);
      };
      focusTimeout = window.setTimeout(focusHeading, 0);
    }
    return () => window.clearTimeout(focusTimeout);
  }, [route.type, route.slug]);

  const project = route.type === 'project' ? PROJECT_BY_SLUG.get(route.slug) : null;

  return <>
    <a className="skip-link" href="#main">{site.copy.skip}</a>
    <div className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</div>
    <Header route={route} theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} navigate={navigate} />
    <main id="main">
      <LazyMotion features={loadMotionFeatures} strict>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
          className="route-view"
          key={routeKey(route)}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {route.type === 'home' && <HomeView navigate={navigate} />}
            {route.type === 'project' && project && <Suspense fallback={<p className="route-loading">{site.copy.loading}</p>}><LazyProjectView project={project} navigate={navigate} /></Suspense>}
            {route.type === 'about' && <Suspense fallback={<p className="route-loading">{site.copy.loading}</p>}><LazyAboutView theme={theme} /></Suspense>}
            {route.type === 'contact' && <Suspense fallback={<p className="route-loading">{site.copy.loading}</p>}><LazyContactView /></Suspense>}
          </m.div>
        </AnimatePresence>
      </LazyMotion>
    </main>
  </>;
}
