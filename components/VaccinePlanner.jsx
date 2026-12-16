'use client';
import { useMemo, useState } from 'react';
import Icon from './Icon';
import { AGES, FACTORS, plan } from '@/lib/vaccines';
import { WHATSAPP } from '@/lib/contact';

export default function VaccinePlanner() {
  const [age, setAge] = useState(AGES[2].id);
  const [factors, setFactors] = useState(() => new Set());

  const band = AGES.find((a) => a.id === age);
  const list = useMemo(() => plan(band.min, factors), [band, factors]);

  function toggle(id) {
    setFactors((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const about = FACTORS.filter((x) => factors.has(x.id)).map((x) => x.label);
  const wa = WHATSAPP(
    `Adult vaccination enquiry for Dr. Neha Rastogi\nAge group: ${band.label}\n` +
      `About me: ${about.length ? about.join('; ') : 'none of the listed conditions'}\n` +
      `Vaccines to discuss: ${list.map((v) => v.name).join(', ')}`
  );
  const caution = factors.has('preg') || factors.has('lowImm');

  return (
    <div className="planner">
      <div className="planner-inputs">
        <fieldset>
          <legend>Your age</legend>
          <div className="seg">
            {AGES.map((a) => (
              <label key={a.id} className={age === a.id ? 'is-on' : ''}>
                <input type="radio" name="age" value={a.id} checked={age === a.id} onChange={() => setAge(a.id)} />
                {a.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Anything that applies to you</legend>
          <div className="chips">
            {FACTORS.map((x) => (
              <label key={x.id} className={factors.has(x.id) ? 'is-on' : ''}>
                <input type="checkbox" checked={factors.has(x.id)} onChange={() => toggle(x.id)} />
                <Icon name={factors.has(x.id) ? 'checkCircle' : 'plus'} size={16} /> {x.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="planner-result" aria-live="polite">
        <p className="planner-count"><strong>{list.length} vaccines</strong> to discuss at your visit</p>
        <ul>
          {list.map((v) => (
            <li key={v.id}>
              <span className="planner-ic"><Icon name={v.icon} size={18} /></span>
              <span><strong>{v.name}</strong>{v.reason}</span>
            </li>
          ))}
        </ul>
        {caution && (
          <p className="planner-caution"><Icon name="shield" size={18} /> Live vaccines are avoided in pregnancy and with low immunity. Timing is planned around your treatment.</p>
        )}
        <a className="btn btn-teal btn-block" href={wa}><Icon name="chat" size={18} /> Send this list to the clinic</a>
        <p className="planner-note">General guidance from Indian and international adult immunisation recommendations, not a prescription. Dr. Neha confirms each vaccine after reviewing your history and records.</p>
      </div>
    </div>
  );
}
