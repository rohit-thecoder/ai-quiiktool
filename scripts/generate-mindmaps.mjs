import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {renderMindmap} from "./mindmap-render.mjs";
const data=JSON.parse(readFileSync(new URL("../src/content/mindmaps.json",import.meta.url),"utf8"));const out=new URL("../public/mindmaps/",import.meta.url);mkdirSync(out,{recursive:true});for(const m of data)writeFileSync(new URL(m.slug+".svg",out),renderMindmap(m));console.log("Generated "+data.length+" revision sheets.");
