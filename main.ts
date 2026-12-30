const fs=require("fs");
const b=fs.readFileSync(process.argv[2]);
const lines=[];let s=0;
for(let i=0;i<b.length;i++)if(b[i]===10){lines.push(b.subarray(s,i));s=i+1;}
if(s<b.length)lines.push(b.subarray(s));
const out=[];
for(let i=lines.length-1;i>=0;i--){out.push(lines[i],Buffer.from("\n"));}
fs.writeFileSync(process.argv[3],Buffer.concat(out));
