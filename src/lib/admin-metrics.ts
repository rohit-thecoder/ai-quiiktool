import "server-only";
import {adminDb} from "./server-db";
import {clerkClient} from "@clerk/nextjs/server";
import {requireAdmin} from "./admin-access";
import {databaseFailure} from "./db-errors";
export type Attempt={id:string;user_id:string;topic_slug:string;score:number;correct:number;total:number;created_at:string};
export type Progress={topic_slug:string;completed:boolean;bookmarked:boolean;updated_at:string};
const fields="id,user_id,topic_slug,score,correct,total,created_at";
export async function adminOverview(query:string,page:number){
 await requireAdmin();
 const since=new Date(Date.now()-7*86400000).toISOString();
 const today=new Date();today.setUTCHours(0,0,0,0);
 const clerk=async()=>{const client=await clerkClient();const [directory,newest,active]=await Promise.all([client.users.getUserList({limit:25,offset:(page-1)*25,query:query||undefined,orderBy:"-created_at"}),client.users.getUserList({limit:500,orderBy:"-created_at"}),client.users.getUserList({limit:500,orderBy:"-last_active_at"})]);const newToday=newest.data.filter(u=>u.createdAt>=today.getTime()).length;const active7=active.data.filter(u=>(u.lastActiveAt||0)>=Date.parse(since)).length;return {total:newest.totalCount,matching:directory.totalCount,users:directory.data.map(u=>({id:u.id,name:[u.firstName,u.lastName].filter(Boolean).join(" ")||u.username||"Unnamed user",email:u.emailAddresses.find(e=>e.id===u.primaryEmailAddressId)?.emailAddress||"—",createdAt:u.createdAt,lastActiveAt:u.lastActiveAt,lastSignInAt:u.lastSignInAt})),newToday,active7,newLimited:newToday===500&&newest.totalCount>500,activeLimited:active7===500&&active.totalCount>500}};
 const dbStats=async()=>{try{const db=adminDb();const [tests,practice,completed,bookmarks,recent]=await Promise.all([db.from("test_attempts").select("id",{count:"exact",head:true}).not("topic_slug","like","practice-%"),db.from("test_attempts").select("id",{count:"exact",head:true}).like("topic_slug","practice-%"),db.from("study_progress").select("topic_slug",{count:"exact",head:true}).eq("completed",true),db.from("study_progress").select("topic_slug",{count:"exact",head:true}).eq("bookmarked",true),db.from("test_attempts").select(fields).order("created_at",{ascending:false}).limit(500)]);for(const r of [tests,practice,completed,bookmarks,recent])if(r.error)throw r.error;return {tests:tests.count,practice:practice.count,completed:completed.count,bookmarks:bookmarks.count,recent:(recent.data||[]) as Attempt[]}}catch(e){throw Error(databaseFailure(e,"admin.overview").code)}};
 const [users,stats]=await Promise.allSettled([clerk(),dbStats()]);
 return {users:users.status==="fulfilled"?users.value:null,stats:stats.status==="fulfilled"?stats.value:null,dbError:stats.status==="rejected"&&stats.reason instanceof Error?stats.reason.message:""};
}
export async function adminUserActivity(id:string){
 await requireAdmin();
 if(!/^user_[A-Za-z0-9]{1,100}$/.test(id))return null;
 const client=await clerkClient();const user=await client.users.getUser(id);const db=adminDb();
 const [a,p]=await Promise.all([db.from("test_attempts").select(fields,{count:"exact"}).eq("user_id",id).order("created_at",{ascending:false}).limit(100),db.from("study_progress").select("topic_slug,completed,bookmarked,updated_at").eq("user_id",id).order("updated_at",{ascending:false}).limit(100)]);
 if(a.error||p.error)throw a.error||p.error;
 return {name:[user.firstName,user.lastName].filter(Boolean).join(" ")||user.username||"User",id,attempts:(a.data||[]) as Attempt[],attemptCount:a.count,progress:(p.data||[]) as Progress[]};
}
