import {NextResponse} from "next/server";import {z} from "zod";import {session,adminDb} from "@/lib/server-db";import {quizBySlug} from "@/lib/quiz";
const schema=z.object({attemptId:z.uuid(),slug:z.string().max(100),answers:z.record(z.string(),z.number().int().min(0).max(3))});
export async function POST(req:Request){const a=await session();if(!a)return NextResponse.json({error:"Sign in required"},{status:401});try{
 const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Invalid assessment submission"},{status:400});
 const {attemptId,slug,answers}=parsed.data;const qs=quizBySlug(slug);if(!qs.length||Object.keys(answers).length!==qs.length||qs.some(q=>!Object.hasOwn(answers,q.id)))return NextResponse.json({error:"Answer every question before submitting"},{status:400});
 const review=qs.map(q=>({id:q.id,topic:q.topic,prompt:q.prompt,selected:answers[q.id],correct:q.correct,options:q.options,explanation:q.explanation}));const correct=review.filter(q=>q.selected===q.correct).length;const score=Math.round(correct*100/qs.length);
 const db=adminDb();const row={id:attemptId,user_id:a.userId,topic_slug:slug,score,correct,total:qs.length,answers:review};
 const {error}=await db.from("test_attempts").insert(row);
 if(error?.code==="23505"){const {data:old,error:lookup}=await db.from("test_attempts").select("*").eq("id",attemptId).eq("user_id",a.userId).eq("topic_slug",slug).maybeSingle();if(lookup||!old)return NextResponse.json({error:"Attempt ID conflict"},{status:409});return NextResponse.json({score:old.score,correct:old.correct,total:old.total,review:old.answers})}
 if(error?.code==="P0001"&&error.message==="assessment_rate_limit")return NextResponse.json({error:"You have reached the hourly assessment submission limit. Please try again later."},{status:429});if(error)throw error;return NextResponse.json({score,correct,total:qs.length,review});
 }catch{return NextResponse.json({error:"Could not save your attempt. Your answers are still available; please retry."},{status:503})}}
