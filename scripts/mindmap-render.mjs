// Deterministic vector artwork with original schematic diagrams.
export function renderMindmap(m){
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const t=(x,y,s,size=22,weight=400,extra="")=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" ${extra}>${esc(s)}</text>`;
 const ln=(x1,y1,x2,y2,c="#65717d",w=1.5,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
 const rect=(x,y,w,h,stroke="#aeb7c0",fill="#fff",r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
 const path=(d,stroke="#374151",w=2,dash="")=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
 const dot=(x,y,r=4,fill="#56616f")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#56616f" stroke-width="1"/>`;
 function wrap(s,max){let out=[],line="";const width=x=>[...x].reduce((n,c)=>n+("MW@%ΣΠ∇".includes(c)?1.05:"ilI.,:;! |'".includes(c)?.38:.61),0);for(const word of s.split(/\s+/)){if(line&&width(line+" "+word)>max){out.push(line);line=word}else line+=(line?" ":"")+word}if(line)out.push(line);return out}
 const C="#627b9b",O="#ac7950",I="#20252c";
 const W=2440,margin=48,gap=20,col=(W-2*margin-3*gap)/4;
 function mini(code,x,y,w){
   if(!code)return "";
   let s=`<g transform="translate(${x},${y})">`;const h=124,mid=w/2;
   const label=(x,y,v,size=17)=>t(x,y,v,size,500,'text-anchor="middle"');
   const box=(x,y,ww,hh,v)=>rect(x,y,ww,hh)+label(x+ww/2,y+hh/2+6,v,16);
   const arrow=(a,b,c,d)=>ln(a,b,c,d,C,1.7)+`<path d="M${c-6} ${d-4}l6 4 -6 4" fill="none" stroke="${C}" stroke-width="1.5"/>`;
   const axes=(yl="y",xl="x")=>ln(36,12,36,102)+ln(36,102,w-24,102)+label(20,16,yl,14)+label(w-18,119,xl,14);
   if(code==="linear"||code==="curve"){s+=axes()+path(code==="linear"?`M45 89 L${w-45} 18`:`M45 89 Q${mid} -45 ${w-45} 80`,C,2.7);for(const [a,b] of [[.10,82],[.22,68],[.35,72],[.48,43],[.62,51],[.78,25],[.91,20]])s+=dot(45+a*(w-90),b,4);s+=label(mid,120,code==="linear"?"Fit line / residuals":"Nonlinear basis fit",14);}
   else if(code==="sigmoid"){s+=axes("p","z")+ln(36,56,w-25,56,"#aeb7c0",1,"5 4")+ln(mid,13,mid,102,"#aeb7c0",1,"5 4")+path(`M45 95 C${mid-55} 95 ${mid-40} 86 ${mid} 56 S${mid+55} 16 ${w-35} 16`,C,2.8)+label(20,60,".5",13);}
   else if(code==="tree"||code==="forest"){if(code==="tree"){s+=box(mid-55,5,110,29,"x₁ ≤ t?")+ln(mid,34,mid-100,66,C)+ln(mid,34,mid+100,66,C)+label(mid-75,48,"yes",14)+label(mid+75,48,"no",14)+box(mid-150,66,100,29,"Leaf A")+box(mid+50,66,100,29,"Leaf B");}else{s+=box(mid-65,0,130,26,"Bootstrap data");for(let j=0;j<3;j++){let a=mid+(j-1)*145;s+=ln(mid,26,a,49,C)+box(a-52,49,104,27,"Tree "+(j+1))+ln(a,76,mid,94,C)}s+=box(mid-62,94,124,26,"Aggregate")}}
   else if(code==="svm"){s+=axes("x₂","x₁")+ln(mid-48,12,mid+20,101,C,2)+ln(mid-86,12,mid-18,101,"#aeb7c0",1.5,"5 4")+ln(mid-10,12,mid+58,101,"#aeb7c0",1.5,"5 4");for(const [a,b] of [[.15,23],[.23,53],[.33,82],[.36,35],[.68,27],[.75,55],[.83,85],[.89,35]])s+=dot(45+a*(w-90),b,5,a<.5?"#fff":"#56616f");s+=label(mid,119,"Margin / support vectors",14)}
   else if(code==="cluster"||code==="density"||code==="knn"){s+=axes();for(let j=0;j<3;j++){const a=90+j*(w-180)/2, b=[35,75,35][j];if(code!=="knn")s+=`<ellipse cx="${a}" cy="${b}" rx="36" ry="24" fill="none" stroke="${j===2?O:C}" stroke-dasharray="4 3"/>`;for(let k=0;k<6;k++)s+=dot(a+[-24,15,-8,22,0,-18][k],b+[-9,-13,11,8,0,15][k],3,j===1?"#fff":"#56616f");}if(code==="knn"){s+=`<circle cx="${mid-42}" cy="62" r="35" stroke="${C}" fill="none" stroke-dasharray="4 3"/>`+label(mid-42,66,"?",21)}s+=label(mid,120,code==="cluster"?"Centroids and assignments":code==="density"?"Dense neighborhoods / noise":"Query neighborhood",14)}
   else if(code==="pca"){s+=axes("x₂","x₁");for(let i=0;i<10;i++)s+=dot(65+i*(w-140)/9,93-i*8+(i%3-1)*8,3);s+=ln(50,100,w-40,13,C,2.5)+ln(mid-25,20,mid+25,94,O,1.7,"5 3")+label(mid+70,24,"PC1",15)+label(mid-48,15,"PC2",15);}
   else if(code==="confusion"){const a=mid-100;s+=label(mid,15,"Predicted",15)+label(a+50,32,"Positive",14)+label(a+150,32,"Negative",14);for(let i=0;i<4;i++)s+=box(a+(i%2)*100,39+Math.floor(i/2)*39,100,39,["TP","FN","FP","TN"][i]);s+=t(a-8,64,"Actual +",14,400,'text-anchor="end"')+t(a-8,103,"Actual −",14,400,'text-anchor="end"')}
   else if(code==="roc"){s+=axes("TPR","FPR")+ln(36,102,w-30,12,"#aeb7c0",1.5,"5 4")+path(`M36 102 C${mid-80} 20 ${mid} 13 ${w-30} 12`,C,2.8)+label(mid,119,"ROC schematic",14)}
   else if(code==="loss"||code==="bias"){s+=axes("err","complexity")+path(`M45 25 Q${mid} 106 ${w-35} 18`,C,2.7)+path(`M45 44 Q${mid} 82 ${w-35} 96`,"#7d8791",2,"5 4")+label(mid,119,"Validation vs training error",14)}
   else if(code==="distribution"){s+=axes("f","x")+path(`M40 101 C${mid-100} 101 ${mid-70} 15 ${mid} 15 S${mid+100} 101 ${w-30} 101`,C,2.6)+ln(mid,15,mid,102,"#aeb7c0",1,"5 4")+label(mid,119,"μ / spread",14)}
   else if(code==="network"){const xs=[65,mid,w-65],ys=[[32,90],[18,60,102],[40,82]];for(let i=0;i<2;i++)for(const a of ys[i])for(const b of ys[i+1])s+=ln(xs[i],a,xs[i+1],b,"#aeb7c0",1.2);for(let i=0;i<3;i++)for(const y of ys[i])s+=dot(xs[i],y,10,"#fff");s+=label(65,120,"Input",14)+label(mid,120,"Hidden",14)+label(w-65,120,"Output",14)}
   else if(code==="conv"){const a=45,b=mid+35;for(let i=0;i<5;i++)for(let j=0;j<5;j++)s+=rect(a+i*18,8+j*18,18,18,"#b2bbc4",i>=1&&i<=3&&j>=1&&j<=3?"#eef0f3":"#fff",0);s+=rect(a+18,26,54,54,C,"none",0)+arrow(a+96,53,b-12,53);for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=rect(b+i*25,16+j*25,25,25,"#b2bbc4","#fff",0);s+=label(a+45,120,"Input + kernel",14)+label(b+37,120,"Feature map",14)}
   else if(code==="recur"||code==="loop"){let a=mid-140;for(let i=0;i<3;i++){s+=box(a+i*115,44,96,36,code==="loop"?["Action","Observe","State"][i]:["hₜ₋₁","hₜ","hₜ₊₁"][i]);if(i<2)s+=arrow(a+i*115+96,62,a+(i+1)*115,62)}s+=path(`M${a+2*115+48} 43 Q${mid+150} 4 ${mid} 6 Q${a-25} 5 ${a+48} 43`,C,1.8)+label(mid,118,code==="loop"?"Repeat with termination budget":"Recurrent state over time",14)}
   else if(code==="attention"){const a=mid-116;for(let i=0;i<3;i++){s+=box(a+i*82,2,70,28,["Q","K","V"][i]);s+=ln(a+i*82+35,30,mid,56,C)}s+=box(mid-118,56,236,30,"softmax(QKᵀ / √dₖ) V")+ln(mid,86,mid,99,C)+box(mid-56,99,112,25,"Output")}
   else if(code==="join"||code==="iou"){s+=rect(mid-103,16,135,72,C,"none",code==="join"?32:0)+rect(mid-32,38,135,72,O,"none",code==="join"?32:0)+rect(mid-32,38,64,50,"#aeb7c0","#e7e9ec",0)+label(mid-67,12,"A",15)+label(mid+67,120,"B",15)+label(mid,69,code==="iou"?"∩":"match",15)}
   else if(code==="transaction"){s+=box(20,10,120,30,"BEGIN")+arrow(140,25,mid-65,25)+box(mid-65,10,130,30,"Statements")+ln(mid,40,mid,57,C)+ln(mid,57,mid-95,82,C)+ln(mid,57,mid+95,82,C)+box(mid-155,82,120,30,"COMMIT")+box(mid+35,82,120,30,"ROLLBACK")}
   else if(code==="crag"){s+=box(mid-70,0,140,27,"Evidence evaluator")+ln(mid,27,mid-150,58,C)+ln(mid,27,mid,58,C)+ln(mid,27,mid+150,58,C)+box(mid-220,58,140,30,"Correct")+box(mid-70,58,140,30,"Ambiguous")+box(mid+80,58,140,30,"Incorrect")+label(mid-150,112,"Refine",14)+label(mid,112,"Refine + search",14)+label(mid+150,112,"Seek evidence",14)}
   else {const labels=code.split(">").map(v=>v.trim()).slice(0,6);const n=labels.length;const bw=(w-12-(n-1)*16)/n;for(let j=0;j<n;j++){const a=6+j*(bw+16);s+=rect(a,32,bw,62);const ls=wrap(labels[j],(bw-12)/17);for(let k=0;k<ls.length;k++)s+=label(a+bw/2,62+(k-(ls.length-1)/2)*18,ls[k],15);if(j<n-1)s+=arrow(a+bw,63,a+bw+15,63)}}
   return s+"</g>";
 }
 const rows=[];for(let i=0;i<m.blocks.length;i+=4){const blocks=m.blocks.slice(i,i+4);rows.push({blocks,height:Math.max(...blocks.map(b=>100+(b.diagram?150:0)+b.points.reduce((n,p)=>n+wrap(p,(col-70)/23).length*31+10,0)))})}
 const top=254,H=top+rows.reduce((n,r)=>n+r.height+gap,0)+96;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">${esc(m.title)} revision atlas</title><desc id="desc">${esc(m.description)}. ${m.blocks.length} concept panels; diagrams are schematic.</desc><rect width="100%" height="100%" fill="#fff"/><g font-family="Arial, Helvetica, sans-serif" fill="${I}">`;
 svg+=t(48,42,"AI QUIIKTOOL   /   INTERVIEW REVISION ATLAS",18,700,'letter-spacing="2"')+t(W-48,42,String(m.number).padStart(2,"0")+" / 14  •  "+m.blocks.length+" CONCEPTS",18,700,'text-anchor="end"')+ln(48,59,W-48,59,C,2)+t(48,117,m.title,52,700)+t(48,157,m.description,25);
 const nw=(W-96-4*40)/5;for(let i=0;i<5;i++){const x=48+i*(nw+40);svg+=rect(x,185,nw,45)+t(x+nw/2,214,m.flow[i],22,600,'text-anchor="middle"');if(i<4)svg+=ln(x+nw,207,x+nw+33,207,C,2)+path(`M${x+nw+25} 201l8 6 -8 6`,C,2)}
 let y=top,k=0;
 for(const row of rows){for(let j=0;j<row.blocks.length;j++){const b=row.blocks[j],x=margin+j*(col+gap);k++;svg+=rect(x,y,col,row.height,"#c8cdd4","#fff",6)+ln(x+1,y+1,x+col-1,y+1,k%4===0?O:C,3)+t(x+18,y+35,String(k).padStart(2,"0"),18,700);
 const titleLines=wrap(b.title,(col-75)/26);let hy=y+35;for(const l of titleLines){svg+=t(x+56,hy,l,26,700);hy+=29}let py=Math.max(y+78,hy+14);svg+=ln(x+18,py-22,x+col-18,py-22,"#d5d9df",1);
 if(b.diagram){svg+=mini(b.diagram,x+22,py-10,col-44);py+=140}
 for(const p of b.points){const ls=wrap(p,(col-70)/23);svg+=dot(x+24,py-7,2.8);for(let n=0;n<ls.length;n++)svg+=t(x+40,py+n*31,ls[n],23);py+=ls.length*31+10}
 }y+=row.height+gap}
 svg+=ln(48,H-76,W-48,H-76,O,2)+t(48,H-46,"REFERENCES: "+m.sources.map(x=>x.label).slice(0,3).join(" • "),18,600)+t(W-48,H-46,"ai.quiiktool.com / "+m.slug,18,600,'text-anchor="end"')+t(48,H-19,"Diagrams are schematic, not measured data. Full reference links and accessible notes on the topic page.",17)+"</g></svg>\n";return svg;
}
