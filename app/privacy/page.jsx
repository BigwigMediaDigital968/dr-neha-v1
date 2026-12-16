import Header from '@/components/Header';
import Topbar from '@/components/Topbar';
import Footer from '@/components/Footer';
import { EMAIL, PHONE_DISPLAY } from '@/lib/contact';

export const metadata = {
  title: 'Privacy notice | Dr. Neha Rastogi',
  description: 'How the clinic of Dr. Neha Rastogi collects and uses personal data, under the Digital Personal Data Protection Act, 2023.',
};

/*
  Draft notice under the DPDP Act 2023 and DPDP Rules 2025. Placeholders in [brackets].
  Must be reviewed by the client's legal adviser before launch.
*/
export default function Privacy() {
  return (
    <>
      <Topbar />
      <Header book="/#appointment" />
      <main id="main" className="section">
        <article className="container legal">
          <h1>Privacy notice</h1>
          <p className="legal-meta">Last updated: [date of launch]</p>

          <p>
            This notice explains what personal data this website collects, why, and your rights under the Digital
            Personal Data Protection Act, 2023 (DPDP Act). The data fiduciary is <strong>[legal name of Dr. Neha
            Rastogi&rsquo;s practice]</strong>, [address].
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>When you request an appointment: your name, phone number, the concern you select, a preferred date and any message you choose to add.</li>
            <li>When you use the vaccine planner and choose to send the list: your age group and the health conditions you ticked.</li>
            <li>This website does not use cookies, analytics or advertising trackers. [Update this line if any are added.]</li>
          </ul>

          <h2>Why we use it</h2>
          <p>Only to arrange your appointment and contact you about it. We do not use it for marketing, and we do not sell or share it with anyone else, except where the law requires.</p>

          <h2>How it reaches us</h2>
          <p>
            The form and the planner open WhatsApp on your device with your details filled in. Nothing is sent until you
            press send in WhatsApp. Your message is then handled by the clinic team on WhatsApp, which is operated by
            WhatsApp LLC / Meta under its own privacy policy.
          </p>

          <h2>How long we keep it</h2>
          <p>Appointment messages are deleted [within X days] once the appointment is complete, unless they become part of your medical record, which is kept as medical regulations require.</p>

          <h2>Your rights</h2>
          <ul>
            <li>Withdraw your consent at any time, as easily as you gave it.</li>
            <li>Ask what data we hold about you and how it is used.</li>
            <li>Ask us to correct, complete, update or erase your data.</li>
            <li>Nominate another person to exercise these rights if you are unable to.</li>
            <li>Raise a grievance with us, and if it is not resolved, complain to the Data Protection Board of India.</li>
          </ul>

          <h2>Contact for privacy requests</h2>
          <p>
            [Name of grievance contact], {EMAIL}, {PHONE_DISPLAY}. We respond within [X] days.
          </p>

          <h2>Children</h2>
          <p>Appointment requests for a child should be made by a parent or lawful guardian.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
