'use client';
import { useId, useMemo, useState } from 'react';
import { BOOK } from '@/lib/contact';

const W = 720;
const H = 300;
const PAD = { l: 64, r: 16, t: 20, b: 40 };
const T_MIN = 97;
const T_MAX = 104;

// A repeatable fever pattern: higher in the evening, lower in the morning.
function readings(days) {
  const pts = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let d = 0; d < days; d++) {
    const base = 100.4 + Math.min(d, 5) * 0.12;
    pts.push(99.1 + rnd() * 0.5); // morning
    pts.push(base + rnd() * 0.9); // evening
  }
  return pts;
}

const FLAGS = [
  { key: 'immunity', label: 'Low immunity (cancer treatment, transplant, steroids, HIV)' },
  { key: 'antibiotics', label: 'Already taken a course of antibiotics' },
  { key: 'admitted', label: 'Admitted to hospital at present' },
  { key: 'warning', label: 'Breathless, confused or very drowsy' },
];

function verdict(days, f) {
  if (f.warning)
    return {
      title: 'Go to an emergency department now.',
      body: 'Breathlessness, confusion or drowsiness with a fever can be signs of sepsis. This needs care today, not an appointment.',
      action: false,
    };
  if (days >= 21)
    return {
      title: 'This is a prolonged fever.',
      body: 'A fever of three weeks or more without a clear diagnosis is the classic reason to see an infectious diseases specialist. Bring every report and prescription you have.',
      action: true,
    };
  if (f.admitted)
    return {
      title: 'Ask the treating team for an infectious diseases consult.',
      body: 'Dr. Neha sees admitted and ICU patients at the request of the treating doctor. Families can ask for an opinion too.',
      action: true,
    };
  if (f.immunity)
    return {
      title: 'With low immunity, see a specialist early.',
      body: 'Infections can move faster and look different when immunity is low. A specialist opinion now can save days later.',
      action: true,
    };
  if (days >= 7 || f.antibiotics)
    return {
      title: 'Worth a specialist opinion.',
      body: f.antibiotics
        ? 'A fever that continues after antibiotics may need a different drug, or may not be a bacterial infection at all. Testing tells the difference.'
        : 'Most fevers settle within a week. One that does not deserves a clear diagnosis before more medicines are added.',
      action: true,
    };
  return {
    title: 'Most short fevers settle on their own.',
    body: 'See your family doctor, drink plenty of fluids and watch for warning signs. If the fever lasts beyond a week, or you have low immunity, see a specialist.',
    action: false,
  };
}

export default function FeverChart() {
  const [days, setDays] = useState(23);
  const [flags, setFlags] = useState({ immunity: false, antibiotics: true, admitted: false, warning: false });
  const sliderId = useId();

  const pts = useMemo(() => readings(days), [days]);
  const x = (i) => PAD.l + (i / Math.max(1, pts.length - 1)) * (W - PAD.l - PAD.r);
  const y = (t) => PAD.t + ((T_MAX - t) / (T_MAX - T_MIN)) * (H - PAD.t - PAD.b);
  // Catmull-Rom through the readings, drawn as cubic curves: a calm line.
  const P = pts.map((t, i) => [x(i), y(t)]);
  const path = P.map(([px, py], i) => {
    if (i === 0) return `M${px.toFixed(1)},${py.toFixed(1)}`;
    const [x0, y0] = P[i - 2] || P[i - 1];
    const [x1, y1] = P[i - 1];
    const [x3, y3] = P[i + 1] || [px, py];
    const c1 = [x1 + (px - x0) / 6, y1 + (py - y0) / 6];
    const c2 = [px - (x3 - x1) / 6, py - (y3 - y1) / 6];
    return `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');
  const xDay = (d) => PAD.l + (d / days) * (W - PAD.l - PAD.r);
  const v = verdict(days, flags);

  return (
    <div className="fever" data-reveal-group>
      <div className="fever-controls" data-reveal>
        <label htmlFor={sliderId} className="fever-days">
          <span className="fever-days-num">{days}</span>
          <span>{days === 1 ? 'day of fever' : 'days of fever'}</span>
        </label>
        <input
          id={sliderId}
          type="range"
          min="1"
          max="42"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="fever-range"
          aria-valuetext={`${days} days`}
        />
        <fieldset className="fever-flags">
          <legend className="sr-only">Anything else that applies</legend>
          {FLAGS.map((f) => (
            <label key={f.key} className={`flag${flags[f.key] ? ' is-on' : ''}`}>
              <input
                type="checkbox"
                checked={flags[f.key]}
                onChange={(e) => setFlags({ ...flags, [f.key]: e.target.checked })}
              />
              <span>{f.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="fever-figure" data-reveal>
        <figure className="chart" aria-label={`Temperature chart over ${days} days`}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true">
            <rect x={PAD.l} y={y(99)} width={W - PAD.l - PAD.r} height={y(97) - y(99)} className="chart-normal" />
            {days >= 21 && (
              <rect x={xDay(21)} y={PAD.t} width={W - PAD.r - xDay(21)} height={H - PAD.t - PAD.b} className="chart-prolonged" />
            )}
            <path key={days} d={path} pathLength="1" className="chart-line" />
            <text x={PAD.l - 10} y={y(98.6) + 5} className="chart-label" textAnchor="end">98.6°</text>
            <text x={PAD.l - 10} y={y(103) + 5} className="chart-label" textAnchor="end">103°</text>
            <text x={PAD.l} y={H - 10} className="chart-label">Day 1</text>
            <text x={W - PAD.r} y={H - 10} className="chart-label" textAnchor="end">Day {days}</text>
            {days >= 21 && (
              <text x={xDay(21) + 10} y={PAD.t + 22} className="chart-label chart-label-strong">3 weeks</text>
            )}
          </svg>
        </figure>
        <div className="verdict" aria-live="polite">
          <p className="verdict-title">{v.title}</p>
          <p>{v.body}</p>
          {v.action && (
            <a className="btn btn-primary btn-sm" href={BOOK}>Book a consultation</a>
          )}
          <p className="verdict-note">General guidance only, not a diagnosis.</p>
        </div>
      </div>
    </div>
  );
}
