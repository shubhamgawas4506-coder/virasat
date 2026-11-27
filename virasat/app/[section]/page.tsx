import Studio from '../studio';
import {notFound} from 'next/navigation';
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!['work','services','pricing','about','contact','privacy','terms'].includes(section))notFound();return <Studio section={section}/>}
