'use client';
import { useState } from 'react';
import { WHATSAPP } from '@/lib/contact';

const CONCERNS = [
  'Prolonged fever',
  'Sepsis / ICU infection',
  'Infection with low immunity',
  'Tuberculosis (TB)',
  'HIV care',
  'Antibiotic resistance / second opinion',
  'Adult vaccination',
  'Other infection',
];

/* No backend yet: the form opens WhatsApp with the details filled in. */
export default function AppointmentForm({ variant = 'light', concern = CONCERNS[0], messageHint }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg =
      `Appointment request for Dr. Neha Rastogi\n` +
      `Name: ${f.get('name')}\nPhone: ${f.get('phone')}\n` +
      `Concern: ${f.get('concern')}\nPreferred date: ${f.get('date') || 'Any'}\n` +
      `Message: ${f.get('message') || '-'}`;
    window.open(WHATSAPP(msg), '_blank', 'noopener');
    setSent(true);
  }

  return (
    <form className={`appt-form appt-${variant}`} onSubmit={onSubmit}>
      <div className="field-row">
        <label>
          <span>Full name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" required type="tel" autoComplete="tel" placeholder="+91" inputMode="tel" />
        </label>
      </div>
      <div className="field-row">
        <label>
          <span>Concern</span>
          <select name="concern" defaultValue={concern}>
            {CONCERNS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          <span>Preferred date</span>
          <input name="date" type="date" />
        </label>
      </div>
      <label>
        <span>Message (optional)</span>
        <textarea name="message" rows="3" placeholder={messageHint || 'How long has the fever or infection lasted? Please do not share reports here; bring them to the visit.'} />
      </label>
      {/* DPDP Act 2023: specific, informed consent for one stated purpose, with a link to the full notice. */}
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          I agree that the clinic may use my name, phone number and the details above only to arrange this appointment
          and contact me about it. I can withdraw this at any time. <a href="/privacy/">Privacy notice</a>
        </span>
      </label>
      <button className="btn btn-primary btn-block" type="submit">Request appointment</button>
      <p className="form-note" aria-live="polite">
        {sent ? 'WhatsApp has opened with your details. Send the message to confirm.' : 'Your request opens on WhatsApp. Our team confirms the time with you.'}
      </p>
    </form>
  );
}
