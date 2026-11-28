"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
export function QuickRevisionLauncher(){const path=usePathname();if(["/admin","/sign-in","/sign-up","/practice","/assessments/","/last-minute-revision"].some(p=>path.startsWith(p)))return null;
 return <Link className="quick-revision-launcher" href="/last-minute-revision" prefetch={false}><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3M18 6l2-2"/></svg><span><strong>Last 30 min revision</strong><small>10 high-yield interview Q&As</small></span><span aria-hidden="true" className="quick-arrow">↗</span></Link>
}
