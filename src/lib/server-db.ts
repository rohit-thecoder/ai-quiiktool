import "server-only";
import {createClient,type SupabaseClient} from "@supabase/supabase-js";
import {auth} from "@clerk/nextjs/server";
import {authEnabled} from "@/lib/site";
import {redirect} from "next/navigation";
export async function session(){if(!authEnabled)return null;const a=await auth();return a.userId?a:null}
export async function requireUser(path:string){const a=await session();if(!a)redirect("/sign-in?redirect_url="+encodeURIComponent(path));return a}
export class DatabaseConfigError extends Error{constructor(public code:string){super(code);this.name="DatabaseConfigError"}}
let client:SupabaseClient|undefined;
export function adminDb(){
 if(client)return client;
 const url=(process.env.NEXT_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL||"").trim().replace(/\/$/,"");
 const secret=(process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"").trim();
 if(!url||!secret)throw new DatabaseConfigError("DB_CONFIG_MISSING");
 try{const u=new URL(url);if(!["https:","http:"].includes(u.protocol)||u.pathname!=="/"||u.username||u.password||u.search||u.hash)throw Error()}catch{throw new DatabaseConfigError("DB_URL_INVALID")}
 if(secret.startsWith("sb_publishable_"))throw new DatabaseConfigError("DB_SECRET_REQUIRED");
 if(!secret.startsWith("sb_secret_")){try{const payload=JSON.parse(Buffer.from(secret.split(".")[1]||"","base64url").toString("utf8"));if(payload.role!=="service_role")throw Error()}catch{throw new DatabaseConfigError("DB_SECRET_REQUIRED")}}
 client=createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store",signal:init?.signal?AbortSignal.any([init.signal,AbortSignal.timeout(12000)]):AbortSignal.timeout(12000)})}});
 return client;
}
// All queries in this repository derive ownership from a verified Clerk session.
// This server-only role bypasses RLS. NEVER expose it to clients or accept a user ID from request bodies.
export async function userDb(){const a=await session();if(!a)throw Error("Sign in required");return {userId:a.userId!,db:adminDb()}}
