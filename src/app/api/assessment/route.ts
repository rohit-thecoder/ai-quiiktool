import {NextResponse} from "next/server";
import {revalidatePath} from "next/cache";
import {z} from "zod";
import {session,adminDb} from "@/lib/server-db";
import {databaseFailure} from "@/lib/db-errors";
import {cachedQuiz} from "@/lib/quiz";
const schema=z.object({attemptId:z.uuid(),slug:z.string().max(100),answers:z.record(z.string(),z.number().int().min(0).max(3))});
const response=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:Request){
 const a=await session();if(!a)return response({error:"Your session ended. Sign in again to submit your saved answers.",code:"SIGN_IN_REQUIRED"},401);
 try{
 let input:unknown;try{input=await req.json()}catch{return response({error:"Invalid request",code:"INVALID_REQUEST"},400)}
 const parsed=schema.safeParse(input);if(!parsed.success)return response({error:"Invalid assessment submission",code:"INVALID_REQUEST"},400);
 const {attemptId,slug,answers}=parsed.data;const qs=cachedQuiz(slug);
 if(!qs.length||Object.keys(answers).length!==qs.length||qs.some(q=>!Object.hasOwn(answers,q.id)))return response({error:"Answer every question before submitting. If the question bank changed, reload this test.",code:"INCOMPLETE_ANSWERS"},400);
 const review=qs.map(q=>({id:q.id,topic:q.topic,prompt:q.prompt,selected:answers[q.id],correct:q.correct,options:q.options,explanation:q.explanation}));const correct=review.filter(q=>q.selected===q.correct).length;const score=Math.round(correct*100/qs.length);
 const db=adminDb();const row={id:attemptId,user_id:a.userId,topic_slug:slug,score,correct,total:qs.length,answers:review};
 const {error}=await db.from("test_attempts").insert(row);
 if(error?.code==="23505"){const {data:old,error:lookup}=await db.from("test_attempts").select("score,correct,total,answers").eq("id",attemptId).eq("user_id",a.userId).eq("topic_slug",slug).maybeSingle();if(lookup)throw lookup;if(!old)return response({error:"Attempt ID conflict. Start a new attempt.",code:"ATTEMPT_CONFLICT"},409);revalidatePath("/dashboard");return response({score:old.score,correct:old.correct,total:old.total,review:old.answers})}
 if(error)throw error;
 revalidatePath("/dashboard");
 return response({score,correct,total:qs.length,review});
 }catch(error){const f=databaseFailure(error,"assessment.save");return response({error:f.message+" Your answers are still available.",code:f.code},f.status)}
}
