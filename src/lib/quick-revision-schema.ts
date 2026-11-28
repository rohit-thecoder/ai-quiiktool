import {z} from "zod";
export const revisionQuestionSchema=z.object({
 topic:z.string().trim().min(1).max(100),
 question:z.string().trim().min(8).max(400),
 answer:z.string().trim().min(20).max(4500)
}).strict();
export const revisionQuestionsSchema=z.array(revisionQuestionSchema).length(10,"Publish exactly 10 questions.").superRefine((rows,ctx)=>{
 const seen=new Set<string>();rows.forEach((row,i)=>{const key=row.question.toLowerCase().replace(/\s+/g," ").replace(/[?!.,]+$/,"").trim();if(seen.has(key))ctx.addIssue({code:"custom",path:[i,"question"],message:"Duplicate question."});seen.add(key)})
});
export const revisionPublishSchema=z.object({questions:revisionQuestionsSchema,expectedUpdatedAt:z.iso.datetime({offset:true}).nullable()}).strict();
export type RevisionQuestion=z.infer<typeof revisionQuestionSchema>;
