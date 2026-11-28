"use client";
import Link,{useLinkStatus} from "next/link";
import type {ComponentProps} from "react";
function Pending(){const {pending}=useLinkStatus();return pending?<span className="mini-spinner" role="status" aria-label="Loading"/>:null}
export function PendingLink({children,...props}:ComponentProps<typeof Link>){return <Link {...props}>{children}<Pending/></Link>}
