import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const[D,V,R,Q,A,N,I]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),M=Math,K=(c,r)=>r*32+c,X=v=>v&&typeof v=='object'&&'e'in v,F=x=>isFinite(x)?x:N;
const nN=v=>typeof v=='number',nS=v=>typeof v=='string',nB=v=>typeof v=='boolean',P=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const kn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function lex(s){const t=[];let m;T.lastIndex=0;while((m=T.exec(s))){if(m[1])t.push(['n',+m[1]]);else if(m[2])t.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3])t.push(['r',m[3].replaceAll('$','')]);else if(m[4])t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]]);}return t;}
function parse(s){const t=lex(s);let i=0;
const o=v=>t[i]?.[0]=='o'&&t[i][1]===v,b=(nx,ops)=>()=>{let a=nx();while(t[i]?.[0]=='o'&&ops.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,nx()];}return a;};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const q=x[1].split(':'),a=P(q[0]);if(q[1]===undefined)return['r',a.c,a.r];const z=P(q[1]);return['g',M.min(a.c,z.c),M.min(a.r,z.r),M.max(a.c,z.c),M.max(a.r,z.r)];}
if(x[0]=='w'){if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(cp());i++;return['f',x[1],a];}return x[1]=='TRUE'?['l',!0]:x[1]=='FALSE'?['l',!1]:['x',x[1]];}
const e=cp();if(!o(')'))throw 0;i++;return e;};
const u=()=>{if(o('-')||o('+')){const p=t[i++][1];return['u',p,u()];}return pr();},pc=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const pw=b(pc,'^'),mu=b(pw,'*/'),ad=b(mu,'+-'),cc=b(ad,'&'),cp=b(cc,'= <> < > <= >=');
const r=cp();if(t[i])throw 0;return r;}
function wk(n,s,r){if(n[0]=='b'){wk(n[2],s,r);wk(n[3],s,r);}else if(n[0]=='f')for(const a of n[2])wk(a,s,r);else if(n[0]=='r'||n[0]=='g')(n[0]=='r'?s:r).push(n);else if(n[0]=='u'||n[0]=='p')wk(n[2]||n[1],s,r);}
function sh(cs){const m=new Map(),fs=[];
for(const x of cs){x.f=x.s[0]=='=';x.a=x.f?parse(x.s.slice(1)):null;x.v=x.f?undefined:kn(x.s);m.set(K(x.c,x.r),x);if(x.f)fs.push(x);}
const dp=new Map(),ci=new Set();
for(const f of fs){const s=[],r=[];wk(f.a,s,r);const o=s.map(p=>m.get(K(p[1],p[2]))).filter(g=>g&&g.f);
for(const q of r)for(const g of fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.push(g);dp.set(f,o);}
for(const f of fs){const s=new Set(),t=[...dp.get(f)];while(t.length){const g=t.pop();if(g==f){ci.add(f);break;}s.has(g)||(s.add(g),t.push(...dp.get(g)));}}
function gv(c,r){const x=m.get(K(c,r));if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return I;
x.v===undefined&&(x.v=(t=>t===null?0:t===undefined?V:t)(ev(x.a)));return x.v;}
const NU=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function nm(v){if(nN(v))return v;if(v===null)return 0;if(X(v))return v;if(nB(v))return v?1:0;const p=NU.exec(v);return p?p[2]=='%'?+p[1]/100:+p[1]:V;}
function tx(v){if(nS(v))return v;if(v===null)return'';if(X(v))return v;if(nB(v))return v?'TRUE':'FALSE';return String(+v.toPrecision(15));}
function bl(v){if(nB(v))return v;if(X(v))return v;if(v===null)return!1;if(nN(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:V;}
const rk=v=>nN(v)?0:nS(v)?1:2;
function od(a,b){if(a===null&&b===null)return 0;if(a===null)a=nN(b)?0:nS(b)?'':!1;else if(b===null)b=nN(a)?0:nS(a)?'':!1;
const p=rk(a),q=rk(b);if(p!=q)return p<q?-1:1;if(p==1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0;}return +a<+b?-1:+a>+b?1:0;}
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o;};
const ag=(as,f)=>{const o=[];for(const a of as){const q=rc(a);if(q){for(const v of cl(q)){if(X(v))return v;if(nN(v))o.push(v);}}else{const v=nm(ev(a));if(X(v))return v;o.push(v);}}return f(o);};
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!(x!==null&&v!==null&&!X(x)&&!X(v)&&rk(x)==rk(v)))continue;const p=od(x,v);
if(t&&(t==1?p>0:p<0))break;if(t==0){if(p==0)return k;}else f=k;}return f;}
const iv=a=>{const v=nm(ev(a));return X(v)?v:M.trunc(v);},add=xs=>xs.reduce((s,x)=>s+x,0);
const G={SUM:[0,9e9,as=>ag(as,xs=>F(add(xs)))],
AVERAGE:[0,9e9,as=>ag(as,xs=>xs.length?F(add(xs)/xs.length):D)],
MIN:[0,9e9,as=>ag(as,xs=>xs.reduce((m,x)=>x<m?x:m,xs.length?xs[0]:0))],
MAX:[0,9e9,as=>ag(as,xs=>xs.reduce((m,x)=>x>m?x:m,xs.length?xs[0]:0))],
COUNT:[0,9e9,as=>as.reduce((n,a)=>{const q=rc(a);if(q)return n+cl(q).filter(nN).length;const v=ev(a);return n+(nN(v)||nB(v)||(nS(v)&&!X(nm(v)))?1:0);},0)],
IF:[2,3,as=>{const c=bl(ev(as[0]));if(X(c))return c;return c?ev(as[1]):as[2]?ev(as[2]):!1;}],
VLOOKUP:[3,4,as=>{const v=ev(as[0]),q=rc(as[1]);if(X(v))return v;if(v===null)return A;if(!q)return V;const c=iv(as[2]);if(X(c))return c;const p=as[3]===undefined?!0:bl(ev(as[3]));if(X(p))return p;
const k=lk(v,cl([,q[1],q[2],q[1],q[4]]),p?1:0);return c<1?V:c>q[3]-q[1]+1?R:k<0?A:gv(q[1]+c-1,q[2]+k);}],
INDEX:[2,3,as=>{const q=rc(as[0]);if(!q)return V;let r=iv(as[1]);if(X(r))return r;let c=1;
if(as[2]===undefined){if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}}else{c=iv(as[2]);if(X(c))return c;}
return r<1||c<1?V:r>q[4]-q[2]+1||c>q[3]-q[1]+1?R:gv(q[1]+c-1,q[2]+r-1);}],
MATCH:[2,3,as=>{const v=ev(as[0]),q=rc(as[1]);if(X(v))return v;if(v===null)return A;if(!q)return V;let t=1;
if(as[2]!==undefined){t=iv(as[2]);if(X(t))return t;t=M.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return A;
const k=lk(v,cl(q),t);return k<0?A:k+1;}],
CONCAT:[0,9e9,as=>{let s='';for(const a of as){const q=rc(a);for(const v of q?cl(q):[ev(a)]){const t=tx(v);if(X(t))return t;s+=t;}}return s;}],
LEFT:[1,2,as=>sd(as,!0)],RIGHT:[1,2,as=>sd(as,!1)],
LEN:[1,1,as=>{const t=tx(ev(as[0]));return X(t)?t:t.length;}],
DATE:[3,3,as=>{const p=as.map(iv);for(const x of p)if(X(x))return x;const[y,m,d]=p;
if(y<1900||y>9999||y+M.floor((m-1)/12)<100)return N;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:N;}],
YEAR:[1,1,as=>pt(as,0)],MONTH:[1,1,as=>pt(as,1)],DAY:[1,1,as=>pt(as,2)]};
function sd(as,l){const t=tx(ev(as[0]));if(X(t))return t;const n=as[1]===undefined?1:iv(as[1]);if(X(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(as,k){const n=M.floor(nm(ev(as[0])));if(X(n))return n;if(n<61||n>2958465)return N;const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate();}
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return gv(n[1],n[2]);
case 'g':return V;
case 'x':return Q;
case 'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=nm(v);return X(x)?x:x===0?0:-x;}
case 'p':{const x=nm(ev(n[1]));return X(x)?x:x/100;}
case 'f':{const e=G[n[1]];return e&&e[2]?n[2].length<e[0]||n[2].length>e[1]?V:e[2](n[2]):Q;}
case 'b':return bn(n[1],ev(n[2]),ev(n[3]));}}
function bn(o,a,b){
if(o=='&'){const s=tx(a);if(X(s))return s;const t=tx(b);return X(t)?t:s+t;}
if('= <> < > <= >='.includes(o)){if(X(a))return a;if(X(b))return b;const p=od(a,b);return o=='='?p===0:o=='<>'?p!==0:o=='<'?p<0:o=='>'?p>0:o=='<='?p<=0:p>=0;}
const x=nm(a);if(X(x))return x;const y=nm(b);if(X(y))return y;
if(o=='+')return F(x+y);if(o=='-')return F(x-y);if(o=='*')return F(x*y);if(o=='/')return y?F(x/y):D;
if(x===0&&y===0)return N;if(x===0&&y<0)return D;const p=M.pow(x,y);return Number.isNaN(p)?N:F(p);}
return r=>{const p=P(r);return gv(p.c,p.r);};}
const fm=v=>X(v)?v.e:nS(v)?JSON.stringify(v):nB(v)?(v?'TRUE':'FALSE'):v?String(v):'0';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(IN)){const cs=readFileSync(IN+'/'+id+'/workbook.txt','utf8').match(/[^\n]+/g).map(l=>{const t=l.indexOf('\t'),p=P(l.slice(0,t));return{ref:l.slice(0,t),c:p.c,r:p.r,s:l.slice(t+1)}}),g=sh(cs);
mkdirSync(OU+'/'+id,{recursive:!0});writeFileSync(OU+'/'+id+'/values.txt',cs.filter(x=>x.f).map(x=>x.ref+'\t'+fm(g(x.ref))+'\n').join(''));}
