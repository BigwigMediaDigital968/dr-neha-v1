import Icon from './Icon';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <p><Icon name="pin" size={15} /> Infectious Diseases Specialist, Gurugram</p>
        <p className="topbar-right">
          <a href={PHONE_TEL}><Icon name="phone" size={15} /> {PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}><Icon name="mail" size={15} /> {EMAIL}</a>
        </p>
      </div>
    </div>
  );
}
