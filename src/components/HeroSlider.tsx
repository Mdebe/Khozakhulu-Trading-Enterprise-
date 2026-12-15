'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const slides = [
  {
    image: '/hero-banner.webp',
    alt: 'Khozakhulu Trading Enterprise mobile toilet facilities',
    eyebrow: 'Construction • Sanitation • Supply & Delivery',
    title: <>Building <span>brilliance.</span><br />Supplying solutions.</>,
    text: 'Dependable construction, sanitation, industrial cleaning and supply solutions from Richards Bay across KwaZulu-Natal.',
  },
  {
    image: '/construction.jpg',
    alt: 'Construction work and infrastructure services',
    eyebrow: 'Construction & General Building',
    title: <>Built for <span>quality.</span><br />Delivered with care.</>,
    text: 'Practical construction and general building support for residential, commercial and infrastructure requirements.',
  },
  {
    image: '/sanitation.jpg',
    alt: 'Khozakhulu sanitation services',
    eyebrow: 'Sanitation & Mobile Toilets',
    title: <>Clean spaces.<br /><span>Reliable sanitation.</span></>,
    text: 'Sanitation solutions and mobile toilet facilities for events, industrial operations and temporary project requirements.',
  },
  {
    image: '/cleaning.jpg',
    alt: 'Industrial cleaning services',
    eyebrow: 'Industrial Cleaning',
    title: <>Cleaning with<br /><span>precision.</span></>,
    text: 'Professional industrial cleaning support designed to maintain clean, hygienic and organised operational environments.',
  },
  {
    image: '/delivery.jpg',
    alt: 'Supply and delivery services',
    eyebrow: 'Supply & Delivery',
    title: <>Supplying<br /><span>solutions.</span></>,
    text: 'Dependable sourcing, coordination and timely delivery aligned with client and project requirements.',
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (direction: number) => {
    setActive((current) => (current + direction + slides.length) % slides.length);
  };

  const slide = slides[active];

  return (
    <section className="hero" aria-label="Khozakhulu featured services">
      <div className="hero-slider" aria-live="polite">
        <div className="hero-slider-media" key={slide.image}>
          <img src={slide.image} alt={slide.alt} />
          <div className="hero-slider-overlay" />
        </div>

        <div className="container hero-slider-content">
          <div className="hero-copy">
            <div className="eyebrow yellow">{slide.eyebrow}</div>
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
          </div>
        </div>

        <div className="container hero-slider-controls">
          <button type="button" className="slider-arrow" onClick={() => go(-1)} aria-label="Previous slide">
            <ChevronLeft size={21} />
          </button>
          <button type="button" className="slider-arrow" onClick={() => go(1)} aria-label="Next slide">
            <ChevronRight size={21} />
          </button>
          <button
            type="button"
            className="slider-play"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? 'Play' : 'Pause'}
          </button>
          <div className="slider-dots" role="tablist" aria-label="Choose hero slide">
            {slides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                className={`slider-dot ${index === active ? 'active' : ''}`}
                onClick={() => setActive(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-selected={index === active}
                role="tab"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
