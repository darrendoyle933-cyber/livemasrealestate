import Link from "next/link";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
export default function NotFound(){return <><SiteHeader/><main className="section"><div className="container empty"><h1>Page not found</h1><p>The page may have moved. Return to Livemas Properties to continue.</p><Link className="button button-primary" href="/">Back to the homepage</Link></div></main><SiteFooter/></>}
