import type { Metadata } from "next";
import PropertyDetails from "../../pages/PropertyDetails";
import { featuredProperty } from "../../lib/data";
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;if(slug===featuredProperty.id)return {title:"4 Bedroom House for Sale at Old Krapa",description:"Four-bedroom Livemas listing at Old Krapa, Ejisu, with two single-room self-contained extensions. GH₵550,000 negotiable."};return {title:"Property details",description:"Property details from Livemas Properties.",robots:{index:false,follow:false}}}
export function generateStaticParams(){return [{slug:featuredProperty.id}]}
export default async function PropertyPage({params}:Props){const {slug}=await params;return <PropertyDetails slug={slug}/>}
