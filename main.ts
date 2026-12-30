const fs=require("fs");
const b=fs.readFileSync(process.argv[2]);
let q=false,c=1;const out=[];
for(let i=0;i<b.length;i++){const x=b[i];
if(x===10){out.push(c);c=1;q=false;}
else if(x===34){if(q&&b[i+1]===34)i++;else q=!q;}
else if(x===44&&!q)c++;}
if(b.length&&b[b.length-1]!==10)out.push(c);
fs.writeFileSync(process.argv[3],out.length?out.join("\n")+"\n":"");
