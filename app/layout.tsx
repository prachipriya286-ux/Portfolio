import type { Metadata } from 'next';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/caveat/400.css';
import '@fontsource/caveat/700.css';
import './globals.css';
export const metadata: Metadata = {title:'Prachi Priya — Founder’s Office: Strategy, Operations, Growth & AI',description:'Founder’s Office operator across strategy, operations, growth, product and AI automation. See my work at Chalak Ride and AthenaPrep.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
