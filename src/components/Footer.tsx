import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { phonePrimary, phoneSecondary, services, whatsapp } from './site-data';

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><img src="/logo.png" alt="Khozakhulu Trading Enterprise" className="footer-logo"/><p>Building brilliance. Supplying solutions. Cleaning with precision. Safeguarding sanitation.</p></div>
      <div><h3>Services</h3><ul>{services.map(s => <li key={s.title}><a href="/services">{s.title}</a></li>)}</ul></div>
      <div><h3>Contact</h3><ul className="contact-list"><li><Phone size={17}/><a href={`tel:${phonePrimary.replaceAll(' ','')}`}>{phonePrimary}</a></li><li><Phone size={17}/><a href={`tel:${phoneSecondary.replaceAll(' ','')}`}>{phoneSecondary}</a></li><li><MapPin size={17}/><span>7B Egret Estuary, Birdswood<br/>Richards Bay, 3900</span></li></ul><a className="footer-whatsapp" href={`https://wa.me/${whatsapp}?text=Hello%20Khozakhulu%20Trading%20Enterprise%2C%20I%20would%20like%20to%20make%20an%20enquiry.`} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={15}/></a></div>
    </div>
    <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} Khozakhulu Trading Enterprise. All rights reserved.</span><span>Richards Bay • KwaZulu-Natal</span></div></div>
  </footer>;
}
