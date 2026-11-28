export const lessonPath=(t:{module:string;slug:string})=>"/learn/"+t.module+"/"+t.slug;
export const termSlug=(term:string)=>term.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
