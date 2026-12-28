import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import emailjs from 'emailjs-com';
import Typed from 'typed.js';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaImages,
  FaTimes, FaChevronLeft, FaChevronRight, FaExternalLinkAlt
} from 'react-icons/fa';
import content from './content';
import './Main.css';

const EMAIL = 'gabrielamoralescg@gmail.com';

const SCREENSHOTS = [
  ['dini-3', 'Customer profile'],
  ['dini-12', 'Work order checkout'],
  ['dini-2', 'Production report'],
  ['dini-6', 'Inventory'],
  ['dini-11', 'Calendar, week view'],
  ['dini-7', 'Calendar, day view'],
  ['dini-10', 'Calendar, month view'],
  ['dini-8', 'Appointments and waitlist'],
  ['dini-9', 'Payment report'],
  ['dini-4', 'Saved cards'],
  ['dini-5', 'Customer messages'],
  ['dini-13', 'Customer invoice'],
].map(([file, label]) => ({ src: `/dini-screens/${file}.png`, label }));

function ProjectText({ project }) {
  return (
    <>
      <div className="project-meta">
        <h3 className="project-name">{project.name}</h3>
        <span className="project-type">{project.type}</span>
      </div>
      <p className="project-description">{project.desc}</p>
      <div className="project-highlights">
        {project.points.map(([title, text]) => (
          <p className="highlight-item" key={title}><strong>{title}.</strong> {text}</p>
        ))}
      </div>
    </>
  );
}

function Gallery({ t, onClose }) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef(null);
  const move = (step) => setIndex((i) => (i + step + SCREENSHOTS.length) % SCREENSHOTS.length);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') move(-1);
      else if (e.key === 'ArrowRight') move(1);
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus?.();
    };
  }, [onClose]);

  const shot = SCREENSHOTS[index];
  return (
    <div className="gallery-modal-overlay" onClick={onClose}>
      <div className="gallery-modal" role="dialog" aria-modal="true" aria-label={t.projects.dini.gallery} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" ref={closeRef} onClick={onClose} aria-label={t.close}><FaTimes /></button>
        <div className="modal-gallery">
          <button className="gallery-nav" onClick={() => move(-1)} aria-label={t.prev}><FaChevronLeft /></button>
          <div className="modal-screenshot-container">
            <img src={shot.src} alt={shot.label} className="modal-screenshot-image" />
          </div>
          <button className="gallery-nav" onClick={() => move(1)} aria-label={t.next}><FaChevronRight /></button>
        </div>
        <p className="gallery-caption">
          {shot.label} · {t.demoData} <span>{index + 1} / {SCREENSHOTS.length}</span>
        </p>
      </div>
    </div>
  );
}

function ContactForm({ t }) {
  const [status, setStatus] = useState('idle');

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus('sending');
    try {
      await emailjs.sendForm('service_wq0fz1y', 'template_cn8n1gi', form, 'z01pUKhhurokO_4ff');
      form.reset();
      setStatus('ok');
    } catch (err) {
      console.error('Email failed:', err);
      setStatus('fail');
    }
  };

  return (
    <form className="contact-form" onSubmit={send}>
      {/* The EmailJS template still expects this field. */}
      <input type="hidden" name="appointmentType" value="Website message" />
      <label className="form-group">{t.name}<input type="text" name="name" autoComplete="name" required /></label>
      <label className="form-group">{t.email}<input type="email" name="email" autoComplete="email" required /></label>
      <label className="form-group">{t.message}<textarea name="description" rows="5" required /></label>
      <button type="submit" className="btn-submit" disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.send}
      </button>
      <div role="status">
        {status === 'ok' && <p className="success-message">{t.ok}</p>}
        {status === 'fail' && <p className="error-message">{t.fail} <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
      </div>
    </form>
  );
}

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

// Decorative: the same work is described in the text, so screen readers skip it.
function TypedLine({ phrases }) {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion()) {
      ref.current.textContent = phrases[0];
      return undefined;
    }
    const typed = new Typed(ref.current, { strings: phrases, typeSpeed: 55, backSpeed: 30, backDelay: 1800, startDelay: 900, loop: true });
    return () => typed.destroy();
  }, [phrases]);
  return <p className="hero-typed-line" aria-hidden="true"><span ref={ref} /></p>;
}

