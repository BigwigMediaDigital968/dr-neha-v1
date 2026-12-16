'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { BOOK } from '@/lib/contact';

const LINKS = [
  ['About', '#about'],
  ['Conditions', '#conditions'],
  ['Fever check', '#fever'],
  ['For doctors', '#doctors'],
  ['Reviews', '#reviews'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
];

export default function Header() {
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
        <a href="#top" className="logo" aria-label="Dr. Neha Rastogi, home">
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
          <a href={BOOK} className="btn btn-primary nav-mobile-cta">Book appointment</a>
        </nav>
        <a href={BOOK} className="btn btn-primary btn-sm header-cta">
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
