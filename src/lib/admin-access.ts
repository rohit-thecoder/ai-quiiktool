import "server-only";
import {session} from "./server-db";
import {notFound,redirect} from "next/navigation";
export function isAdminId(userId:string|null|undefined){return Boolean(userId&& (process.env.ADMIN_USER_IDS||"").split(",").map(x=>x.trim()).filter(x=>/^user_[A-Za-z0-9]+$/.test(x)).includes(userId))}
export async function requireAdmin(){const a=await session();if(!a)redirect("/sign-in?redirect_url=%2Fadmin");if(!isAdminId(a.userId))notFound();return a}
