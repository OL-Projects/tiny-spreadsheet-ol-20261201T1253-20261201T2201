import f from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',fl=Math.floor;
const V='#VALUE!',N='#NAME?',NA='#N/A',NM='#NUM!',D0='#DIV/0!',RF='#REF!',CR='#CIRC!',
z=v=>v!=null&&v[0]=='#',N1=v=>typeof v=='number',S1=v=>typeof v=='string',B1=v=>typeof v=='boolean',
fn=x=>isFinite(x)?x:NM;
const RX=/\s*(?:([\d.]+)|("[^"]*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CN=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':s&&!isNaN(s)?+s:s;
const NT=/^\s*([+-]?[\d.]+(?:e[+-]?\d+)?)\s*(%?)\s*$/;
const RFL=/([A-Z])(\d+)(?::([A-Z])(\d+))?/g;
function B(x){const at={},fm=[];
for(const l of x.split('\n')){if(!l)continue;const p=l.indexOf('\t'),
c=l.charCodeAt()-64,w=+l.slice(1,p),ct=l.slice(p+1),f=ct[0]=='=',
q={ref:l.slice(0,p),c,r:w};
if(f){q.s=ct.slice(1);fm.push(q)}else q.v=CN(ct);
at[w*32+c]=q}
const dn=y=>{const o=[];for(const m of y.s.matchAll(RFL)){const a=m[1].charCodeAt()-64,b=+m[2],u=m[3];
if(!u){const g=at[b*32+a];if(g&&g.s)o.push(g)}
else{const e=u.charCodeAt()-64,h=+m[4];for(const g of fm)if(g.c>=a&&g.c<=e&&g.r>=b&&g.r<=h)o.push(g)}}return o};
for(const f of fm){const S=new Set,st=dn(f);while(st.length){const y=st.pop();if(y==f){f.x=1;break}if(!S.has(y)){S.add(y);st.push(...dn(y))}}}
const cv=(c,w)=>{const y=at[w*32+c];if(!y)return null;if(!y.s)return y.v;if(y.x)return CR;
if(y.v==null)y.v=dv(P(y.s))??0;return y.v};
const dv=v=>v&&v.R?(v.R[2]>v.R[0]||v.R[3]>v.R[1]?V:cv(v.R[0],v.R[1])):v;
const num=v=>{v=dv(v);if(N1(v))return v;if(v==null)return 0;if(z(v))return v;if(B1(v))return+v;
const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const txt=v=>{v=dv(v);return S1(v)?v:v==null?'':B1(v)?v?'TRUE':'FALSE':String(+v.toPrecision(15))};
const bl=v=>{v=dv(v);if(B1(v))return v;if(z(v))return v;if(v==null)return!1;if(N1(v))return v!=0;
const u=v.toUpperCase();return u=='TRUE'||(u=='FALSE'?!1:V)};
const rk=v=>N1(v)?0:S1(v)?1:2;
const od=(a,b)=>{if(a==null&&b==null)return 0;
if(a==null)a=N1(b)?0:S1(b)?'':!1;if(b==null)b=N1(a)?0:S1(a)?'':!1;
const y=rk(a),w=rk(b);if(y!=w)return y<w?-1:1;
if(y==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n&&n.R;
const cs=q=>{const o=[];for(let w=q[1];w<=q[3];w++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,w));return o};
const ns=a=>{const o=[];for(const g of a){const q=rc(g);
for(const v of q?cs(q):[num(g)]){if(z(v))return v;if(!q||N1(v))o.push(v)}}return o};
const lk=(v,l,t)=>{let k=-1;for(let i=0;i<l.length;i++){const y=l[i];
if(y==null||z(y)||rk(y)!=rk(v))continue;const o=od(y,v);
if(!t){if(!o)return i}else if(t==1?o<=0:o>=0)k=i;else break}return k};
const wh=v=>z(v)?v:v|0,n0=X=>wh(num(X)),
sum=a=>{const s=ns(a);if(z(s))return s;let o=0;for(const n of s)o+=n;return[o,s.length]},
mx=(a,g)=>{const s=ns(a);return z(s)?s:s.length?Math[g](...s):0},
sd=(a,l)=>{const t=txt(a[0]);if(z(t))return t;
const n=a.length>1?n0(a[1]):1;if(z(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''},
pt=(a,k)=>{const n=num(a[0]);if(z(n))return n;const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={SUM:a=>{const s=sum(a);return z(s)?s:fn(s[0])},
AVERAGE:a=>{const s=sum(a);return z(s)?s:s[1]?fn(s[0]/s[1]):D0},
MIN:a=>mx(a,'min'),MAX:a=>mx(a,'max'),
COUNT:a=>{let k=0;for(const g of a){const q=rc(g);for(const v of q?cs(q):[g])if(q?N1(v):N1(v)||B1(v)||S1(v)&&!z(num(v)))k++}return k},
IF:a=>{const c=bl(a[0]);if(z(c))return c;return dv(c?a[1]:a[2])},
VLOOKUP:a=>{const v=dv(a[0]);if(z(v))return v;if(v==null)return NA;
const q=rc(a[1]);if(!q)return V;const c=n0(a[2]);if(z(c))return c;
const p=a.length>3?bl(a[3]):!0;if(z(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return RF;
const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;let w=n0(a[1]);if(z(w))return w;let c=1;
if(a.length>2){c=n0(a[2]);if(z(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=w;w=1}
if(w<1||c<1)return V;if(w>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return cv(q[0]+c-1,q[1]+w-1)},
MATCH:a=>{const v=dv(a[0]);if(z(v))return v;if(v==null)return NA;
const q=rc(a[1]);if(!q)return V;let t=1;
if(a.length>2){t=n0(a[2]);if(z(t))return t;t=Math.sign(t)}
if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?cs(q):[g]){const t=txt(v);if(z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=txt(a[0]);return z(t)?t:t.length},
DATE:a=>{const p=a.map(n0),e=p.find(z);if(e)return e;
if(p[0]<1900||p[0]>9999)return NM;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;
return s<61||s>2958465?NM:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function P(s){let p=0,c;
const nx=()=>{RX.lastIndex=p;if(c=RX.exec(s))p=RX.lastIndex};nx();
const op=v=>c?.[5]==v;
const pr=()=>{const t=c;nx();
if(t[1])return+t[1];
if(t[2])return t[2].slice(1,-1);
if(t[3]){const[a,b]=t[3].split(':'),e=a.charCodeAt()-64,g=+a.slice(1);
if(!b)return{R:[e,g,e,g]};return{R:[e,g,b.charCodeAt()-64,+b.slice(1)]}}
if(t[4]){if(op('(')){nx();const A=[];
if(!op(')')){A.push(cp());while(op(',')){nx();A.push(cp())}}
nx();return F[t[4]]?F[t[4]](A):N}
return t[4]=='TRUE'||(t[4]=='FALSE'?false:N)}
const v=cp();nx();return v};
const un=()=>{if(op('-')){nx();const y=num(un());return z(y)?y:-y||0}return pr()};
const pc=()=>{let a=un();while(op('%')){nx();const y=num(a);a=z(y)?y:y/100}return a};
const sq=(f,os)=>()=>{let a=f();while(os.includes(c?.[5])){const o=c[5];nx();a=bn(o,a,f())}return a};
const pw=sq(pc,'^'),mu=sq(pw,'*/'),ad=sq(mu,'+-'),cc=sq(ad,'&'),cp=sq(cc,'=<><=>=');
return cp()}
function bn(o,a,b){a=dv(a);b=dv(b);
if(o=='&'){const s=txt(a);if(z(s))return s;const t=txt(b);return z(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(z(a))return a;if(z(b))return b;const y=od(a,b);
return o=='='?y==0:o=='<>'?y!=0:o=='<'?y<0:o=='>'?y>0:o=='<='?y<=0:y>=0}
const y=num(a);if(z(y))return y;const w=num(b);if(z(w))return w;
if(o=='+')return fn(y+w);if(o=='-')return fn(y-w);if(o=='*')return fn(y*w);
if(o=='/')return w?fn(y/w):D0;
if(y==0&&w==0)return NM;if(y==0&&w<0)return D0;
const p=Math.pow(y,w);return Number.isNaN(p)?NM:fn(p)}
const ft=v=>v==null?'0':B1(v)?v?'TRUE':'FALSE':S1(v)?z(v)?v:JSON.stringify(v):String(v);
return fm.map(f=>f.ref+'\t'+ft(cv(f.c,f.r))+'\n').join('')}
for(const id of f.readdirSync(I)){const o=B(f.readFileSync(I+'/'+id+'/workbook.txt','utf8').replaceAll('$',''));
f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',o)}
