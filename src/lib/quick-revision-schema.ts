import {z} from "zod";
export const revisionQuestionSchema=z.object({
 topic:z.string().trim().min(1).max(100),
 question:z.string().trim().min(8).max(400),
 answer:z.string().trim().min(20).max(4500)
}).strict();
export const MAX_REVISION_QUESTIONS=200;
export const revisionQuestionsSchema=z.array(revisionQuestionSchema).min(1,"Add at least one question.").max(MAX_REVISION_QUESTIONS,"This collection supports up to 200 questions.").superRefine((rows,ctx)=>{
 const seen=new Set<string>();rows.forEach((row,i)=>{const key=row.question.toLowerCase().replace(/\s+/g," ").replace(/[?!.,]+$/,"").trim();if(seen.has(key))ctx.addIssue({code:"custom",path:[i,"question"],message:"Duplicate question."});seen.add(key)})
});
export const revisionPublishSchema=z.object({questions:revisionQuestionsSchema,expectedUpdatedAt:z.iso.datetime({offset:true}).nullable()}).strict();
export type RevisionQuestion=z.infer<typeof revisionQuestionSchema>;
