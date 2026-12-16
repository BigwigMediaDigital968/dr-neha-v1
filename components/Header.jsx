'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { BOOK } from '@/lib/contact';

/* Absolute links so the same header works on every page. */
const LINKS = [
  ['About', '/#about'],
  ['Know your doctor', '/#profile'],
  ['Conditions', '/#conditions'],
  ['Vaccination', '/adult-vaccination/'],
  ['For doctors', '/#doctors'],
  ['FAQ', '/#faq'],
  ['Contact', '#contact'],
];

export default function Header({ book = BOOK }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="Dr. Neha Rastogi, home">
          <span className="logo-mark"><Icon name="stethoscope" size={22} /></span>
          <span className="logo-text">
            Dr. Neha Rastogi
            <small>Infectious Diseases Specialist</small>
          </span>
        </a>
        <nav className={`nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={book} className="btn btn-primary nav-mobile-cta">Book appointment</a>
        </nav>
        <a href={book} className="btn btn-primary btn-sm header-cta">
          <Icon name="cal" size={18} /> Book appointment
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
