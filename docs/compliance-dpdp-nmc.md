# Website compliance check: DPDP Act and NMC advertising rules

**For:** Dr. Neha Rastogi's website (BigWig Media Digital)
**Date:** 16 December 2026
**Status:** Working review by the agency. Not legal advice. A lawyer should confirm it before launch.

## Summary

Two sets of rules decide what this website may show:

1. **The Digital Personal Data Protection Act, 2023 (DPDP Act) and its Rules (2025)** cover how the site collects and uses visitors' personal data. The site now meets its main requirements: a consent checkbox, a privacy notice and a stated purpose. A few details are left for the client to fill in.
2. **The NMC's Guidelines on Ethical Advertising and Public Communication (6 October 2026)** cover what a doctor may say about herself in public. These matter more for this site. **Four things on the current site are a problem under them:**
   - the patient reviews
   - the Google rating
   - the "patients treated" number
   - any paid ads that promote Dr. Neha personally

## 1. DPDP Act 2023 and DPDP Rules 2025

### Key dates

- **13–14 November 2025:** the Rules were notified. The Data Protection Board started working at once.
- **November 2026:** Consent Manager registration opens (12 months after notification).
- **About 13 May 2027:** the main duties apply in full (18 months after notification). These include notice, consent, security, breach reporting and erasure.

Sources disagree on when penalties start. Building it right now costs little, and the site will launch before May 2027 anyway.

### Who is responsible

- **Dr. Neha's practice is the data fiduciary.** It decides why and how patient data is used.
- **BigWig is a data processor** if it hosts the site or handles form data. That needs a short written data-processing agreement with the client.

### What the site does now

| Requirement | Where it stands |
| --- | --- |
| A standalone notice in plain language, listing each item of data collected and its purpose | **Done:** a draft notice at `/privacy/`, linked from the form and the footer. Placeholders are in [brackets]. |
| Consent that is specific, informed and freely given, using a box that is not pre-ticked | **Done:** a required checkbox on every appointment form, for one stated purpose only. |
| Withdrawing consent as easy as giving it | Stated in the notice. The clinic needs a simple way to act on it, such as a reply on WhatsApp. |
| A grievance contact, and the right to complain to the Data Protection Board | In the notice. **The client must name a person and a response time.** |
| Deleting data once its purpose is served | In the notice. **The client must set a retention period.** |
| Reasonable security safeguards | The site stores nothing. The form opens WhatsApp on the visitor's phone, so no data passes through our server. |
| Reporting a breach to the Board and the people affected | Needs a one-page procedure at the clinic: who reports, and within what time. |
| Verifiable parental consent for children's data | The notice says a parent or guardian must request appointments for a child. |

### What we can put on the site

- An appointment form that asks for name, phone, concern and preferred date, with the notice and the consent box.
- The fever check and the vaccine planner. They run in the browser and send nothing unless the visitor presses send.
- Contact details, OPD hours and the clinic address.

### What we can't do without more work

- **Add Google Analytics, a Meta pixel or a Google Ads conversion tag without telling visitors and getting their consent.** If any tracking is added, the privacy notice must be updated and a consent banner added first. This matters for the vaccination campaign.
- **Use appointment details for marketing or remarketing lists.** That is a separate purpose and needs separate consent.
- **Pre-tick the consent box, or bundle marketing consent with appointment consent.**
- **Ask for reports or diagnoses in the form.** The form now tells visitors to bring reports to the visit rather than send them.

## 2. NMC Guidelines on Ethical Advertising and Public Communication (6 October 2026)

The NMC's Ethics and Medical Registration Board issued these guidelines on 6 October 2026, with immediate effect. They apply to every registered doctor and to hospitals. A doctor stays responsible for content that an agency or platform publishes on her behalf.

Penalties rise with each violation:

- **First:** a warning and ethics training.
- **Second:** censure and a fine.
- **Third:** 3–6 months' suspension.
- **Serious violations:** 6–12 months' suspension. These include misleading claims and "digital mass solicitation".
- **Repeat violations:** removal from the register for 1–3 years.

### What is allowed

- Factual announcements such as starting a practice, a change of address, timings and consultation fees.
- Health awareness and educational content that does not promote the doctor's practice or solicit patients.
- Research and academic communication.
- Factual, verifiable information about qualifications and registration.

### What is prohibited

