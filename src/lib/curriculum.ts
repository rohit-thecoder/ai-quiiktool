import data from "@/content/curriculum.json";
export type Card = {term:string;answer:string;scenario:string;question:string;difficulty:string;priority:string;detail?:string};
export type Topic = {module:string;moduleName:string;moduleDesc:string;slug:string;title:string;description:string;example:string;source:string;visual:string;cards:Card[]};
export const topics:Topic[]=data;
export const modules=Array.from(new Set(topics.map(t=>t.module))).map(slug=>{const items=topics.filter(t=>t.module===slug);return {slug,title:items[0].moduleName,description:items[0].moduleDesc,topics:items}});
export const topicBySlug=(slug:string)=>topics.find(t=>t.slug===slug);
export const moduleBySlug=(slug:string)=>modules.find(m=>m.slug===slug);
export {lessonPath,termSlug} from "./paths";
export const rolePaths=[{title:"AI Engineer",modules:["python","math","machine-learning","deep-learning","llms","rag","backend","system-design"]},{title:"ML Engineer",modules:["python","statistics","data-science","machine-learning","evaluation","deep-learning","mlops"]},{title:"Generative AI Engineer",modules:["nlp","transformers","llms","generative-ai","rag","backend"]},{title:"Agentic AI Engineer",modules:["llms","generative-ai","rag","agents","system-design","backend"]},{title:"Data Scientist",modules:["python","statistics","data-science","machine-learning","evaluation","sql"]},{title:"AI Research Intern",modules:["math","statistics","evaluation","deep-learning","transformers","career"]}];
