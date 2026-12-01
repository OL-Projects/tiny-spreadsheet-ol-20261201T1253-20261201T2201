import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor;
const r=c=>({e:c}),z=v=>v!=null&&typeof v=='object'&&v.e!=null,N1=v=>typeof v=='number',S1=v=>typeof v=='string',B1=v=>typeof v=='boolean';
const V=r('#VALUE!'),N=r('#NAME?'),NA=r('#N/A'),NM=r('#NUM!'),D0=r('#DIV/0!'),RF=r('#REF!'),CR=r('#CIRC!'),fn=x=>Number.isFinite(x)?x:NM;
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function lex(s){const o=[];let a=0;RX.lastIndex=0;while(a<s.length){if(!/\S/.test(s.slice(a)))break;RX.lastIndex=a;const m=RX.exec(s);if(!m)throw 0;a=RX.lastIndex;
if(m[1])o.push({t:'n',v:+m[1]});else if(m[2])o.push({t:'s',v:m[2].slice(1,-1).replaceAll('""','"')});else if(m[3])o.push({t:'r',v:m[3].replaceAll('$','')});else if(m[4])o.push({t:'w',v:m[4].toUpperCase()});else o.push({t:'o',v:m[5]})}return o}
const A2=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function P(s){const t=lex(s),S=[],G=[];let i=0;
const op=v=>t[i]&&t[i].t=='o'&&t[i].v==v,nd=v=>{if(!op(v))throw 0;i++};
const sq=(nx,os)=>()=>{let a=nx();while(t[i]&&t[i].t=='o'&&os.includes(t[i].v))a={k:7,op:t[i++].v,a,b:nx()};return a};
const pr=()=>{const q=t[i++];if(!q)throw 0;
if(q.t=='n'||q.t=='s')return{k:0,v:q.v};
if(q.t=='r'){const[p,u]=q.v.split(':');if(!u){const x=A2(p),n={k:1,c:x.c,r:x.r};S.push(n);return n}
const x=A2(p),y=A2(u),n={k:2,a:Math.min(x.c,y.c),b:Math.min(x.r,y.r),c:Math.max(x.c,y.c),d:Math.max(x.r,y.r)};G.push(n);return n}
if(q.t=='w'){if(op('(')){i++;const a=[];if(!op(')')){a.push(cp());while(op(',')){i++;a.push(cp())}}nd(')');return{k:3,n:q.v,a}}
if(q.v=='TRUE'||q.v=='FALSE')return{k:0,v:q.v=='TRUE'};return{k:4,v:q.v}}
if(q.v=='('){const e=cp();nd(')');return e}throw 0};
const un=()=>op('-')||op('+')?{k:5,op:t[i++].v,a:un()}:pr();
const pc=()=>{let a=un();while(op('%')){i++;a={k:6,a}}return a};
const pw=sq(pc,'^'),mu=sq(pw,'*/'),ad=sq(mu,'+-'),cc=sq(ad,'&'),cp=sq(cc,'=<><=>=');
const e=cp();if(t[i])throw 0;return{e,c1:S,g:G}}
const CN=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function B(x){const at=new Map,fm=[];
for(const l of x.split('\n')){if(!l)continue;const p=l.indexOf('\t'),m=/^([A-Z])(\d+)$/.exec(l.slice(0,p));if(!m)throw 0;
const c=m[1].charCodeAt(0)-64,w=+m[2],ct=l.slice(p+1),f=ct[0]=='=',q={ref:m[0],c,r:w,val:f?undefined:CN(ct)};
if(f){const Q=P(ct.slice(1));q.ast=Q.e;q.s=Q.c1;q.g=Q.g}
at.set(w*32+c,q);if(f)fm.push(q)}
const dp=f=>{const o=[];for(const q of f.s){const y=at.get(q.r*32+q.c);if(y&&y.ast)o.push(y)}
for(const q of f.g)for(const y of fm)if(y.c>=q.a&&y.c<=q.c&&y.r>=q.b&&y.r<=q.d)o.push(y);return o};
const ci=new Set;
for(const f of fm){const s=new Set,st=dp(f);while(st.length){const y=st.pop();if(y==f){ci.add(f);break}if(!s.has(y)){s.add(y);st.push(...dp(y))}}}
const cv=(c,w)=>{const y=at.get(w*32+c);if(!y)return null;if(!y.ast)return y.val;if(ci.has(y))return CR;if(y.val==null)y.val=ev(y.ast)??0;return y.val};
const num=v=>{if(N1(v))return v;if(v==null)return 0;if(z(v))return v;if(B1(v))return+v;
const m=NT.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V};
const txt=v=>S1(v)?v:v==null?'':z(v)?v:B1(v)?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15));
const bl=v=>{if(B1(v))return v;if(z(v))return v;if(v==null)return!1;if(N1(v))return v!=0;const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':V};
const rk=v=>N1(v)?0:S1(v)?1:2;
const od=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=N1(b)?0:S1(b)?'':!1;else b=N1(a)?0:S1(a)?'':!1}
const y=rk(a),w=rk(b);if(y!=w)return y<w?-1:1;
if(y==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n.k==2?n:n.k==1?{a:n.c,b:n.r,c:n.c,d:n.r}:null;
const cs=q=>{const o=[];for(let w=q.b;w<=q.d;w++)for(let c=q.a;c<=q.c;c++)o.push(cv(c,w));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);
if(q){for(const v of cs(q)){if(z(v))return v;if(N1(v))o.push(v)}}else{const v=num(ev(n));if(z(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const y=l[k];if(y==null||v==null||z(y)||z(v)||rk(y)!=rk(v))continue;const o=od(y,v);
if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>z(v)?v:Math.trunc(v),G=(l,h,f)=>a=>a.length>=l&&a.length<=h?f(a):V,sum=a=>{const s=ns(a);if(z(s))return s;let o=0;for(const n of s)o+=n;return[o,s.length]};
const F={};
F.SUM=a=>{const s=sum(a);return z(s)?s:fn(s[0])};
F.AVERAGE=a=>{const s=sum(a);return z(s)?s:s[1]?fn(s[0]/s[1]):D0};
const mx=(a,g)=>{const s=ns(a);if(z(s))return s;let o=s.length?s[0]:0;for(const n of s)if(g(n,o))o=n;return o};
F.MIN=a=>mx(a,(n,o)=>n<o);F.MAX=a=>mx(a,(n,o)=>n>o);
F.COUNT=a=>{let k=0;for(const g of a){const q=rc(g);if(q){for(const v of cs(q))if(N1(v))k++;continue}
const v=ev(g);if(N1(v)||B1(v)||(S1(v)&&!z(num(v))))k++}return k};
F.IF=G(2,3,a=>{const c=bl(ev(a[0]));if(z(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):!1});
F.VLOOKUP=G(3,4,a=>{const v=ev(a[0]);if(z(v))return v;if(v==null)return NA;
const q=rc(a[1]);if(!q)return V;const c=wh(num(ev(a[2])));if(z(c))return c;
const p=a[3]?bl(ev(a[3])):!0;if(z(p))return p;if(c<1)return V;if(c>q.c-q.a+1)return RF;
const k=lk(v,cs({a:q.a,b:q.b,c:q.a,d:q.d}),p?1:0);return k<0?NA:cv(q.a+c-1,q.b+k)});
F.INDEX=G(2,3,a=>{const q=rc(a[0]);if(!q)return V;
let w=wh(num(ev(a[1])));if(z(w))return w;let c=1;
if(a[2]){c=wh(num(ev(a[2])));if(z(c))return c}else if(q.b==q.d&&q.c>q.a){c=w;w=1}
if(w<1||c<1)return V;if(w>q.d-q.b+1||c>q.c-q.a+1)return RF;return cv(q.a+c-1,q.b+w-1)});
F.MATCH=G(2,3,a=>{const v=ev(a[0]);if(z(v))return v;if(v==null)return NA;
const q=rc(a[1]);if(!q)return V;let t=1;
if(a[2]){t=wh(num(ev(a[2])));if(z(t))return t;t=Math.sign(t)}
if(q.b!=q.d&&q.a!=q.c)return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1});
F.CONCAT=a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?cs(q):[ev(g)]){const t=txt(v);if(z(t))return t;s+=t}}return s};
const sd=(a,l)=>{const t=txt(ev(a[0]));if(z(t))return t;
const n=a[1]?wh(num(ev(a[1]))):1;if(z(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''};
F.LEFT=G(1,2,a=>sd(a,1));F.RIGHT=G(1,2,a=>sd(a,0));
F.LEN=G(1,1,a=>{const t=txt(ev(a[0]));return z(t)?t:t.length});
F.DATE=G(3,3,a=>{const p=[];
for(const g of a){const y=wh(num(ev(g)));if(z(y))return y;p.push(y)}
if(p[0]<1900||p[0]>9999)return NM;const o=p[0]*12+(p[1]-1),y=fl(o/12),s=Date.UTC(y,o-y*12,1)/864e5+(p[2]-1)+25569;
return s<61||s>2958465?NM:s});
const pt=(a,k)=>{let n=num(ev(a[0]));if(z(n))return n;n=fl(n);if(n<61||n>2958465)return NM;
const d=new Date((n+25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
F.YEAR=G(1,1,a=>pt(a,0));F.MONTH=G(1,1,a=>pt(a,1));F.DAY=G(1,1,a=>pt(a,2));
function ev(n){switch(n.k){
case 0:return n.v;
case 1:return cv(n.c,n.r);
case 2:return V;
case 4:return N;
case 5:{const v=ev(n.a);if(n.op=='+')return v;const y=num(v);return z(y)?y:-y||0}
case 6:{const y=num(ev(n.a));return z(y)?y:y/100}
case 3:{const f=F[n.n];return f?f(n.a):N}
case 7:return bn(n.op,ev(n.a),ev(n.b))}}
function bn(o,a,b){
if(o=='&'){const s=txt(a);if(z(s))return s;const t=txt(b);return z(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(z(a))return a;if(z(b))return b;const y=od(a,b);
return o=='='?y==0:o=='<>'?y!=0:o=='<'?y<0:o=='>'?y>0:o=='<='?y<=0:y>=0}
const y=num(a);if(z(y))return y;const w=num(b);if(z(w))return w;
if(o=='+')return fn(y+w);if(o=='-')return fn(y-w);if(o=='*')return fn(y*w);
if(o=='/')return w==0?D0:fn(y/w);
if(y==0&&w==0)return NM;if(y==0&&w<0)return D0;
const p=Math.pow(y,w);return Number.isNaN(p)?NM:fn(p)}
const ft=v=>z(v)?v.e:B1(v)?v?'TRUE':'FALSE':S1(v)?JSON.stringify(v):v==null?'0':String(v==0?0:v);
return fm.map(f=>f.ref+'\t'+ft(cv(f.c,f.r))+'\n').join('')}
for(const id of readdirSync(I)){const o=B(readFileSync(join(I,id,'workbook.txt'),'utf8'));
mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),o)}
