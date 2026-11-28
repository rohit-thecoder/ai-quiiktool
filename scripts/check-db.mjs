// Read-only connectivity checks. Never print keys, records, or raw error bodies.
import {existsSync} from "node:fs";
import {createClient} from "@supabase/supabase-js";
if(typeof process.loadEnvFile==="function"&&existsSync(".env.local"))process.loadEnvFile(".env.local");
const url=(process.env.NEXT_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL||"").trim();
const key=(process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"").trim();
if(!url||!key){console.error("FAIL DB_CONFIG_MISSING: set project URL and server-only secret key.");process.exit(1)}
let role="";try{role=JSON.parse(Buffer.from(key.split(".")[1]||"","base64url").toString()).role}catch{}
if(!key.startsWith("sb_secret_")&&role!=="service_role"){console.error("FAIL DB_SECRET_REQUIRED: use sb_secret_ or legacy service_role key, never publishable/anon.");process.exit(1)}
try{const parsed=new URL(url);if(parsed.pathname!=="/"||!["http:","https:"].includes(parsed.protocol)||parsed.search||parsed.hash)throw Error()}catch{console.error("FAIL DB_URL_INVALID: use the project base URL, not /rest/v1 or dashboard URL.");process.exit(1)}
const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,signal:AbortSignal.timeout(12000)})}});
const revision=process.argv.includes("--revision");
const tables=["test_attempts","study_progress",...(revision?["quick_revision"]:[])];
const checks=await Promise.allSettled([db.from("test_attempts").select("id,user_id,topic_slug,score,correct,total,answers,created_at").limit(1),db.from("study_progress").select("user_id,topic_slug,completed,bookmarked,note,updated_at").limit(1),...(revision?[db.from("quick_revision").select("id,questions,updated_at").limit(1)]:[])]);
let failed=false;for(let i=0;i<checks.length;i++){const name=tables[i],r=checks[i];if(r.status==="fulfilled"&&!r.value.error){console.log("PASS "+name+": schema readable");continue}failed=true;const error=r.status==="fulfilled"?r.value.error:r.reason;const code=r.status==="fulfilled"&&[401,403].includes(r.value.status)?"DB_AUTH_FAILED":typeof error?.code==="string"&&/^[A-Z0-9_]{1,35}$/.test(error.code)?error.code:"CONNECTION_ERROR";console.error("FAIL "+name+": "+code)}
console.log(failed?"Check keys, project URL, Data API, and migrations 001/002 (and 003 for revision).":"Read checks passed. Submit a test through the website to verify writes and user isolation.");
if(failed)process.exitCode=1;
