import Header from '@/components/Header';
import Icon from '@/components/Icon';
import Motion from '@/components/Motion';
import FeverChart from '@/components/FeverChart';
import AppointmentForm from '@/components/AppointmentForm';
import { ADDRESS, BOOK, EMAIL, HOURS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '@/lib/contact';

/* ---------- Content (values with X are placeholders to confirm) ---------- */

const HIGHLIGHTS = [
  { icon: 'grad', title: 'AIIMS trained', text: 'MD and DM in Infectious Diseases from AIIMS, New Delhi.' },
  { icon: 'bed', title: 'Clinic, ward & ICU', text: 'One specialist from the first visit to full recovery.' },
  { icon: 'search', title: 'Second opinions', text: 'A fresh look at difficult diagnoses and antibiotic plans.' },
];

const CONDITIONS = [
  { icon: 'thermo', title: 'Prolonged Fever (PUO)', text: 'Fever lasting weeks with no clear cause, investigated step by step.' },
  { icon: 'pulse', title: 'Sepsis & ICU Infections', text: 'Fast, coordinated care for life-threatening infections with the ICU team.' },
  { icon: 'shield', title: 'Low-Immunity Infections', text: 'Infections in cancer, transplant, diabetes and patients on steroids.' },
  { icon: 'lungs', title: 'Tuberculosis (TB)', text: 'Diagnosis and complete treatment, including drug-resistant and extra-pulmonary TB.' },
  { icon: 'ribbon', title: 'HIV Care', text: 'Confidential, respectful and long-term care for people living with HIV.' },
  { icon: 'pill', title: 'Antibiotic Resistance', text: 'Treatment plans for infections that no longer respond to usual antibiotics.' },
  { icon: 'bed', title: 'Hospital-Acquired Infections', text: 'Infections after surgery, from catheters and lines, or on ventilators.' },
  { icon: 'globe', title: 'Tropical & Seasonal Fevers', text: 'Dengue, typhoid, malaria, scrub typhus and seasonal outbreaks.' },
];

const SIGNS = [
  'Fever lasting more than 2–3 weeks without a diagnosis',
  'Infection not improving even after antibiotics',
  'Infections that keep coming back',
  'Any infection with diabetes, cancer, transplant or steroids',
  'A family member with sepsis or infection in the ICU',
  'TB, HIV or a drug-resistant infection',
];

const ABOUT_POINTS = [
  'MD, All India Institute of Medical Sciences (AIIMS), New Delhi',
  'DM, Infectious Diseases, AIIMS New Delhi',
  'Senior Consultant, Infectious Diseases, Gurugram',
  'Convener, infection control & antibiotic stewardship',
  'Member of international infectious diseases societies',
];

const STEPS = [
  { icon: 'cal', title: 'Book a visit', text: 'Request an appointment online, on WhatsApp or by phone.' },
  { icon: 'stethoscope', title: 'Detailed consultation', text: 'Full history, travel, past antibiotics and a review of every report.' },
  { icon: 'flask', title: 'Targeted tests', text: 'Only the tests that matter: cultures, imaging and specific markers.' },
  { icon: 'repeat', title: 'Treatment & follow-up', text: 'The right drug, dose and duration, followed until recovery.' },
];

const NUMBERS = [
  ['XX+', 'Years of experience'],
  ['XX,000+', 'Patients treated'],
  ['XX+', 'Research publications'],
  ['4.X ★', 'Google rating'],
];

const REVIEWS = [
  { name: 'Patient name', tag: 'Prolonged fever', text: 'Sample review. Replace with a verified Google review shared with the patient’s permission.' },
  { name: 'Family member', tag: 'Sepsis, ICU care', text: 'Sample review. Replace with a verified Google review shared with the patient’s permission.' },
  { name: 'Patient name', tag: 'Tuberculosis', text: 'Sample review. Replace with a verified Google review shared with the patient’s permission.' },
];

const ARTICLES = [
  { img: '/images/xray-review.jpg', tag: 'Winter health', title: 'Winter pneumonia: when a cough needs a doctor', date: 'Video · 3 min' },
  { img: '/images/lab.jpg', tag: 'Antibiotics', title: 'Do you really need that antibiotic?', date: 'Article · 4 min read' },
  { img: '/images/icu.jpg', tag: 'Outbreak update', title: 'Nipah virus: what you should know', date: 'Video · 2 min' },
];

const FAQ = [
  ['What does an infectious diseases specialist do?', 'An ID specialist finds the exact cause of an infection, chooses the right treatment and follows it through to the end, working alongside your other doctors.'],
  ['My fever has lasted weeks and tests are normal. What next?', 'A structured, step-by-step work-up planned in the right order. Some causes take time to find; repeating the same tests or antibiotics rarely helps.'],
  ['Why did my antibiotics not work?', 'The drug may not match the organism, the organism may be resistant, or the illness may not be bacterial at all. Testing guides the right choice.'],
  ['Do I need a referral to book?', 'No. You can book directly. If another doctor is treating you, bring their notes and Dr. Neha will keep them informed.'],
  ['Can Dr. Neha see a patient already admitted in hospital or the ICU?', 'Yes, as a consultant to the treating team. Ask the treating doctor or contact the clinic.'],
  ['Is a consultation for TB or HIV confidential?', 'Always. Every consultation is private, respectful and free of judgement.'],
];

const CREDITS = [
  ['Doctor portrait (stand-in)', 'Pexels', 'https://www.pexels.com/photo/confident-female-doctor-in-clinic-setting-32160039/'],
  ['Consultation', 'Unsplash', 'https://unsplash.com/photos/MJmsLpeHPfg'],
  ['Microscope', 'ThisisEngineering, Unsplash', 'https://unsplash.com/photos/bcqDxjddPGk'],
  ['ICU monitor', 'engin akyurt, Unsplash', 'https://unsplash.com/photos/ZjVb97Pq0Ls'],
  ['X-ray review', 'National Cancer Institute, Unsplash', 'https://unsplash.com/photos/NzjSwGLhY5U'],
  ['AIIMS ward block', 'Vishnoi M, CC BY-SA 4.0, Wikimedia Commons', 'https://commons.wikimedia.org/w/index.php?curid=80055206'],
];

const WA_BOOK = WHATSAPP('Hello Dr. Neha, I would like to book a consultation.');

/* ---------- Page ---------- */

export default function Home() {
  return (
    <>
      <Motion />
      <a className="skip" href="#main">Skip to content</a>

      <div className="topbar">
        <div className="container topbar-inner">
          <p><Icon name="pin" size={15} /> Infectious Diseases Specialist, Gurugram</p>
          <p className="topbar-right">
            <a href={PHONE_TEL}><Icon name="phone" size={15} /> {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}><Icon name="mail" size={15} /> {EMAIL}</a>
          </p>
        </div>
      </div>

      <Header />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-copy" data-reveal-group>
              <p className="pill" data-reveal><Icon name="checkCircle" size={16} /> AIIMS-trained Infectious Diseases Specialist</p>
              <h1 data-reveal>Expert care for <span>complex infections</span></h1>
              <p className="hero-sub" data-reveal>
                <strong>Dr. Neha Rastogi</strong>, MD &amp; DM (Infectious Diseases), AIIMS New Delhi. Treating prolonged
                fever, sepsis, TB, HIV and infections that won&rsquo;t go away.
              </p>
              <div className="affil" data-reveal>
                {/* Once Fortis approves logo use, replace the icon with:
                    <img src="/images/fortis-logo.png" alt="Fortis Healthcare" className="affil-logo" /> */}
                <span className="affil-mark"><Icon name="hospital" size={26} /></span>
                <span className="affil-text">
                  <small>Currently practising at</small>
                  <strong>Fortis Memorial Research Institute</strong>
                  <span>Senior Consultant, Infectious Diseases · Gurugram</span>
                </span>
              </div>
              <div className="hero-actions" data-reveal>
                <a href={BOOK} className="btn btn-primary"><Icon name="cal" size={18} /> Book appointment</a>
                <a href={WA_BOOK} className="btn btn-outline"><Icon name="chat" size={18} /> WhatsApp</a>
              </div>
            </div>

            <div className="hero-visual" data-reveal>
              <span className="hero-ring" aria-hidden="true" />
              <img className="hero-cutout" src="/images/portrait-cutout.webp" width="900" height="1354" alt="Dr. Neha Rastogi" fetchPriority="high" />
              <div className="float-card float-a">
                <span className="float-icon"><Icon name="grad" size={20} /></span>
                <span><strong>MD, DM</strong>AIIMS New Delhi</span>
              </div>
              <div className="float-card float-b">
                <span className="float-icon teal"><Icon name="star" size={20} /></span>
                <span><strong>4.X Google rating</strong>XXX+ patient reviews</span>
              </div>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="highlights" aria-label="Highlights">
          <div className="container highlight-grid" data-reveal-group>
            {HIGHLIGHTS.map((h) => (
              <article className="highlight" key={h.title} data-reveal>
                <span className="icon-box"><Icon name={h.icon} /></span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container about-grid">
            <div className="about-media" data-reveal>
              <img className="about-main" src="/images/portrait.jpg" width="1400" height="2100" alt="Dr. Neha Rastogi in her white coat" loading="lazy" />
              <img className="about-sub" src="/images/aiims.jpg" width="1800" height="915" alt="AIIMS, New Delhi, where Dr. Neha trained" loading="lazy" />
              <div className="exp-badge"><strong>XX+</strong><span>Years of<br />experience</span></div>
            </div>
            <div className="about-copy" data-reveal-group>
              <p className="kicker" data-reveal>About the doctor</p>
              <h2 data-reveal>Meet Dr. Neha Rastogi</h2>
              <p data-reveal>
                Dr. Neha Rastogi is an infectious diseases specialist who handles every kind of infection in every kind
                of patient, from the first test to full recovery. In her words, she is a doctor who not only deals with
                infections, but anticipates, identifies and treats them.
              </p>
              <p data-reveal>
                She trained at AIIMS, New Delhi, completing her MD and then her DM in Infectious Diseases soon after
                AIIMS began its programme. Losing her mother, and seeing how often infections are under-treated and
                split across specialities, shaped her choice of field.
              </p>
              <ul className="ticks" data-reveal>
                {ABOUT_POINTS.map((p) => (
                  <li key={p}><Icon name="checkCircle" size={20} /> {p}</li>
                ))}
              </ul>
              <div className="hero-actions" data-reveal>
                <a href={BOOK} className="btn btn-primary">Book appointment</a>
                <a href="#" className="btn btn-ghost"><Icon name="linkedin" size={18} /> LinkedIn profile</a>
              </div>
            </div>
          </div>
        </section>

        {/* CONDITIONS */}
        <section className="section tint" id="conditions">
          <div className="container">
            <div className="section-head" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Areas of expertise</p>
                <h2 data-reveal>Conditions treated</h2>
              </div>
              <p className="section-lead" data-reveal>From a fever no one can explain to infections in intensive care: complete, coordinated treatment under one specialist.</p>
            </div>
            <div className="cond-grid" data-reveal-group>
              {CONDITIONS.map((c) => (
                <article className="cond-card" key={c.title} data-reveal>
                  <span className="icon-circle"><Icon name={c.icon} size={26} /></span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <a href={BOOK} className="card-link">Consult now <Icon name="arrow" size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHEN TO SEE + FEVER CHECK */}
        <section className="section" id="fever">
          <div className="container when-grid">
            <div className="when-copy" data-reveal-group>
              <p className="kicker" data-reveal>Who should see us?</p>
              <h2 data-reveal>When to see an infectious diseases specialist</h2>
              <p data-reveal>Many people don&rsquo;t know this speciality exists. See an ID specialist if any of these apply to you or a family member.</p>
              <ul className="sign-list" data-reveal>
                {SIGNS.map((s) => (
                  <li key={s}><span className="sign-dot"><Icon name="check" size={14} strokeWidth={3} /></span>{s}</li>
                ))}
              </ul>
            </div>
            <div className="fever-card" data-reveal>
              <div className="fever-card-head">
                <span className="icon-box"><Icon name="thermo" /></span>
                <div>
                  <h3>Fever check</h3>
                  <p>Set how long the fever has lasted and tick what applies.</p>
                </div>
              </div>
              <FeverChart />
            </div>
          </div>
        </section>

        {/* APPOINTMENT BAND */}
        <section className="appt-band" id="appointment">
          <div className="container appt-grid">
            <div className="appt-copy" data-reveal-group>
              <h2 data-reveal>Request an appointment today</h2>
              <p data-reveal>Share a few details and the clinic team will confirm a time with you. Bring every report and prescription you have to the first visit.</p>
              <ul className="appt-contacts" data-reveal>
                <li><span className="round"><Icon name="phone" size={20} /></span><span><small>Call the clinic</small><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></span></li>
                <li><span className="round"><Icon name="chat" size={20} /></span><span><small>WhatsApp</small><a href={WA_BOOK}>Message the clinic</a></span></li>
                <li><span className="round"><Icon name="clock" size={20} /></span><span><small>OPD hours</small>{HOURS}</span></li>
              </ul>
            </div>
            <div className="appt-card" data-reveal>
              <h3>Book a consultation</h3>
              <AppointmentForm />
            </div>
          </div>
        </section>

        {/* PATIENT JOURNEY */}
        <section className="section">
          <div className="container">
            <div className="section-head center" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Your visit</p>
                <h2 data-reveal>How care works</h2>
              </div>
            </div>
            <ol className="steps" data-reveal-group>
              {STEPS.map((s) => (
                <li key={s.title} data-reveal>
                  <span className="step-icon"><Icon name={s.icon} size={28} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* NUMBERS */}
        <section className="numbers" aria-label="In numbers">
          <div className="container numbers-grid" data-reveal-group>
            {NUMBERS.map(([n, l]) => (
              <div key={l} data-reveal><strong>{n}</strong><span>{l}</span></div>
            ))}
          </div>
        </section>

        {/* FOR DOCTORS */}
        <section className="section" id="doctors">
          <div className="container doctors-grid">
            <div className="doctors-media" data-reveal>
              <img src="/images/consult.jpg" width="1600" height="900" alt="A physician discussing a case across a desk" loading="lazy" />
            </div>
            <div data-reveal-group>
              <p className="kicker" data-reveal>For referring doctors</p>
              <h2 data-reveal>Referring a patient?</h2>
              <p data-reveal>Dr. Neha works alongside physicians, surgeons, oncologists, transplant teams and intensivists. You stay informed at every step.</p>
              <div className="refer-list" data-reveal>
                {['OPD opinions & second opinions', 'Inpatient & ICU infection consults', 'Antibiotic choice & de-escalation', 'Febrile neutropenia & transplant infections'].map((t) => (
                  <p key={t}><Icon name="checkCircle" size={20} /> {t}</p>
                ))}
              </div>
              <div className="hero-actions" data-reveal>
                <a href={WHATSAPP('Referral for Dr. Neha Rastogi: ')} className="btn btn-teal"><Icon name="users" size={18} /> Refer a patient</a>
                <a href={PHONE_TEL} className="btn btn-ghost"><Icon name="phone" size={18} /> Referral line</a>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="section tint" id="reviews">
          <div className="container">
            <div className="section-head" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Patient stories</p>
                <h2 data-reveal>What patients say</h2>
              </div>
              <a href="#" className="btn btn-ghost" data-reveal><Icon name="star" size={18} /> Read reviews on Google</a>
            </div>
            <div className="review-grid" data-reveal-group>
              {REVIEWS.map((r, i) => (
                <figure className="review" key={i} data-reveal>
                  <Icon name="quote" size={30} className="quote" />
                  <div className="stars" aria-label="5 out of 5">{[0, 1, 2, 3, 4].map((k) => <Icon key={k} name="star" size={16} />)}</div>
                  <blockquote>{r.text}</blockquote>
                  <figcaption>
                    <span className="avatar"><Icon name="user" size={20} /></span>
                    <span><strong>{r.name}</strong>{r.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="review-note" data-reveal><Icon name="shield" size={18} /> Reviews are shared with the patient's consent.</p>
          </div>
        </section>

        {/* INSIGHTS */}
        <section className="section">
          <div className="container">
            <div className="section-head" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Health insights</p>
                <h2 data-reveal>Talks, videos &amp; articles</h2>
              </div>
              <a href="#" className="btn btn-ghost" data-reveal><Icon name="youtube" size={18} /> Watch all videos</a>
            </div>
            <div className="article-grid" data-reveal-group>
              {ARTICLES.map((a) => (
                <article className="article" key={a.title} data-reveal>
                  <div className="article-img">
                    <img src={a.img} alt="" loading="lazy" />
                    <span className="article-tag">{a.tag}</span>
                  </div>
                  <div className="article-body">
                    <p className="article-meta">{a.date}</p>
                    <h3>{a.title}</h3>
                    <a href="#" className="card-link">Read more <Icon name="arrow" size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section tint" id="faq">
          <div className="container faq-grid">
            <div data-reveal-group>
              <p className="kicker" data-reveal>FAQ</p>
              <h2 data-reveal>Frequently asked questions</h2>
              <p data-reveal>Still have a question? Message the clinic and the team will get back to you.</p>
              <div className="faq-help" data-reveal>
                <span className="icon-box"><Icon name="chat" /></span>
                <div>
                  <strong>Need help choosing?</strong>
                  <a href={WHATSAPP('Hello Dr. Neha, I have a question.')}>Ask on WhatsApp</a>
                </div>
              </div>
            </div>
            <div className="faq-list" data-reveal-group>
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0} data-reveal>
                  <summary>{q}<span className="faq-plus"><Icon name="plus" size={18} /></span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT STRIP */}
        <section className="contact-strip" id="contact" aria-label="Contact">
          <div className="container contact-grid">
            <div><span className="round"><Icon name="pin" size={22} /></span><p><strong>Visit the clinic</strong>{ADDRESS}</p></div>
            <div><span className="round"><Icon name="phone" size={22} /></span><p><strong>Call anytime</strong><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p></div>
            <div><span className="round"><Icon name="mail" size={22} /></span><p><strong>Email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div>
            <div><span className="round"><Icon name="clock" size={22} /></span><p><strong>OPD hours</strong>{HOURS}</p></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a href="#top" className="logo logo-light">
              <span className="logo-mark"><Icon name="stethoscope" size={22} /></span>
              <span className="logo-text">Dr. Neha Rastogi<small>Infectious Diseases Specialist</small></span>
            </a>
            <p className="footer-about">MD &amp; DM (Infectious Diseases), AIIMS New Delhi. Expert care for complex infections in Gurugram.</p>
            <p className="socials">
              <a href="#" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
              <a href="#" aria-label="Instagram"><Icon name="instagram" size={18} /></a>
              <a href="#" aria-label="YouTube"><Icon name="youtube" size={18} /></a>
            </p>
          </div>
          <div>
            <h4>Quick links</h4>
            <ul><li><a href="#about">About</a></li><li><a href="#conditions">Conditions</a></li><li><a href="#doctors">For doctors</a></li><li><a href="#faq">FAQ</a></li></ul>
          </div>
          <div>
            <h4>Conditions</h4>
            <ul><li><a href="#conditions">Prolonged fever</a></li><li><a href="#conditions">Sepsis &amp; ICU</a></li><li><a href="#conditions">TB &amp; HIV</a></li><li><a href="#conditions">Antibiotic resistance</a></li></ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul><li>{ADDRESS}</li><li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li><li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li></ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Dr. Neha Rastogi. Information on this site is not a substitute for a medical consultation. In an emergency, go to the nearest emergency department.</p>
          <p className="credits">
            Photos:{' '}
            {CREDITS.map(([w, who, url], i) => (
              <span key={w}><a href={url}>{w}</a> ({who}){i < CREDITS.length - 1 ? ', ' : '.'}</span>
            ))}
          </p>
        </div>
      </footer>

      <a className="wa-float" href={WA_BOOK} aria-label="Chat on WhatsApp">
        <Icon name="chat" size={26} />
      </a>
    </>
  );
}
