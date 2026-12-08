import type { Metadata } from 'next';
import type { ReactNode } from 'react';
export const metadata: Metadata = {title:'Sandesh Bohara | Across the Code-Verse',description:'Software developer and AI/ML researcher. Explore projects, speech AI research and experience in an interactive comic portfolio.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="/site.css" /></head><body>{children}</body></html>}
