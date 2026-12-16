'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';

/*
  "Know your doctor". Items marked tbc are placeholders: fill them from Dr. Neha's CV (MOM open item 7).
  NMC guidelines (Oct 2026): keep this factual. No rankings, superlatives, patient numbers or success rates.
*/
const TABS = [
  {
    id: 'education', label: 'Education', icon: 'grad',
    items: [
      { title: 'DM, Infectious Diseases', place: 'All India Institute of Medical Sciences (AIIMS), New Delhi', year: 'XXXX', note: 'Trained soon after AIIMS began its DM programme in Infectious Diseases.' },
      { title: 'MD', place: 'All India Institute of Medical Sciences (AIIMS), New Delhi', year: 'XXXX', note: 'Subject of MD to confirm from CV.', tbc: true },
      { title: 'MBBS', place: 'Medical college to confirm from CV', year: 'XXXX', tbc: true },
    ],
  },
  {
    id: 'experience', label: 'Experience', icon: 'stethoscope',
    items: [
      { title: 'Senior Consultant, Infectious Diseases', place: 'Fortis Memorial Research Institute, Gurugram', year: 'Present' },
      { title: 'Convener, infection control & antibiotic stewardship', place: 'Hospital committee to confirm from CV', year: 'XXXX', tbc: true },
      { title: 'Previous appointment', place: 'Role and hospital to confirm from CV', year: 'XXXX – XXXX', tbc: true },
    ],
  },
  {
    id: 'awards', label: 'Awards & honours', icon: 'award',
    items: [
      { title: 'Award or honour', place: 'Awarding body to confirm from CV', year: 'XXXX', tbc: true },
      { title: 'Award or honour', place: 'Awarding body to confirm from CV', year: 'XXXX', tbc: true },
    ],
  },
  {
    id: 'publications', label: 'Publications', icon: 'book',
    items: [
      { title: 'Publication title from CV', place: 'Authors · Journal name, volume(issue): pages', year: 'XXXX', tbc: true, link: true },
      { title: 'Publication title from CV', place: 'Authors · Journal name, volume(issue): pages', year: 'XXXX', tbc: true, link: true },
      { title: 'Publication title from CV', place: 'Authors · Journal name, volume(issue): pages', year: 'XXXX', tbc: true, link: true },
    ],
  },
  {
    id: 'memberships', label: 'Memberships', icon: 'users',
    items: [
      { title: 'International infectious diseases society', place: 'Society name to confirm from CV', year: 'Member', tbc: true },
      { title: 'National infectious diseases society', place: 'Society name to confirm from CV', year: 'Member', tbc: true },
    ],
  },
];

export default function DoctorProfile() {
  const [active, setActive] = useState(TABS[0].id);
  const refs = useRef([]);
  const tab = TABS.find((t) => t.id === active);

  function onKey(e, i) {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TABS.length) % TABS.length;
    setActive(TABS[n].id);
    refs.current[n]?.focus();
  }

  return (
    <div className="profile">
      <div className="profile-tabs" role="tablist" aria-label="Doctor profile" aria-orientation="vertical">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => (refs.current[i] = el)}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            className={active === t.id ? 'is-on' : ''}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="profile-tab-ic"><Icon name={t.icon} size={20} /></span>
            {t.label}
            <span className="profile-tab-count">{t.items.length}</span>
          </button>
        ))}
      </div>

      <div className="profile-panel" role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} key={tab.id}>
        <h3>{tab.label}</h3>
        <ol className="timeline">
          {tab.items.map((it, i) => (
            <li key={i}>
              <span className="timeline-year">{it.year}</span>
              <div>
                <strong>{it.title}{it.tbc && <span className="tbc">To confirm</span>}</strong>
                <span>{it.place}</span>
                {it.note && <small>{it.note}</small>}
                {it.link && <a href="#" className="card-link">View on PubMed <Icon name="arrow" size={14} /></a>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
