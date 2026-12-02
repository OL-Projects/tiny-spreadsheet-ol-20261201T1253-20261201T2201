import f from'fs';const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,V='#VALUE!',N='#NAME?',A='#N/A',M='#NUM!',D='#DIV/0!',R='#REF!',C='#CIRC!',z=v=>v&&v[0]=='#',n=v=>v===+v,s=v=>v===v+'',b=v=>v===!!v,TH=e=>{throw e},fn=x=>isFinite(x)?x:M,W={TRUE:!0,FALSE:!1},
RX=/([\d.]+)|"([^"]*)"|([A-Z]\d+)(?::([A-Z]\d+))?|([A-Z]+)|([<>=]{1,2}|[-+*/^&%(),])/g,
CN=t=>t[0]<'0'?t.slice(1):W[t]??(+t==t?+t:t),
B=x=>{const at={},cc={},fl=[];
for(const[,r,t]of x.matchAll(/([A-Z]\d+)\t(.*)/g))at[+r.slice(1)*32+r.charCodeAt()-64]=CN(t),t[0]=='='&&fl.push(r);
const K=r=>+r.slice(1)*32+r.charCodeAt()-64,
GR=/([A-Z])(\d+)(?::([A-Z])(\d+))?/g,
dp=r=>{const o=[];for(const[,a,b,c,d]of(((at[K(r)]||'')+'').replace(/"[^"]*"/g,'')).matchAll(GR)){if(c){for(const y of fl)if(y.charCodeAt()-64>=a.charCodeAt()-64&&y.charCodeAt()-64<=c.charCodeAt()-64&&+y.slice(1)>=+b&&+y.slice(1)<=+d)o.push(y)}else o.push(a+b)}return o},
cy=r=>{const S={},T=[r];while(T.length){const x=T.pop();if(S[x])continue;S[x]=1;const o=dp(x);if(o.includes(r))return 1;for(const y of o)T.push(y)}return 0};
for(const r of fl)cy(r)&&(cc[K(r)]=1);
const Q=r=>[r.charCodeAt()-64,+r.slice(1)],
cv=(c,w)=>{const k=w*32+c,u=at[k];if(u==null||u[0]!='=')return u;
if(cc[k])return C;at[k]=C;try{at[k]=P(u.slice(1))}catch(e){at[k]=e}return at[k]},
dv=v=>z(v)?TH(v):v,
num=v=>n(v=dv(v))?v:v==null?0:b(v)?+v:v.endsWith('%')?+v.slice(0,-1)/100:(v=+v)==v?v:TH(V),
txt=v=>s(v=dv(v))?v:v==null?'':b(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'',
bl=v=>b(v=dv(v))?v:v==null?!1:n(v)?!!v:W[v.toUpperCase()]??TH(V),
od=(a,b)=>{a=a??0;const y=n(b)-n(a);return y||(a=s(a)?a.toLowerCase():a,b=s(b)?b.toLowerCase():b,(a>b)-(a<b))},
cs=q=>{const o=[];for(let w=q[1];w<=q[3];w++)for(let c=q[0];c<=q[2];)o.push(cv(c++,w));return o},
xp=(a,f=g=>g)=>a.flatMap(g=>g&&g.R?cs(g.R):[f(g)]),
ns=a=>xp(a,num).filter(v=>z(v)?TH(v):n(v)),
lk=(v,l,t)=>t?l.filter(y=>od(y,v)*t<=0).length:l.findIndex(y=>!od(y,v))+1,
n0=X=>num(X)|0,sm=s=>fn(s.reduce((p,q)=>p+q,0)),
pt=(a,k)=>+new Date((num(a[0])-25569)*864e5).toJSON().slice(0,10).split('-')[k],
ac=(q,w,c)=>w<1|c<1?TH(V):w>q[3]-q[1]+1|c>q[2]-q[0]+1?TH(R):cv(q[0]+c-1,q[1]+w-1),
F={SUM:a=>sm(ns(a)),AVERAGE:a=>sm(ns(a))/ns(a).length,MIN:a=>Math.min(...ns(a)),MAX:a=>Math.max(...ns(a)),
COUNT:a=>xp(a,Number).filter(n).length,
IF:a=>bl(a[0])?a[1]:a[2],
VLOOKUP:a=>{const q=a[1].R,p=bl(a[3]??!0),k=lk(a[0],cs([q[0],q[1],q[0],q[3]]),+p);return k?ac(q,k,n0(a[2])):TH(A)},
INDEX:a=>ac(a[0].R,n0(a[1]),n0(a[2]??1)),
MATCH:a=>{const k=lk(a[0],cs(a[1].R),n0(a[2]??1));return k||TH(A)},
CONCAT:a=>xp(a).map(txt).join(''),
LEFT:a=>txt(a[0]).slice(0,n0(a[1]??1)),RIGHT:a=>txt(a[0]).slice(-n0(a[1]??1)),LEN:a=>txt(a[0]).length,
DATE:a=>{const p=a.map(n0),s=Date.UTC(p[0],--p[1],p[2])/864e5+25569;return s<61?TH(M):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
P=s=>{const t=[...s.matchAll(RX)];t.push([]);let i=0;const op=o=>t[i][6]==o,g=()=>{try{return cp()}catch(e){return e}},
cl=n=>{const A=[];while(!op(')'))A.push(g()),i+=op(',');i++;return(F[n]||TH(N))(A)},
pr=()=>{if(op('-')){i++;return-num(pr())||0}const u=t[i++];let v;
if(u[1]||u[2])v=u[1]?+u[1]:u[2];
else if(u[3])v=u[4]?{R:[...Q(u[3]),...Q(u[4])]}:cv(...Q(u[3]));
else if(u[5])v=op('(')?(i++,cl(u[5])):W[u[5]]??TH(N);
else{v=cp();i++}
for(;op('%');i++)v=num(v)/100;return v};
const cp=['^','*/','+-','&','=<><=>='].reduce((h,o)=>()=>{let a=h(),y;while(o.includes(y=t[i][6]))i++,a=bn(y,a,h());return a},pr);
return cp()},
bn=(o,a,b)=>{
if(o=='&')return txt(a)+txt(b);
if(o>='<'&&o!='^'){const y=od(dv(a),dv(b));return o=='='?!y:o=='<>'?!!y:eval('y'+o+'0')}
const y=num(a),w=num(b);
return o=='/'?(w?fn(y/w):TH(D)):o=='^'?(y?fn(y**w):w?w<0?TH(D):0:TH(M)):fn(eval('y'+o+'w'))},
ft=v=>v==null?'0':b(v)?v?'TRUE':'FALSE':s(v)?z(v)?v:'"'+v+'"':v+'';
return fl.map(r=>r+'\t'+ft(cv(r.charCodeAt()-64,+r.slice(1)))+'\n').join('')};
for(const i of f.readdirSync(I)){const o=B(f.readFileSync(I+'/'+i+'/workbook.txt','utf8').replaceAll('$','')),d=O+'/'+i;
f.mkdirSync(d,{recursive:!0}),f.writeFileSync(d+'/values.txt',o)}
