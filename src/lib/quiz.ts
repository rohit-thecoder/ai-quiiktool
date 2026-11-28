import "server-only";
import { topics, type Topic } from "@/lib/curriculum";
export type QuizQuestion={id:string;prompt:string;options:string[];correct:number;explanation:string;topic:string};
function hash(s:string){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function order<T>(items:T[],seed:string){return [...items].sort((a,b)=>hash(seed+JSON.stringify(a))-hash(seed+JSON.stringify(b)))}
export function topicQuiz(t:Topic):QuizQuestion[]{return t.cards.flatMap((c,i)=>{
 const other=order(t.cards.filter((_,j)=>j!==i),t.slug+i).slice(0,3);
 const create=(suffix:string,prompt:string,answer:string,distractors:string[])=>{const id=t.slug+"-"+i+"-"+suffix;const options=order([answer,...distractors],id);return {id,prompt,options,correct:options.indexOf(answer),explanation:c.answer+" Example: "+c.scenario,topic:t.slug}};
 return [create("concept","Which explanation best describes "+c.term+"?",c.answer,other.map(x=>x.answer)),create("application","Which concept best matches this scenario? "+c.scenario,c.term,other.map(x=>x.term))];
})}
export function quizBySlug(slug:string){if(slug==="mixed")return order(topics.flatMap(topicQuiz),"mixed-v1").slice(0,40);if(slug.startsWith("module-"))return order(topics.filter(t=>t.module===slug.slice(7)).flatMap(topicQuiz),slug).slice(0,50);const t=topics.find(t=>t.slug===slug);return t?topicQuiz(t):[]}
export function publicQuiz(slug:string){return quizBySlug(slug).map(({id,prompt,options})=>({id,prompt,options}))}
