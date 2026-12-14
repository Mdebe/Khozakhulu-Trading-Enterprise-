import { ArrowRight } from 'lucide-react';

type Props = { eyebrow: string; title: string; text: string; image: string };
export default function PageHero({ eyebrow, title, text, image }: Props) {
  return <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow yellow">{eyebrow}</div><h1>{title}</h1><p>{text}</p><a className="btn btn-primary" href="/contact">Request a Quote <ArrowRight size={17}/></a></div><div className="page-hero-image"><img src={image} alt=""/></div></div></section>;
}
