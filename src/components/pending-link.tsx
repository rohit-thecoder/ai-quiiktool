"use client";
import Link,{useLinkStatus} from "next/link";
import {useState,type ComponentProps} from "react";
function Pending(){const {pending}=useLinkStatus();return pending?<span className="mini-spinner" role="status" aria-label="Loading"/>:null}
export function PendingLink({children,prefetch,onMouseEnter,onFocus,...props}:ComponentProps<typeof Link>){const [intent,setIntent]=useState(false);const href=typeof props.href==="string"?props.href:"";const publicRoute=href==="/"||href==="/learn"||href.startsWith("/learn/")||href==="/roadmap"||href==="/revision"||href==="/assessments";const warm=publicRoute&&prefetch===false&&intent;return <Link {...props} prefetch={warm?null:prefetch} onMouseEnter={e=>{if(publicRoute&&prefetch===false)setIntent(true);onMouseEnter?.(e)}} onFocus={e=>{if(publicRoute&&prefetch===false)setIntent(true);onFocus?.(e)}}>{children}<Pending/></Link>}
