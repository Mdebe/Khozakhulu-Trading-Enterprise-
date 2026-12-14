'use client';
import { FormEvent, useState } from 'react';
import { CheckCircle2, MapPin, Phone, Send } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { phonePrimary, phoneSecondary, services, whatsapp } from '@/components/site-data';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || ''); const phone = String(data.get('phone') || ''); const service = String(data.get('service') || ''); const message = String(data.get('message') || '');
    const text = `Hello Khozakhulu Trading Enterprise,%0A%0AName/Company: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0AProject details: ${encodeURIComponent(message)}`;
    setSent(true); window.open(`https://wa.me/${whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
  }
  return <main>
    <PageHero eyebrow="Contact us" title="Let's discuss your next project." text="Get in touch for construction, sanitation, industrial cleaning, or supply and delivery requirements." image="/construction.jpg"/>
    <section className="section"><div className="container contact-grid"><div><div className="eyebrow">Get in touch</div><h2>Talk to the Khozakhulu team.</h2><p className="section-intro">Based in Birdswood, Richards Bay, the company serves clients around the King Cetshwayo District and across KwaZulu-Natal.</p><div className="contact-details"><div className="contact-item"><span className="contact-icon"><Phone size={18}/></span><div><b>+27 68 368 8547</b><br/><span>Primary contact</span></div></div><div className="contact-item"><span className="contact-icon"><Phone size={18}/></span><div><b>+27 73 849 2853</b><br/><span>Alternative contact</span></div></div><div className="contact-item"><span className="contact-icon"><MapPin size={18}/></span><div><b>7B Egret Estuary, Birdswood</b><br/><span>Richards Bay, 3900</span></div></div></div><div style={{marginTop:25}}><a className="btn btn-dark" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp the business</a></div></div><div className="form-card"><h3 style={{fontSize:27,color:'var(--blue)',marginTop:0}}>Request a quote</h3><p style={{color:'var(--muted)',lineHeight:1.6}}>Complete the form and it will open WhatsApp with your enquiry prepared.</p>{sent && <div style={{padding:14,borderRadius:12,background:'#ecfdf5',color:'#166534',marginBottom:18}}><CheckCircle2 size={17} style={{display:'inline',verticalAlign:'middle',marginRight:7}}/>Your enquiry is ready in WhatsApp.</div>}<form onSubmit={submit}><div className="form-grid"><div className="field"><label htmlFor="name">Name / Company</label><input id="name" name="name" required placeholder="Your name or company"/></div><div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" required placeholder="+27 ..."/></div><div className="field full"><label htmlFor="service">Service required</label><select id="service" name="service" defaultValue={services[0].title}>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></div><div className="field full"><label htmlFor="message">Project details</label><textarea id="message" name="message" rows={6} required placeholder="Tell us what you need, where the work is located and any useful dates or quantities."></textarea></div></div><button className="btn btn-dark" style={{width:'100%',marginTop:18}} type="submit">Send enquiry via WhatsApp <Send size={17}/></button></form></div></div></section>
  </main>;
}
