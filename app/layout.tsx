import type { Metadata } from 'next';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/caveat/400.css';
import '@fontsource/caveat/700.css';
import './globals.css';
export const metadata: Metadata = {title:'Prachi Priya — The Business Generalist | Founder’s Office',description:'0→1 builder and 1→100 scaler. A cross-functional operator who builds ventures, executes founder-led initiatives, develops digital products and drives business growth.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
