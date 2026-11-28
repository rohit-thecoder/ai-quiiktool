import {notFound} from "next/navigation";
import {topicBySlug,lessonPath} from "@/lib/curriculum";
import {practiceQuiz} from "@/lib/quiz";
import {requireUser} from "@/lib/server-db";
import {Practice} from "@/components/practice";
export const dynamic="force-dynamic";export const metadata={title:"Subtopic practice",robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=topicBySlug(slug);if(!t)notFound();const a=await requireUser("/practice/"+slug);return <div className="wrap section narrow"><span className="eyebrow">UNGRADED PRACTICE · 10 QUESTIONS</span><h1>{t.title}</h1><p className="lead">Check your understanding with immediate explanations before moving to the next subtopic.</p><Practice key={a.userId+":"+slug} slug={slug} userId={a.userId!} questions={practiceQuiz(t)} lesson={lessonPath(t)} module={t.module}/></div>}
