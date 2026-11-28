import "server-only";
import {createClient} from "@supabase/supabase-js";
import {auth} from "@clerk/nextjs/server";
import {authEnabled} from "@/lib/site";
import {redirect} from "next/navigation";
export async function session(){if(!authEnabled)return null;const a=await auth();return a.userId?a:null}
export async function requireUser(path:string){const a=await session();if(!a)redirect("/sign-in?redirect_url="+encodeURIComponent(path));return a}
export function adminDb(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const secret=process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!secret)throw Error("Database server credentials are not configured");return createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false}})}
export async function userDb(){const a=await session();if(!a)throw Error("Sign in required");const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!key)throw Error("Database client credentials are not configured");return {userId:a.userId!,db:createClient(url,key,{accessToken:async()=>await a.getToken()})}}
