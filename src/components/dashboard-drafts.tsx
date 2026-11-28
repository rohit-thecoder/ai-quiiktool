"use client";
import {useEffect,useState} from "react";
import {PendingLink as Link} from "./pending-link";
type Meta={slug:string;title:string;href:string;total:number;kind:"practice"|"test"};
type Draft={meta:Meta;count:number};
export function DashboardDrafts({userId,items,savedIds}:{userId:string;items:Meta[];savedIds:string[]}){const [drafts,setDrafts]=useState<Draft[]>([]);
 useEffect(()=>{function read(){const result:Draft[]=[];try{for(const m of items){const key=(m.kind==="practice"?"ai-practice-v1:":"ai-quiz-v2:")+userId+":"+m.slug;const d=JSON.parse(localStorage.getItem(key)||"null");if(!d||savedIds.includes(d.attemptId))continue;const count=Object.values(d.answers||{}).filter(x=>typeof x==="number"&&Number.isInteger(x)&&x>=0&&x<4).length;if(count)result.push({meta:m,count:Math.min(count,m.total)})}}catch{}setDrafts(result)}read();window.addEventListener("focus",read);window.addEventListener("storage",read);return()=>{window.removeEventListener("focus",read);window.removeEventListener("storage",read)}},[userId,items,savedIds]);
 if(!drafts.length)return null;return <section className="panel dashboard-drafts"><h2>Continue on this device</h2><p>These drafts are local and not confirmed in Supabase. Open a completed practice to retry saving, or resume an unfinished assessment.</p>{drafts.map(({meta,count})=><div className="draft-row" key={meta.kind+meta.slug}><div><strong>{meta.title}</strong><small>{meta.kind==="practice"?"Practice":"Assessment"} · {count}/{meta.total} answered · {count===meta.total?"Awaiting sync":"In progress"}</small></div><Link prefetch={false} className="btn outline small" href={meta.href}>{count===meta.total?"Resume & save":"Continue"} ↗</Link></div>)}</section>
}
