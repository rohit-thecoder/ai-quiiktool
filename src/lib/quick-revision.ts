import "server-only";
import starter from "@/content/quick-revision.json";
import {revisionQuestionsSchema,type RevisionQuestion} from "./quick-revision-schema";
import {adminDb,session} from "./server-db";
import {isAdminId} from "./admin-access";
import {databaseFailure} from "./db-errors";
export const starterQuestions:RevisionQuestion[]=revisionQuestionsSchema.parse(starter);
export type RevisionSet={questions:RevisionQuestion[];updatedAt:string|null;status:"starter"|"published"|"unavailable";error?:string};
export async function loadQuickRevision():Promise<RevisionSet>{
 try{const {data,error}=await adminDb().from("quick_revision").select("questions,updated_at").eq("id",1).maybeSingle();if(error)throw error;
 if(!data)return {questions:starterQuestions,updatedAt:null,status:"starter"};
 const parsed=revisionQuestionsSchema.safeParse(data.questions);if(!parsed.success||typeof data.updated_at!=="string")return {questions:starterQuestions,updatedAt:null,status:"unavailable",error:"REVISION_DATA_INVALID"};
 return {questions:parsed.data,updatedAt:data.updated_at,status:"published"};
 }catch(error){const f=databaseFailure(error,"quick_revision.read");return {questions:starterQuestions,updatedAt:null,status:"unavailable",error:f.code}}
}
export async function publishQuickRevision(questions:RevisionQuestion[],expectedUpdatedAt:string|null){
 const a=await session();if(!a||!isAdminId(a.userId))return {ok:false as const,status:403,code:"ADMIN_REQUIRED",message:"Admin access required."};
 const parsed=revisionQuestionsSchema.safeParse(questions);if(!parsed.success)return {ok:false as const,status:400,code:"INVALID_QUESTIONS",message:"Publish between 1 and 200 unique, complete questions."};
 try{const db=adminDb();const updatedAt=new Date().toISOString();const row={questions:parsed.data,updated_at:updatedAt,updated_by:a.userId};
 const result=expectedUpdatedAt===null?await db.from("quick_revision").insert({id:1,...row}).select("updated_at").single():await db.from("quick_revision").update(row).eq("id",1).eq("updated_at",expectedUpdatedAt).select("updated_at").maybeSingle();
 if(result.error&&result.error.code!=="23505")throw result.error;
 if(result.error?.code==="23505"||!result.data)return {ok:false as const,status:409,code:"REVISION_CONFLICT",message:"Another editor published a new set. Copy your draft if needed, reload and try again."};
 return {ok:true as const,updatedAt:String(result.data.updated_at)};
 }catch(error){const f=databaseFailure(error,"quick_revision.publish");return {ok:false as const,status:f.status,code:f.code,message:f.message}}
}
