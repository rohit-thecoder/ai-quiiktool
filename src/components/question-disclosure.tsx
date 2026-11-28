"use client";
import {useState} from "react";
import {useStudy} from "./study-context";
import {QuestionLab,type LabSpec} from "./question-lab";
export function QuestionDisclosure({index,heading,children,lab}:{index:number;heading:React.ReactNode;children:React.ReactNode;lab?:LabSpec}){const [open,setOpen]=useState(false);const {active,focus}=useStudy();return <details className={"qa-card "+(active===index?"is-current":"")} id={"question-"+(index+1)} onToggle={e=>{const opened=e.currentTarget.open;setOpen(opened);if(opened)focus(index)}}><summary>{heading}<span className="qa-action"><span>Answer</span><span className="qa-chevron" aria-hidden>+</span></span></summary><div className="qa-body">{children}{open&&lab&&<QuestionLab spec={lab}/>}</div></details>}
