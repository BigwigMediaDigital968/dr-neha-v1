import Header from '@/components/Header';
import Icon from '@/components/Icon';
import Motion from '@/components/Motion';
import Topbar from '@/components/Topbar';
import Footer from '@/components/Footer';
import AppointmentForm from '@/components/AppointmentForm';
import VaccinePlanner from '@/components/VaccinePlanner';
import { VACCINES } from '@/lib/vaccines';
import { HOURS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '@/lib/contact';

export const metadata = {
  title: 'Adult Vaccination Programme | Dr. Neha Rastogi, Gurugram',
  description:
    'A personal adult vaccine plan for flu, pneumonia, shingles, hepatitis, HPV and travel, planned by Dr. Neha Rastogi, MD & DM (Infectious Diseases), AIIMS New Delhi.',
};

/* Clinical copy needs Dr. Neha's sign-off before launch. NMC guidelines: educational, factual, no superlatives. */

const REASONS = [
  { icon: 'repeat', title: 'Childhood protection fades', text: 'Immunity from some childhood vaccines, such as tetanus and whooping cough, wears off and needs a booster.' },
  { icon: 'pulse', title: 'Risk rises with age and illness', text: 'Flu, pneumonia and shingles are more serious after 50 and with diabetes, heart, lung or kidney disease.' },
  { icon: 'users', title: 'You protect the people around you', text: 'Vaccines in pregnancy protect the newborn. Caregivers and healthcare workers protect the vulnerable.' },
];

const GROUPS = [
  { icon: 'user', title: 'Adults over 50', text: 'Flu, pneumococcal, shingles and RSV vaccines become a priority.' },
  { icon: 'heart', title: 'Diabetes & chronic illness', text: 'Heart, lung, kidney or liver disease raises the risk from common infections.' },
  { icon: 'shield', title: 'Low immunity', text: 'Cancer treatment, transplant, HIV or steroids: vaccines timed around your treatment.' },
  { icon: 'plus', title: 'Pregnancy & planning a family', text: 'Tdap and flu in pregnancy; immunity checked before you conceive.' },
  { icon: 'globe', title: 'International travel', text: 'Hajj and Umrah, Africa, South America and long trips: plan 4–6 weeks ahead.' },
  { icon: 'stethoscope', title: 'Healthcare workers', text: 'Hepatitis B, flu and others for people exposed at work.' },
];

const STEPS = [
  { icon: 'book', title: 'Review your records', text: 'Bring any vaccine records and reports. Missing records are common; a blood test can check some immunity.' },
  { icon: 'stethoscope', title: 'A personal plan', text: 'Vaccines chosen for your age, health, medicines and travel, in the right order.' },
  { icon: 'shield', title: 'Vaccination', text: 'Given under medical supervision, with time to watch for any reaction.' },
  { icon: 'cal', title: 'Card & reminders', text: 'An adult immunisation card with the dates of your next doses.' },
];

const FAQ = [
  ['Are vaccines safe for adults?', 'Vaccines approved in India go through careful testing. Most side effects are mild, such as a sore arm or a low fever for a day. Your history is checked before each vaccine.'],
  ['Can I take more than one vaccine on the same day?', 'Often, yes. Many adult vaccines can be given together, which means fewer visits. Dr. Neha will plan which ones to combine and which to space out.'],
  ['I already had shingles or chickenpox. Do I still need the vaccine?', 'Often, yes. Having the illness does not always give lasting protection. Your history decides what is needed.'],
  ['Can I be vaccinated with diabetes, cancer or on steroids?', 'Usually, and it matters more for you. Some live vaccines are avoided, and timing is planned around chemotherapy, transplant or steroid doses.'],
  ['Which vaccines are safe in pregnancy?', 'Tdap and flu vaccines are advised in pregnancy. Live vaccines such as MMR and chickenpox are given before pregnancy, not during it.'],
  ['How early should I plan vaccines before travel?', 'Ideally 4–6 weeks before you leave, as some vaccines need more than one dose or time to work.'],
];

export default function AdultVaccination() {
  return (
    <>
      <Motion />
      <a className="skip" href="#main">Skip to content</a>
      <Topbar />
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="vax-hero" id="top">
          <div className="container vax-hero-grid">
            <div data-reveal-group>
              <p className="pill" data-reveal><Icon name="shield" size={16} /> Adult Vaccination Programme</p>
              <h1 data-reveal>Vaccines aren&rsquo;t <span>just for children</span></h1>
              <p className="hero-sub" data-reveal>
                A vaccine plan for your age, health and travel, made by <strong>Dr. Neha Rastogi</strong>, MD &amp; DM
                (Infectious Diseases), AIIMS New Delhi. For flu, pneumonia, shingles, hepatitis, HPV and more.
              </p>
              <ul className="ticks" data-reveal>
                <li><Icon name="checkCircle" size={20} /> Checked against your medical history and medicines</li>
                <li><Icon name="checkCircle" size={20} /> Planned for diabetes, low immunity, pregnancy and travel</li>
                <li><Icon name="checkCircle" size={20} /> An adult immunisation card with reminders</li>
              </ul>
              <div className="hero-actions" data-reveal>
                <a href="#planner" className="btn btn-primary"><Icon name="search" size={18} /> Find my vaccines</a>
                <a href="#appointment" className="btn btn-outline"><Icon name="cal" size={18} /> Book a vaccination visit</a>
              </div>
            </div>
            <div className="vax-hero-media" data-reveal>
              <img src="/images/vax-senior.jpg" width="1400" height="933" alt="An older man receiving a vaccine in his arm at a clinic" fetchPriority="high" />
              <div className="float-card vax-float">
                <span className="float-icon"><Icon name="grad" size={20} /></span>
                <span><strong>Planned by Dr. Neha Rastogi</strong>Infectious Diseases, AIIMS New Delhi</span>
              </div>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="section">
          <div className="container why-grid">
            <div className="why-media" data-reveal>
              <img src="/images/vax-closeup.jpg" width="1400" height="933" alt="A gloved hand giving an injection in the upper arm" loading="lazy" />
            </div>
            <div data-reveal-group>
              <p className="kicker" data-reveal>Why it matters</p>
              <h2 data-reveal>Why adults need vaccines</h2>
              <p data-reveal>Most of us stopped thinking about vaccines after school. Yet many serious infections in adults can be prevented, and an infectious diseases specialist is trained to plan vaccines for people with complex health needs.</p>
              <div className="why-list" data-reveal>
                {REASONS.map((r) => (
                  <div key={r.title}>
                    <span className="icon-box"><Icon name={r.icon} /></span>
                    <p><strong>{r.title}</strong>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHO */}
        <section className="section tint">
          <div className="container">
            <div className="section-head" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Who should plan vaccines</p>
                <h2 data-reveal>Is this programme for you?</h2>
              </div>
              <p className="section-lead" data-reveal>Every adult benefits from a check. These groups gain the most from a personal plan.</p>
            </div>
            <div className="cond-grid cols-3" data-reveal-group>
              {GROUPS.map((g) => (
                <article className="cond-card" key={g.title} data-reveal>
                  <span className="icon-circle"><Icon name={g.icon} size={26} /></span>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PLANNER */}
        <section className="section" id="planner">
          <div className="container">
            <div className="section-head center" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Vaccine planner</p>
                <h2 data-reveal>Which vaccines should you ask about?</h2>
                <p className="planner-lead" data-reveal>Choose your age and anything that applies. The list updates as you go.</p>
              </div>
            </div>
            <div data-reveal>
              <VaccinePlanner />
            </div>
          </div>
        </section>

        {/* VACCINE GUIDE */}
        <section className="section tint">
          <div className="container">
            <div className="section-head" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Vaccine guide</p>
                <h2 data-reveal>Adult vaccines at a glance</h2>
              </div>
              <p className="section-lead" data-reveal>What each vaccine protects against, and who it is usually for. Doses and timing are set at your visit.</p>
            </div>
            <div className="vax-grid" data-reveal-group>
              {VACCINES.map((v) => (
                <article className="vax-card" key={v.id} data-reveal>
                  <div className="vax-card-head">
                    <span className="icon-box"><Icon name={v.icon} size={22} /></span>
                    <h3>{v.name}</h3>
                  </div>
                  <p>{v.protects}</p>
                  <p className="vax-who"><Icon name="user" size={16} /> {v.who}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section">
          <div className="container">
            <div className="section-head center" data-reveal-group>
              <div>
                <p className="kicker" data-reveal>Your visit</p>
                <h2 data-reveal>How the programme works</h2>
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

        {/* APPOINTMENT */}
        <section className="appt-band" id="appointment">
          <div className="container appt-grid">
            <div className="appt-copy" data-reveal-group>
              <h2 data-reveal>Book a vaccination visit</h2>
              <p data-reveal>Bring any vaccine records, reports and a list of your medicines. If you are travelling, bring your dates and destinations.</p>
              <ul className="appt-contacts" data-reveal>
                <li><span className="round"><Icon name="phone" size={20} /></span><span><small>Call the clinic</small><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></span></li>
                <li><span className="round"><Icon name="chat" size={20} /></span><span><small>WhatsApp</small><a href={WHATSAPP('Hello, I would like to book an adult vaccination visit with Dr. Neha Rastogi.')}>Message the clinic</a></span></li>
                <li><span className="round"><Icon name="clock" size={20} /></span><span><small>OPD hours</small>{HOURS}</span></li>
              </ul>
            </div>
            <div className="appt-card" data-reveal>
              <h3>Request a vaccination visit</h3>
              <AppointmentForm concern="Adult vaccination" messageHint="Which vaccines are you asking about? Any travel dates?" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section tint" id="faq">
          <div className="container faq-grid">
            <div data-reveal-group>
              <p className="kicker" data-reveal>FAQ</p>
              <h2 data-reveal>Questions about adult vaccines</h2>
              <p data-reveal>Not sure what you need? Send your question and the clinic team will reply.</p>
              <div className="faq-help" data-reveal>
                <span className="icon-box"><Icon name="chat" /></span>
                <div>
                  <strong>Ask about a vaccine</strong>
                  <a href={WHATSAPP('Hello, I have a question about adult vaccines.')}>Ask on WhatsApp</a>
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
      </main>

      <Footer />
    </>
  );
}
