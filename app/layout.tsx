import type { Metadata } from 'next';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/caveat/400.css';
import '@fontsource/caveat/700.css';
import './globals.css';
export const metadata: Metadata = {title:'Prachi Priya — Founder’s Office, Product, Growth & Strategy',description:'A zero-to-one builder connecting product thinking, growth and operations. Explore AthenaPrep, KartCompare, Bloom and my work at Chalak Ride.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
