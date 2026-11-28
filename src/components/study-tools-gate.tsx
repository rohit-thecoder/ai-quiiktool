"use client";
import {useAuth} from "@clerk/nextjs";
import {StudyTools} from "./study-tools";
import {PendingLink as Link} from "./pending-link";
function Guest({path}:{path:string}){return <section className="panel study-save"><div><strong>Save this lesson</strong><p>Keep your notes, bookmarks and progress.</p></div><Link className="btn outline small" href={"/sign-in?redirect_url="+encodeURIComponent(path)}>Sign in</Link></section>}
function Connected({slug,path}:{slug:string;path:string}){const {isLoaded,isSignedIn}=useAuth();if(!isLoaded)return null;return isSignedIn?<StudyTools slug={slug}/>:<Guest path={path}/>}
export function StudyToolsGate({enabled,slug,path}:{enabled:boolean;slug:string;path:string}){return enabled?<Connected slug={slug} path={path}/>:<Guest path={path}/>}
