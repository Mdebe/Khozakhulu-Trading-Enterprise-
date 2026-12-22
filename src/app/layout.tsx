import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'Khozakhulu Trading Enterprise | Construction, Sanitation & Supply',
  description: 'Khozakhulu Trading Enterprise provides construction, general building, sanitation, mobile toilets, industrial cleaning, and supply & delivery services in Richards Bay and KwaZulu-Natal.',
  keywords: ['Khozakhulu Trading Enterprise', 'construction Richards Bay', 'mobile toilets Richards Bay', 'industrial cleaning KZN', 'supply and delivery Richards Bay'],
  openGraph: { title: 'Khozakhulu Trading Enterprise', description: 'Construction • Sanitation • Supply & Delivery', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header/>{children}<Footer/><Analytics /></body></html>;
}
