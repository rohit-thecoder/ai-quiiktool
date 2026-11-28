// Deterministic vector artwork; no image model or remote font required.
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function wrap(s,max=45){const out=[];let line="";for(const word of s.split(/\s+/)){if(line&&(line+" "+word).length>max){out.push(line);line=word}else line+=(line?" ":"")+word}if(line)out.push(line);return out}
const txt=(x,y,s,size=22,weight=400,extra="")=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" '+extra+'>'+esc(s)+'</text>';
const line=(x1,y1,x2,y2,c="#d2d7de",w=1)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>';
export function renderMindmap(m){
 const W=1800, margin=48, gap=24, col=552, top=268;
 const rows=[];for(let i=0;i<m.blocks.length;i+=3){const blocks=m.blocks.slice(i,i+3);rows.push({blocks,height:Math.max(...blocks.map(b=>106+b.points.reduce((n,p)=>n+wrap(p).length*29+12,0)))})}
 const H=top+rows.reduce((n,r)=>n+r.height+gap,0)+82;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-labelledby="title desc"><title id="title">'+esc(m.title)+' quick revision sheet</title><desc id="desc">'+esc(m.description)+'. Nine concept panels and a five-stage conceptual diagram.</desc><rect width="100%" height="100%" fill="#fff"/><g font-family="Arial, Helvetica, sans-serif" fill="#20252c">';
 svg+=txt(48,49,"AI QUIIKTOOL   /   INTERVIEW REVISION SERIES",17,700,'letter-spacing="2"')+txt(1752,49,String(m.number).padStart(2,"0")+" / 14",18,700,'text-anchor="end"')+line(48,66,1752,66,"#344e70",2);
 svg+=txt(48,125,m.title,49,700)+txt(48,163,m.description,24,400);
 const nodeW=300,nodeGap=51,fy=191;for(let i=0;i<m.flow.length;i++){const x=48+i*(nodeW+nodeGap);svg+='<rect x="'+x+'" y="'+fy+'" width="'+nodeW+'" height="51" rx="5" fill="#fff" stroke="#9da8b5" stroke-width="1.5"/>'+txt(x+nodeW/2,fy+32,m.flow[i],21,600,'text-anchor="middle"');if(i<m.flow.length-1){svg+=line(x+nodeW,fy+25,x+nodeW+nodeGap-8,fy+25,"#566577",1.8)+'<path d="M'+(x+nodeW+nodeGap-15)+' '+(fy+18)+' l7 7 -7 7" fill="none" stroke="#566577" stroke-width="1.8"/>'}}
 let y=top,k=0;for(const row of rows){for(let j=0;j<row.blocks.length;j++){const b=row.blocks[j],x=margin+j*(col+gap);k++;svg+='<rect x="'+x+'" y="'+y+'" width="'+col+'" height="'+row.height+'" rx="7" fill="#fff" stroke="#c9cfd7" stroke-width="1.4"/>'+line(x+1,y+1,x+col-1,y+1,k%3===0?"#ac7950":"#627b9b",3)+txt(x+22,y+40,String(k).padStart(2,"0"),17,700)+txt(x+62,y+40,b.title,25,700)+line(x+22,y+57,x+col-22,y+57);let py=y+91;for(const p of b.points){const ls=wrap(p);svg+='<circle cx="'+(x+26)+'" cy="'+(py-7)+'" r="3" fill="#5b6571"/>';for(let n=0;n<ls.length;n++)svg+=txt(x+42,py+n*29,ls[n],22,400);py+=ls.length*29+12}}y+=row.height+gap}
 svg+=line(48,H-70,1752,H-70,"#ac7950",1.5)+txt(48,H-42,"QUICK REFERENCE   •   "+m.source.label,17,600)+txt(1752,H-42,"ai.quiiktool.com  /  "+m.slug,17,600,'text-anchor="end"')+txt(48,H-16,"Core interview concepts; expand the linked lessons for full explanations.",15,400)+"</g></svg>\n";return svg;
}
