import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Header, Footer } from "@/components/shell";
import { authEnabled,siteUrl } from "@/lib/site";
import { Consent } from "@/components/consent";
import {QuickRevisionLauncher} from "@/components/quick-revision-launcher";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./premium.css";
import "./studio.css";
import "./polish.css";
import "./feedback.css";
import "./quick-revision.css";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:"AI Engineer Interview Preparation | AI QuiikTool",template:"%s | AI QuiikTool"},description:"Prepare for AI and machine learning interviews with free interview answers, interactive diagrams, practical examples and topic assessments.",applicationName:"AI QuiikTool",openGraph:{type:"website",siteName:"AI QuiikTool",title:"AI Engineer Interview Preparation",description:"Learn AI concepts. Practice interview answers. Measure your understanding.",url:siteUrl},twitter:{card:"summary",title:"AI QuiikTool"},verification:{google:process.env.GOOGLE_SITE_VERIFICATION}};
export default function RootLayout({children}:{children:React.ReactNode}){
 const body=<><a className="skip" href="#main">Skip to content</a><Header authEnabled={authEnabled}/><main id="main">{children}</main><Footer/><Consent/><QuickRevisionLauncher/></>;
 return <html lang="en"><body>{authEnabled?<ClerkProvider appearance={{variables:{colorPrimary:"#245bdb",borderRadius:"0.75rem"}}}>{body}</ClerkProvider>:body}</body></html>
}
