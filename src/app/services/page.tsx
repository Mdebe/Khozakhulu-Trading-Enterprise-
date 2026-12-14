import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import QuoteCTA from '@/components/QuoteCTA';
import { services } from '@/components/site-data';

export const metadata = { title: 'Services | Khozakhulu Trading Enterprise', description: 'Construction, sanitation, mobile toilets, industrial cleaning, and supply & delivery services from Khozakhulu Trading Enterprise.' };

export default function ServicesPage() { return <main>
  <PageHero eyebrow="Our services" title="Services that support the work behind every project." text="From construction and sanitation to industrial cleaning and supply logistics, Khozakhulu Trading Enterprise provides practical support across different operating environments." image="/cleaning.jpg"/>
  <section className="section"><div className="container"><div className="section-head"><div className="eyebrow">Core services</div><h2>Built around client and project requirements.</h2><p className="section-intro">The company's service offering is designed to support infrastructure development, property maintenance, industrial operations and sanitation requirements.</p></div><div className="service-grid">{services.map(s => <article className="service-card" key={s.title}><img src={s.image} alt={s.title}/><div className="service-body"><s.icon className="icon-box" size={42}/><h3>{s.title}</h3><p>{s.description}</p><ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul><a className="btn btn-dark" href="/contact">Enquire about this service <ArrowRight size={16}/></a></div></article>)}</div></div></section>
  <section className="section grid-bg"><div className="container split"><div className="copy"><div className="eyebrow">Service coverage</div><h2>Richards Bay and KwaZulu-Natal.</h2><p>Based in Richards Bay within the King Cetshwayo District, Khozakhulu Trading Enterprise operates around Richards Bay and delivers services across the KwaZulu-Natal region.</p><p>Its flexible operating approach allows the business to respond to different requirements across construction, sanitation and industrial environments.</p><a className="btn btn-dark" href="/contact">Discuss your requirements <ArrowRight size={17}/></a></div><div className="image-card"><img src="/sanitation.jpg" alt="Sanitation facilities"/></div></div></section>
  <QuoteCTA/>
</main>; }
