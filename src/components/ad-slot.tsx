"use client";
import { useEffect,useRef } from "react";
import Script from "next/script";
import { useConsent } from "./consent";
declare global {interface Window {adsbygoogle?:unknown[]}}
const client=process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID||"";
const slots={horizontal:process.env.NEXT_PUBLIC_ADSENSE_HORIZONTAL_SLOT,article:process.env.NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT,sidebar:process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR_SLOT};
function AdUnit({slot}:{slot:string}){const sent=useRef(false);useEffect(()=>{if(!sent.current){sent.current=true;try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{}}},[]);return <ins className="adsbygoogle" style={{display:"block"}} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true"/>}
export function AdSlot({placement="horizontal"}:{placement?:keyof typeof slots}){const consent=useConsent();const slot=slots[placement];if(process.env.NEXT_PUBLIC_ADSENSE_ENABLED!=="true"||!/^ca-pub-\d+$/.test(client)||!slot||!/^\d+$/.test(slot)||consent!=="allow")return null;return <aside className={"adslot "+placement} aria-label="Advertisement"><span>Advertisement</span><Script id="adsense" async strategy="afterInteractive" crossOrigin="anonymous" src={"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+client}/><AdUnit slot={slot}/></aside>}
