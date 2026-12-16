import Icon from './Icon';
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '@/lib/contact';

const CREDITS = [
  ['Doctor portrait (stand-in)', 'Pexels', 'https://www.pexels.com/photo/confident-female-doctor-in-clinic-setting-32160039/'],
  ['Consultation', 'Unsplash', 'https://unsplash.com/photos/MJmsLpeHPfg'],
  ['Microscope', 'ThisisEngineering, Unsplash', 'https://unsplash.com/photos/bcqDxjddPGk'],
  ['ICU monitor', 'engin akyurt, Unsplash', 'https://unsplash.com/photos/ZjVb97Pq0Ls'],
  ['X-ray review', 'National Cancer Institute, Unsplash', 'https://unsplash.com/photos/NzjSwGLhY5U'],
  ['AIIMS ward block', 'Vishnoi M, CC BY-SA 4.0, Wikimedia Commons', 'https://commons.wikimedia.org/w/index.php?curid=80055206'],
  ['Vaccination', 'Pexels', 'https://www.pexels.com/photo/a-doctor-injecting-a-patient-8413291/'],
  ['Injection close-up', 'Pexels', 'https://www.pexels.com/photo/injection-on-the-arm-of-a-person-5207020/'],
  ['Vial and syringe', 'The wub, CC BY-SA 4.0, Wikimedia Commons', 'https://commons.wikimedia.org/w/index.php?curid=145244956'],
];

const WA_BOOK = WHATSAPP('Hello Dr. Neha, I would like to book a consultation.');

export default function Footer() {
  return (
    <>
      <section className="contact-strip" id="contact" aria-label="Contact">
        <div className="container contact-grid">
          <div><span className="round"><Icon name="pin" size={22} /></span><p><strong>Visit the clinic</strong>{ADDRESS}</p></div>
          <div><span className="round"><Icon name="phone" size={22} /></span><p><strong>Call anytime</strong><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p></div>
          <div><span className="round"><Icon name="mail" size={22} /></span><p><strong>Email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div>
          <div><span className="round"><Icon name="clock" size={22} /></span><p><strong>OPD hours</strong>{HOURS}</p></div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a href="/" className="logo logo-light">
              <span className="logo-mark"><Icon name="stethoscope" size={22} /></span>
              <span className="logo-text">Dr. Neha Rastogi<small>Infectious Diseases Specialist</small></span>
            </a>
            <p className="footer-about">MD &amp; DM (Infectious Diseases), AIIMS New Delhi. Senior Consultant, Infectious Diseases, Gurugram.</p>
            <p className="socials">
              <a href="#" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
              <a href="#" aria-label="Instagram"><Icon name="instagram" size={18} /></a>
              <a href="#" aria-label="YouTube"><Icon name="youtube" size={18} /></a>
            </p>
          </div>
          <div>
            <h4>Quick links</h4>
            <ul>
              <li><a href="/#about">About</a></li>
              <li><a href="/#profile">Know your doctor</a></li>
              <li><a href="/#doctors">For doctors</a></li>
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Care</h4>
            <ul>
              <li><a href="/adult-vaccination/">Adult vaccination</a></li>
              <li><a href="/#conditions">Prolonged fever</a></li>
              <li><a href="/#conditions">Sepsis &amp; ICU</a></li>
              <li><a href="/#conditions">TB &amp; HIV</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{ADDRESS}</li>
              <li><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href="/privacy/">Privacy notice</a></li>
            </ul>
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
