import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, Truck, Wrench, Sparkles } from 'lucide-react';
import { services, values, phonePrimary, whatsapp } from '@/components/site-data';
import HeroSlider from '@/components/HeroSlider';

const icons = [Wrench, ShieldCheck, Sparkles, Truck];

export default function Home() {
  return <main>
    <HeroSlider />

    <section className="banner-strip">
      <div className="container banner-frame"><img src="/hero-banner.webp" alt="Khozakhulu Trading Enterprise promotional banner"/></div>
    </section>

    <section className="section grid-bg"><div className="container split">
      <div className="image-card"><img src="/sanitation.jpg" alt="Khozakhulu sanitation service"/></div>
      <div className="copy"><div className="eyebrow">About Khozakhulu</div><h2>Built around dependable service.</h2><p>Established in 2024, Khozakhulu Trading Enterprise specialises in construction, general building, sanitation, supply and delivery, and industrial cleaning services.</p><p>The company focuses on professionalism, reliability, quality workmanship, customer satisfaction, safety and efficient service delivery.</p><a className="btn btn-dark" href="/about">Discover our company <ArrowRight size={17}/></a></div>
    </div></section>

    <section className="section"><div className="container"><div className="section-head"><div className="eyebrow">What we do</div><h2>Practical services for real project requirements.</h2><p className="section-intro">Construction, sanitation, industrial cleaning and supply & delivery — presented with the same bold black-and-yellow identity as the company's new brand banner.</p></div>
      <div className="service-grid">{services.map((s,i)=>{const Icon=icons[i];return <article className="service-card" key={s.title}><img src={s.image} alt={s.title}/><div className="service-body"><Icon className="icon-box" size={42}/><h3>{s.title}</h3><p>{s.short}</p><a href="/services" className="btn btn-dark" style={{marginTop:12}}>Explore service <ArrowRight size={16}/></a></div></article>})}</div>
    </div></section>

    <section className="section dark-section"><div className="container"><div className="section-head"><div className="eyebrow yellow">Why Khozakhulu</div><h2>Professional standards. Reliable delivery. Strong client focus.</h2></div><div className="values-grid">{values.map(([title,desc])=><div className="value" key={title}><strong>{title}</strong><p>{desc}</p></div>)}</div><div style={{marginTop:35}}><a className="btn btn-primary" href="/why-us">Why choose us <ArrowRight size={17}/></a></div></div></section>

    <section className="section"><div className="container"><div className="cta-panel"><div><div className="eyebrow yellow">Ready to talk?</div><h2>Let's discuss your next project.</h2><p>Request a quote for construction, sanitation, industrial cleaning, mobile toilets, or supply and delivery.</p></div><a className="btn btn-primary" href={`https://wa.me/${whatsapp}?text=Hello%20Khozakhulu%20Trading%20Enterprise%2C%20I%20would%20like%20to%20request%20a%20quote.`} target="_blank" rel="noreferrer">WhatsApp us <ArrowRight size={17}/></a></div></div></section>
  </main>;
}