- **Promotion and solicitation:**
  - self-promotion
  - soliciting patients, directly or indirectly
  - hiring a third party, such as an agency, to market medical services
- **Claims:**
  - superlatives such as "best", "No.1", "leading", "most trusted" or "top"
  - guaranteed cures
  - success rates, or the **number of patients treated**
- **Testimonials:** using the doctor's name, image or voice, or patient testimonials, to promote services. **Patient consent does not make a testimonial allowed.**
- **Photographs:** a doctor's photograph used for self-advertisement or promotional publicity.
- **Inducements:** discounts, offers and referral rewards.
- **Manipulation:** fake reviews, ratings or followers, or manipulating search rankings.
- **AI:** AI-generated promotional content. Any AI-generated content must say that it was made with AI.

### The current site against these rules

| Element | Risk | Recommendation |
| --- | --- | --- |
| **Patient reviews section**, including the "shared with consent" line | **High** | Remove before launch. Testimonials used for promotion are prohibited, and consent does not change that. |
| **"4.X Google rating · XXX+ reviews" card** in the hero, and "Read reviews on Google" | **High** | Remove both. |
| **Numbers strip** ("XX,000+ patients treated", Google rating) | **High** | Remove "patients treated" and the rating. Years of experience and the publication count are factual and can stay if verified. |
| **Google Ads promoting Dr. Neha as an "expert"** | **High** | Do not run them. See the pitch document for allowed alternatives. |
| Headline "Expert care for complex infections", and "expert" in the meta description | Medium | Change to a factual line, such as "Care for complex and long-lasting infections". |
| Hero photograph | Medium | A plain professional photo on her own information site is common, but it is a grey area under the wording on photographs. Ask the lawyer. Never use it in ads. |
| Stock photo of a different woman in About | Medium | Replace with a real photo of Dr. Neha. As it stands it misrepresents her. |
| Calls to action ("Book appointment", "Consult now" on each condition card) | Low to medium | Keep appointment booking, which is factual availability. Change "Consult now" on every card to "Learn more", or remove it. |
| Fortis name, and the logo later | Low | Factual affiliation is fine. The logo needs Fortis's written permission. |
| Fever check and vaccine planner | Low | Educational, with disclaimers. Keep the wording calm, with no fear-based messages. |
| Know Your Doctor, articles and videos | Low | Allowed: qualifications, academic work and education. No rankings or "award-winning" claims. |
| Website copy drafted with AI assistance | Check | The text was drafted with AI help and must be reviewed and signed off by Dr. Neha. Ask the lawyer whether the AI-label rule applies to non-promotional site copy. The photos are real, not AI-generated. |

### Changes already made in this round

- Consent checkbox and privacy notice (DPDP).
- The vaccination page avoids "expert", superlatives, numbers and fear-based copy.
- Know Your Doctor shows only factual items, with placeholders marked "To confirm".

### Still to decide with the client

These are not yet made, because they change content the client has seen and approved:

- Remove the reviews section, the Google rating card and the rating in the numbers strip.
- Remove the "patients treated" number.
- Change the "Expert care" headline.

## 3. What we need from the client

- The practice's legal name and address, to name the data fiduciary in the privacy notice.
- A grievance contact, a response time and a retention period for appointment messages.
- Sign-off on every clinical line, and on removing the reviews, ratings and numbers listed above.
- A lawyer's review of this document and of the privacy notice.

## Sources

- [PIB: Government notifies DPDP Rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&reg=3&lang=2)
- [DPDPA Forum: the DPDP Rules 2025, notified with a phased commencement](https://dpdpaforum.org/bulletin/the-rules-2025-notified)
- [Corpus Juris: DPDP Rules phased compliance timeline](https://www.corpusjurislegal.com/resources/legal-updates/dpdp-rules-notification-2026)
- [Medical Dialogues: NMC issues ethical advertising and public communication guidelines](https://medicaldialogues.in/health-news/nmc/nmc-issues-ethical-advertising-public-communication-guidelines-for-doctors-hospitals-details-180731) (the NMC PDF is linked from this article)
- [Medical Dialogues: NMC prohibits promotional use of doctors' photographs](https://medicaldialogues.in/news/health/doctors/nmc-prohibits-promotional-use-of-doctors-photographs-bars-paid-rankings-on-healthcare-platforms-180870)

The NMC summary comes from news reports of the notice. Check the wording against the NMC's own PDF before relying on it.
