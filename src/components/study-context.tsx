"use client";
import {createContext,useContext,useEffect,useState,useCallback} from "react";
type State={active:number|null;seen:number[];select:(index:number)=>void;focus:(index:number)=>void};
const Context=createContext<State>({active:null,seen:[],select:()=>{},focus:()=>{}});
export function StudyContext({slug,initial=null,children}:{slug:string;initial?:number|null;children:React.ReactNode}){const [active,setActive]=useState<number|null>(initial);const [seen,setSeen]=useState<number[]>([]);const key="ai-reading-v1:"+slug;
useEffect(()=>{try{const a=JSON.parse(localStorage.getItem(key)||"[]");setSeen(Array.isArray(a)?a.filter(x=>Number.isInteger(x)&&x>=0):[])}catch{setSeen([])}setActive(initial)},[key,initial]);
const focus=useCallback((i:number)=>{setActive(i);setSeen(old=>{const next=old.includes(i)?old:[...old,i];try{localStorage.setItem(key,JSON.stringify(next))}catch{}return next})},[key]);
const select=useCallback((i:number)=>{window.dispatchEvent(new Event("ai-study-jump"));requestAnimationFrame(()=>requestAnimationFrame(()=>{const detail=document.getElementById("question-"+(i+1));if(detail instanceof HTMLDetailsElement){detail.open=true;focus(i);detail.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}}))},[focus]);
return <Context.Provider value={{active,seen,select,focus}}>{children}</Context.Provider>}
export const useStudy=()=>useContext(Context);
