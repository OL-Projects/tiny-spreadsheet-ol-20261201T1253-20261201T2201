import{mkdirSync as M,readdirSync as RD,readFileSync as RF,writeFileSync as WF}from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const ie=v=>v&&v.e,ky=(c,r)=>r*32+c,ca=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const TX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function lx(s){const o=[];let i=0;for(s=s.trim();i<s.length;){TX.lastIndex=i;const m=TX.exec(s);if(!m)throw 0;i=TX.lastIndex;m[1]?o.push({t:0,v:+m[1]}):m[2]?o.push({t:1,v:m[2].slice(1,-1).replaceAll('""','"')}):m[3]?o.push({t:2,v:m[3].replaceAll('$','')}):m[4]?o.push({t:3,v:m[4].toUpperCase()}):o.push({t:4,v:m[5]})}return o}
function prs(s){const t=lx(s);let i=0;const op=v=>t[i]&&t[i].t==4&&t[i].v==v,ex=v=>{if(!op(v))throw 0;i++},PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1},lv=m=>{let a=pc();while(t[i]&&t[i].t==4&&PR[t[i].v]>=m){const o=t[i++].v;a={k:'b',op:o,a,b:lv(PR[o]+1)}}return a},pr=()=>{const x=t[i++];if(!x)throw 0;if(x.t<2)return{k:'l',v:x.v};if(x.t==2){const[p,q]=x.v.split(':');if(!q)return{k:'r',...ca(p)};const a=ca(p),b=ca(q);return{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)}}if(x.t==3){if(op('(')){i++;const a=[];if(!op(')'))for(a.push(lv(0));op(',');)i++,a.push(lv(0));return ex(')'),{k:'f',z:x.v,A:a}}return x.v=='TRUE'||x.v=='FALSE'?{k:'l',v:x.v=='TRUE'}:{k:'n',v:x.v}}if(x.v=='('){const e=lv(0);return ex(')'),e}throw 0},un=()=>op('-')||op('+')?{k:'m',op:t[i++].v,a:un()}:pr(),pc=()=>{let a=un();for(;op('%');)i++,a={k:'p',a};return a},r=lv(0);if(t[i])throw 0;return r}
function nm(t,s,q){if(t.k=='r')s.push(t);else if(t.k=='g')q.push(t);else if(t.k=='b')nm(t.a,s,q),nm(t.b,s,q);else if(t.a)nm(t.a,s,q);else if(t.A)for(const a of t.A)nm(a,s,q)}
function mk(cl){
const at=new Map;for(const x of cl)at.set(ky(x.c,x.r),x);
const fm=[...at.values()].filter(x=>x.F);
for(const f of fm){const s=[],q=[];nm(f.X,s,q);const o=new Set;for(const x of s){const g=at.get(ky(x.c,x.r));if(g&&g.F)o.add(g)}for(const x of q)for(const g of fm)if(g.c>=x.c1&&g.c<=x.c2&&g.r>=x.r1&&g.r<=x.r2)o.add(g);f.d=o}
const ci=new Set;
for(const f of fm){const sn=new Set,st=[...f.d];while(st.length){const x=st.pop();if(x==f){ci.add(f);break}if(!sn.has(x)){sn.add(x);st.push(...x.d)}}}
let m,u;
const cv=(c,r)=>{const x=at.get(ky(c,r));if(!x)return null;if(!x.F)return x.Y;if(ci.has(x))return CI;if(x.Y===void 0){try{x.Y=rs(ev(x.X))}catch(e){x.Y=e}}return x.Y};
const rs=v=>v==null?0:v??V;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(ie(v))throw v;if(typeof v=='boolean')return +v;const r=NR.exec(v);if(!r)throw V;return r[2]?+r[1]/100:+r[1]};
const tx=v=>typeof v=='string'?v:v==null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+Number(v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v==null?!1:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?!0:u=='FALSE'?!1:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ze=v=>[0,'',!1][rk(v)];
const od=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=ze(b);else b=ze(a)}const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;const x=ra==1?a.toLowerCase():+a,y=ra==1?b.toLowerCase():+b;return x<y?-1:x>y?1:0};
const sm=(a,b)=>a!=null&&b!=null&&!ie(a)&&!ie(b)&&typeof a==typeof b;
const rc=n=>n.k=='g'?n:n.k=='r'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
const cs=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o};
const nbs=as=>{const o=[];for(const a of as){const q=rc(a);for(const v of q?cs(q):[tn(ev(a))]){if(ie(v))return v;typeof v=='number'&&o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(!sm(x,v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const ac=(as,lo,hi)=>as.length>=lo&&as.length<=hi;
const fi=x=>x-x==0?x:NU;
function sd(as,L){if(!ac(as,1,2))return V;const t=tx(ev(as[0]));if(ie(t))return t;const n=as.length==2?Math.trunc(tn(ev(as[1]))):1;return n<0?V:L?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(as,k){if(!ac(as,1,1))return V;const n=Math.floor(tn(ev(as[0])));if(n<S0||n>S1)return NU;const d=ci2(n);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const ag=f=>as=>{const xs=nbs(as);return ie(xs)?xs:f(xs)};
const co=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)o.push(cv(q.c1,r));return o};
const W=n=>Math.trunc(tn(ev(n))),BL=n=>tb(ev(n)),su=xs=>xs.reduce((a,b)=>a+b,0);
const FN={
SUM:ag(xs=>fi(su(xs))),
AVERAGE:ag(xs=>xs.length?fi(su(xs)/xs.length):D),
MIN:ag(xs=>xs.length?Math.min(...xs):0),
MAX:ag(xs=>xs.length?Math.max(...xs):0),
COUNT:as=>{let n=0;for(const a of as){const q=rc(a);if(q){for(const v of cs(q))typeof v=='number'&&n++;continue}try{const v=ev(a);v!=null&&(tn(v),n++)}catch{}}return n},
IF:as=>{if(!ac(as,2,3))return V;const c=BL(as[0]);return ie(c)?c:c?ev(as[1]):as.length==3?ev(as[2]):!1},
VLOOKUP:as=>{if(!ac(as,3,4))return V;const v=ev(as[0]);if(ie(v))return v;if(v==null)return NA;const q=rc(as[1]);if(!q)return V;const col=W(as[2]);const ap=as.length==4?BL(as[3]):!0;if(ie(ap))return ap;if(col<1)return V;if(col>q.c2-q.c1+1)return R;const k=lk(v,co(q),ap?1:0);return k<0?NA:cv(q.c1+col-1,q.r1+k)},
INDEX:as=>{if(!ac(as,2,3))return V;const q=rc(as[0]);if(!q)return V;let row=W(as[1]);let col=1;if(as.length==3){col=W(as[2])}else if(q.r1==q.r2&&q.c2>q.c1)col=row,row=1;if(row<1||col<1)return V;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return R;return cv(q.c1+col-1,q.r1+row-1)},
MATCH:as=>{if(!ac(as,2,3))return V;const v=ev(as[0]);if(ie(v))return v;if(v==null)return NA;const q=rc(as[1]);if(!q)return V;let t=1;if(as.length==3){t=W(as[2]);t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:as=>{let s='';for(const a of as){const q=rc(a);for(const v of q?cs(q):[ev(a)]){const t=tx(v);if(ie(t))return t;s+=t}}return s},
LEFT:as=>sd(as,!0),RIGHT:as=>sd(as,!1),
LEN:as=>{if(!ac(as,1,1))return V;const t=tx(ev(as[0]));return ie(t)?t:t.length},
DATE:as=>{if(!ac(as,3,3))return V;const p=as.map(W);const[y,mo,d]=p;if(y<1900||y>9999)return NU;const mn=y*12+(mo-1),yy=Math.floor(mn/12),sr=Date.UTC(yy,mn-yy*12,d)/864e5-EP;return sr>=S0&&sr<=S1?sr:NU},
YEAR:as=>pt(as,0),MONTH:as=>pt(as,1),DAY:as=>pt(as,2)};
function ev(n){switch(n.k){case'l':return n.v;case'r':return cv(n.c,n.r);case'g':return V;case'n':return NM;case'p':case'm':{const v=ev(n.a);if(n.op=='+')return v;const x=tn(v);return n.op?x===0?0:-x:x/100}case'f':{const f=FN[n.z];return f?f(n.A):NM}case'b':return bn(n.op,ev(n.a),ev(n.b))}throw 0}
function bn(op,a,b){if(op=='&'){const s=tx(a);if(ie(s))return s;const t=tx(b);return ie(t)?t:s+t}if('=<>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;const o=od(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}const x=tn(a),y=tn(b);if(op=='+')return fi(x+y);if(op=='-')return fi(x-y);if(op=='*')return fi(x*y);if(op=='/')return y===0?D:fi(x/y);if(x===0)return y===0?NU:y<0?D:0;const p=x**y;return p!==p?NU:fi(p)}
return{valueOf:x=>cv(x.c,x.r)}}
const S0=61,S1=2958465,EP=-25569,ci2=n=>new Date((n+EP)*864e5);
const ft=v=>ie(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v==null?'0':''+(v===0?0:v);
const co2=c=>c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
function rw(t){const o=[];for(const l of t.split('\n')){if(l==='')continue;const i=l.indexOf('\t'),ref=l.slice(0,i),c=l.slice(i+1),f=c[0]=='=';o.push({ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),F:f,X:f?prs(c.slice(1)):null,Y:f?void 0:co2(c)})}return o}
for(const id of RD(IN).sort()){const cl=rw(RF(IN+'/'+id+'/workbook.txt','utf8')),sh=mk(cl),o=OUT+'/'+id;M(o,{recursive:!0});WF(o+'/values.txt',cl.filter(x=>x.F).map(x=>x.ref+'\t'+ft(sh.valueOf(x))+'\n').join(''))}
