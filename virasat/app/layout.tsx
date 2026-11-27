import './style.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'VIRASAT — Rooted in heritage',description:'Creative digital transformation studio. Websites, portfolios, branding and digital growth.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