function Main() {
  const [language, setLanguage] = useState('en');
  const [scrolled, setScrolled] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const closeGallery = useRef(() => setGalleryOpen(false)).current;
  const t = content[language];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('.fade-in-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((s) => s.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        observer.unobserve(e.target);
      }
    }), { rootMargin: '0px 0px -12% 0px' });
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  return (
    <div className="portfolio">
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo">Gabriela Morales</a>
        <div className="nav-links">
          {['work', 'about', 'background', 'contact'].map((id) => <a href={`#${id}`} key={id}>{t.nav[id]}</a>)}
        </div>
        <div className="nav-controls">
          <button onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')} className="lang-toggle" aria-label={t.switchTo}>
            {language === 'en' ? 'FR' : 'EN'}
          </button>
        </div>
      </nav>

      <main>
        <header className="hero" id="home">
          <div className="hero-content">
            <h1 className="hero-wordmark">
              <span className="wm-first">Gabriela</span>{' '}
              <span className="wm-last">Morales</span>
            </h1>
            <p className="hero-line">{t.hero.line}</p>
            <TypedLine phrases={t.hero.typed} key={language} />
            <p className="hero-sub">{t.hero.sub}</p>
            <div className="hero-cta">
              <a className="btn-primary" href="#work">{t.hero.cta}</a>
              <Link className="btn-secondary" to="/cv">{t.hero.cv}</Link>
            </div>
          </div>
        </header>

        <section className="section" id="work">
          <div className="container">
            <h2 className="section-title">{t.workTitle}</h2>
            <div className="projects-stack">
              <article className="project-block fade-in-section">
                <ProjectText project={t.projects.ai} />
              </article>
              <article className="project-block fade-in-section">
                <ProjectText project={t.projects.dini} />
                <figure className="project-figure">
                  <img src="/dini-screens/dini-3.png" alt="DiNiTracker customer profile with order and appointment history" width="1194" height="904" />
                  <figcaption>{t.demoData}</figcaption>
                </figure>
                <div className="project-actions">
                  <button className="demo-button" onClick={() => setGalleryOpen(true)}><FaImages /> {t.projects.dini.gallery}</button>
                  <a className="demo-button secondary" href="https://diniwigs.com" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> {t.projects.dini.site}</a>
                </div>
              </article>
              <article className="project-block fade-in-section">
                <ProjectText project={t.projects.hvac} />
                <div className="project-actions">
                  <a className="demo-button secondary" href="https://knehvac.com" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> {t.projects.hvac.site}</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="testimonials-strip" aria-label={t.quotesTitle}>
          <blockquote className="testimonial" lang="en">
            <p>"The first engineer we've worked with who understood both operations and product."</p>
            <cite>Dini Weinberg, DiNi Wigs</cite>
          </blockquote>
          <blockquote className="testimonial" lang="en">
            <p>"Gabriela replaced three disconnected systems and cut processing time by 70% within weeks."</p>
            <cite>Kyle Seeling, OscarSoles</cite>
          </blockquote>
        </section>

        <section className="section" id="about">
          <div className="container about-grid fade-in-section">
            <div className="about-text">
              <h2 className="section-title">{t.aboutTitle}</h2>
              {t.about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div>
              <h3 className="tools-title">{t.toolsTitle}</h3>
              <dl className="tools">
                {t.tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="background">
          <div className="container fade-in-section">
            <h2 className="section-title">{t.backgroundTitle}</h2>
            <div className="timeline">
              {t.background.map(([date, role, org, text]) => (
                <div className="timeline-item" key={role}>
                  <div className="timeline-date">{date}</div>
                  <div className="timeline-content"><h3>{role}</h3><h4>{org}</h4><p>{text}</p></div>
                </div>
              ))}
            </div>
            <p className="certs-line">{t.certs}</p>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container contact-grid fade-in-section">
            <div>
              <h2 className="section-title">{t.contact.title}</h2>
              <p className="contact-intro">{t.contact.intro}</p>
              <p className="contact-item"><FaEnvelope className="contact-icon" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p className="contact-item"><FaMapMarkerAlt className="contact-icon" />Savannah, GA</p>
            </div>
            <ContactForm t={t.contact} />
          </div>
        </section>
      </main>

      {galleryOpen && <Gallery t={t} onClose={closeGallery} />}

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2026 Gabriela Morales</p>
          <div className="footer-social">
            <a href="https://github.com/gabmora" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/gabriela-morales-19bb21202/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Main;
