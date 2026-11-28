import data from "@/content/mindmaps.json";
export const mindmaps=data;
export const mindmapBySlug=(slug:string)=>mindmaps.find(m=>m.slug===slug);
