"use client";
import dynamic from "next/dynamic";
export type LabSpec={kind:string;title:string;terms:string[];specific:boolean};
function LabLoading(){return <div className="inline-lab lab-loading" role="status"><span className="mini-spinner"/> Loading interactive example…</div>}
const Visual=dynamic(()=>import("./visual").then(m=>m.Visual),{ssr:false,loading:LabLoading});
const InlineLab=dynamic(()=>import("./inline-lab").then(m=>m.InlineLab),{ssr:false,loading:LabLoading});
export function QuestionLab({spec}:{spec:LabSpec}){return spec.specific?<InlineLab kind={spec.kind}/>:<Visual kind={spec.kind} title={spec.title} terms={spec.terms}/>}
