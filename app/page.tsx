import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Script from 'next/script';
import HeroScene from './hero-scene';
export default function Page(){const content=readFileSync(join(process.cwd(),'public','body.html'),'utf8');return <><div dangerouslySetInnerHTML={{__html:content}}/><HeroScene/><Script src="/site.js" strategy="afterInteractive"/></>}
