import {verifyWebhook} from "@clerk/nextjs/webhooks";
import {NextResponse,type NextRequest} from "next/server";
import {adminDb} from "@/lib/server-db";
export async function POST(req:NextRequest){
 if(!process.env.CLERK_WEBHOOK_SIGNING_SECRET)return NextResponse.json({error:"Webhook not configured"},{status:503});
 let event;try{event=await verifyWebhook(req)}catch{return NextResponse.json({error:"Invalid signature"},{status:400})}
 if(event.type!=="user.deleted"||!event.data.id)return NextResponse.json({ok:true});
 try{const {error}=await adminDb().rpc("reset_learning_data",{p_user_id:event.data.id});if(error)throw error;return NextResponse.json({ok:true})}catch{return NextResponse.json({error:"Cleanup failed; retry required"},{status:503})}
}
