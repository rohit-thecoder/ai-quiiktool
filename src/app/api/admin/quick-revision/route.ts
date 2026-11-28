import {NextResponse} from "next/server";
import {revalidatePath} from "next/cache";
import {session} from "@/lib/server-db";
import {isAdminId} from "@/lib/admin-access";
import {revisionPublishSchema} from "@/lib/quick-revision-schema";
import {publishQuickRevision} from "@/lib/quick-revision";
const reply=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
export async function PUT(req:Request){
 const a=await session();if(!a)return reply({error:"Sign in required.",code:"SIGN_IN_REQUIRED"},401);if(!isAdminId(a.userId))return reply({error:"Admin access required.",code:"ADMIN_REQUIRED"},403);
 if(req.headers.get("sec-fetch-site")==="cross-site"||!req.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return reply({error:"Invalid request.",code:"INVALID_REQUEST"},400);
 if(Number(req.headers.get("content-length")||0)>3500000)return reply({error:"Request too large.",code:"INVALID_REQUEST"},413);
 let input:unknown;try{const raw=await req.text();if(new TextEncoder().encode(raw).byteLength>3500000)return reply({error:"Request too large.",code:"INVALID_REQUEST"},413);input=JSON.parse(raw)}catch{return reply({error:"Invalid JSON.",code:"INVALID_REQUEST"},400)}
 const parsed=revisionPublishSchema.safeParse(input);if(!parsed.success)return reply({error:"Check question, topic and answer lengths. Publish between 1 and 200 unique questions.",code:"INVALID_QUESTIONS"},400);
 const result=await publishQuickRevision(parsed.data.questions,parsed.data.expectedUpdatedAt);
 if(!result.ok)return reply({error:result.message,code:result.code},result.status);
 revalidatePath("/last-minute-revision");revalidatePath("/admin/quick-revision");
 return reply({ok:true,updatedAt:result.updatedAt});
}
