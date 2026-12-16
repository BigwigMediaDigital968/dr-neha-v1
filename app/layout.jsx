import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font',
  display: 'swap',
});

export const metadata = {
  title: 'Dr. Neha Rastogi | Infectious Diseases Specialist in Gurugram',
  description:
    'Dr. Neha Rastogi, MD & DM (Infectious Diseases), AIIMS New Delhi. Expert care for prolonged fever, sepsis, infections with low immunity, TB, HIV and antibiotic resistance in Gurugram.',
};

export const viewport = { themeColor: '#0b2f66' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
