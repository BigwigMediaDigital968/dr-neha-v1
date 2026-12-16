/*
  Adult vaccines discussed in the programme.
  General guidance drawn from Indian (API consensus) and international (WHO / ACIP) adult immunisation
  recommendations. NOT a prescription: every line needs Dr. Neha's clinical sign-off before launch.
*/

export const AGES = [
  { id: 'a18', label: '18–26', min: 18 },
  { id: 'a27', label: '27–49', min: 27 },
  { id: 'a50', label: '50–59', min: 50 },
  { id: 'a60', label: '60–74', min: 60 },
  { id: 'a75', label: '75+', min: 75 },
];

export const FACTORS = [
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'chronic', label: 'Heart, lung, kidney or liver disease' },
  { id: 'lowImm', label: 'Low immunity (cancer, transplant, HIV, steroids)' },
  { id: 'preg', label: 'Pregnant or planning pregnancy' },
  { id: 'travel', label: 'Travelling abroad soon' },
  { id: 'hcw', label: 'Healthcare worker or caregiver' },
  { id: 'smoker', label: 'Smoker' },
];

export const VACCINES = [
  { id: 'flu', icon: 'thermo', name: 'Influenza (flu)', protects: 'Seasonal flu and its complications, such as pneumonia.', who: 'Every adult, once a year.' },
  { id: 'td', icon: 'shield', name: 'Tetanus, diphtheria & pertussis (Td / Tdap)', protects: 'Tetanus from wounds, diphtheria and whooping cough.', who: 'Every adult: a booster every 10 years, and in each pregnancy.' },
  { id: 'pneumo', icon: 'lungs', name: 'Pneumococcal', protects: 'Pneumococcal pneumonia, meningitis and bloodstream infection.', who: 'Adults 50+, and younger adults with diabetes, chronic illness, low immunity or who smoke.' },
  { id: 'zoster', icon: 'pulse', name: 'Shingles (herpes zoster)', protects: 'Shingles and the long-lasting nerve pain that can follow it.', who: 'Adults 50+, and adults 18+ with low immunity.' },
  { id: 'hepB', icon: 'flask', name: 'Hepatitis B', protects: 'A blood-borne liver infection that can become lifelong.', who: 'Adults who are not already immune, especially with diabetes or in healthcare work.' },
  { id: 'hpv', icon: 'ribbon', name: 'HPV', protects: 'Cervical and other cancers caused by human papillomavirus.', who: 'Routinely up to 26; considered up to 45.' },
  { id: 'mmrv', icon: 'user', name: 'MMR & chickenpox', protects: 'Measles, mumps, rubella and varicella.', who: 'Adults with no record of immunity. Not given in pregnancy or with low immunity.' },
  { id: 'hepA', icon: 'pill', name: 'Hepatitis A', protects: 'A food- and water-borne liver infection.', who: 'Travellers, people with liver disease, adults not already immune.' },
  { id: 'typhoid', icon: 'globe', name: 'Typhoid', protects: 'Typhoid fever, spread through food and water.', who: 'Travellers and adults at higher risk of exposure.' },
  { id: 'mening', icon: 'shield', name: 'Meningococcal', protects: 'Meningococcal meningitis and blood infection.', who: 'Hajj and Umrah pilgrims (required), some destinations, some immune conditions.' },
  { id: 'rsv', icon: 'lungs', name: 'RSV', protects: 'Respiratory syncytial virus, a serious chest infection in older adults.', who: 'Adults 75+, and 50+ with chronic illness. Availability varies.' },
  { id: 'yf', icon: 'globe', name: 'Yellow fever', protects: 'Yellow fever, a mosquito-borne infection.', who: 'Travel to parts of Africa and South America. Given only at government-designated centres.' },
];

/* Returns [{ id, name, reason }] for the planner. f is a set of factor ids; age is the band's minimum age. */
export function plan(age, f) {
  const has = (k) => f.has(k);
  const chronic = has('chronic') || has('diabetes');
  const out = [];
  const add = (id, reason) => out.push({ ...VACCINES.find((v) => v.id === id), reason });

  add('flu', age >= 50 || chronic || has('preg') || has('lowImm') ? 'Once a year. Especially important for you.' : 'Once a year, before the flu season.');
  add('td', has('preg') ? 'Tdap in each pregnancy protects the newborn from whooping cough.' : 'A booster every 10 years, or sooner after a deep wound.');
  if (age >= 50 || chronic || has('lowImm') || has('smoker')) add('pneumo', age >= 50 ? 'Advised for adults 50 and above.' : 'Advised with your health conditions.');
  if ((age >= 50 || has('lowImm')) && !has('preg')) add('zoster', age >= 50 ? 'Shingles becomes more common after 50.' : 'Low immunity raises the risk of shingles.');
  if (age < 60 || has('diabetes') || has('hcw') || has('chronic') || has('lowImm')) add('hepB', 'If you are not already immune; a simple blood test can check.');
  if (age < 27 && !has('preg')) add('hpv', 'Routinely advised up to age 26.');
  else if (age < 50 && !has('preg')) add('hpv', 'Can be considered up to 45 after a discussion.');
  if (age < 50 && !has('preg') && !has('lowImm')) add('mmrv', 'If you have no record of these vaccines or the illnesses.');
  if (has('travel') || has('chronic')) add('hepA', has('travel') ? 'Advised for most travel destinations.' : 'Advised with liver disease.');
  if (has('travel')) add('typhoid', 'For travel and regular eating out.');
  if (has('travel') || has('lowImm')) add('mening', has('travel') ? 'Required for Hajj and Umrah; advised for some destinations.' : 'Advised with some immune conditions, such as no spleen.');
  if (age >= 75 || (age >= 50 && (chronic || has('lowImm')))) add('rsv', 'Protects against a serious chest infection. Availability varies.');
  if (has('travel')) add('yf', 'Only if travelling to parts of Africa or South America.');
  return out;
}
