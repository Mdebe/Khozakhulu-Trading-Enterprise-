'use client';
import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const links = [
  ['About', '/about'], ['Services', '/services'], ['Why Us', '/why-us'], ['Contact', '/contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container header-inner">
      <a href="/" className="brand" onClick={() => setOpen(false)}>
        <img src="/logo.png" alt="Khozakhulu Trading Enterprise" />
        <span><b>KHOZAKHULU</b><small>TRADING ENTERPRISE</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        <a className="btn btn-dark nav-cta" href="/contact">Request a Quote <ArrowRight size={16}/></a>
      </nav>
      <button className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="btn btn-dark" href="/contact" onClick={() => setOpen(false)}>Request a Quote</a>
    </nav>}
  </header>;
}
