import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { about, certificates, site } from '../data';
import { useViewFocus } from '../hooks/useViewFocus';

const LazyLocationMap = lazy(() => import('../components/LocationMap'));

export default function AboutView({ theme }) {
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
          {about.education.scholarships?.length > 0 && <div className="scholarship-list">
            {about.education.scholarships.map((scholarship) => <span key={scholarship}>{scholarship}</span>)}
          </div>}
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
