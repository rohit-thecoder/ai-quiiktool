import "server-only";
import {topics,type Topic} from "@/lib/curriculum";
import manual from "@/content/mcqs.json";
const authored:Record<string,{prompt:string;answer:string;distractors:string[];explanation:string}[]>=manual;
export type QuizQuestion={id:string;prompt:string;options:string[];correct:number;explanation:string;topic:string};
function hash(s:string){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function order<T>(items:T[],seed:string){return items.map(item=>({item,key:hash(seed+JSON.stringify(item))})).sort((a,b)=>a.key-b.key).map(x=>x.item)}
export function topicQuiz(t:Topic):QuizQuestion[]{return t.cards.flatMap((c,i)=>{
 const other=order(t.cards.filter((_,j)=>j!==i),t.slug+i).slice(0,3);
 const create=(suffix:string,prompt:string,answer:string,distractors:string[])=>{const id=t.slug+"-"+i+"-"+suffix;const options=order([answer,...distractors],id);return {id,prompt,options,correct:options.indexOf(answer),explanation:c.answer+" Example: "+c.scenario,topic:t.slug}};
 return [create("concept",c.question,c.answer,other.map(x=>x.answer)),create("application","Which concept best fits this situation? "+c.scenario,c.term,other.map(x=>x.term))];
})}
function authoredQuiz(t:Topic):QuizQuestion[]{return (authored[t.slug]||[]).map((q,i)=>{const id=t.slug+"-manual-"+i;const options=order([q.answer,...q.distractors],id);return {id,prompt:q.prompt,options,correct:options.indexOf(q.answer),explanation:q.explanation,topic:t.slug}})}
export function practiceQuiz(t:Topic){const curated=authoredQuiz(t);return [...curated,...topicQuiz(t).filter(q=>q.id.endsWith("-application"))].slice(0,10)}
export function quizBySlug(slug:string){if(slug.startsWith("practice-")){const t=topics.find(t=>t.slug===slug.slice(9));return t?practiceQuiz(t):[]}if(slug==="mixed")return order(topics.flatMap(t=>[...authoredQuiz(t),...topicQuiz(t)]),"mixed-v2").slice(0,25);if(slug.startsWith("module-")){const lessons=topics.filter(t=>t.module===slug.slice(7));const banks=lessons.map(t=>[...authoredQuiz(t),...order(topicQuiz(t),slug+t.slug)]);const out:QuizQuestion[]=[];for(let i=0;i<Math.max(0,...banks.map(b=>b.length))&&out.length<25;i++)for(const b of banks)if(b[i]&&out.length<25)out.push(b[i]);return out}return []}
const quizCache=new Map<string,QuizQuestion[]>();
export function cachedQuiz(slug:string){const known=quizCache.get(slug);if(known)return known;const quiz=quizBySlug(slug);if(quiz.length)quizCache.set(slug,quiz);return quiz}
export function publicQuiz(slug:string){return cachedQuiz(slug).map(({id,prompt,options})=>({id,prompt,options}))}
export function previewQuiz(t:Topic){return practiceQuiz(t).slice(0,3).map(({id,prompt,options})=>({id,prompt,options}))}

export function gradeQuiz(qs:QuizQuestion[],answers:Record<string,number>){
 if(!qs.length||Object.keys(answers).length!==qs.length||qs.some(q=>!Object.hasOwn(answers,q.id)||!Number.isInteger(answers[q.id])||answers[q.id]<0||answers[q.id]>=q.options.length))return null;
 const review=qs.map(q=>({id:q.id,topic:q.topic,prompt:q.prompt,selected:answers[q.id],correct:q.correct,options:q.options,explanation:q.explanation}));
 const correct=review.filter(q=>q.selected===q.correct).length;return {score:Math.round(correct*100/qs.length),correct,total:qs.length,review};
}
