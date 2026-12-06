import { site } from '../data';
import { AccountRows, CopyEmail, ResumeLink } from '../components/portfolio-links';

export default function ContactView() {
  return <section className="view view-contact" aria-labelledby="view-heading">
    <div className="container contact-layout">
      <h1 id="view-heading" data-view-heading tabIndex="-1">{site.copy.contactTitle}</h1>
      <CopyEmail />
      {site.availability && <p className="contact-availability">{site.availability}</p>}
      <AccountRows className="contact-links contact-account-rows" />
      <ResumeLink />
    </div>
  </section>;
}
