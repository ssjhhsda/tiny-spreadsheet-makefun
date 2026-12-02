import fs from'node:fs';
let C='#VALUE! #NUM! #DIV/0! #N/A #REF! #NAME? #CIRC!'.split(' '),
E=i=>{throw C[i]},A=Array.isArray,T=v=>(typeof v)[0],M=Math,F_=Number.isFinite,
P=s=>{let m=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(s);return m&&[+m[2],m[1].charCodeAt(0)-65]},
N=v=>{
if(T(v)=='n')return v;
if(T(v)=='b')return+v;
if(v==null)return 0;
let s=v.trim(),p=s.endsWith('%');
if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*%?$/.test(s))E(0);
let r=+(p?s.slice(0,-1):s)/(p?100:1);
return F_(r)?r||0:E(1)
},
I=v=>M.trunc(N(v))||0,
S=v=>T(v)=='s'?v:v==null?'':T(v)=='b'?(v+'').toUpperCase():v?''+ +v.toPrecision(15):'0',
B=v=>T(v)=='b'?v:T(v)=='n'?!!v:v==null?!1:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:E(0),
D=x=>T(x)=='n'?0:T(x)=='s'?'':!1,
K=(a,b)=>{
if(a==null&&b==null)return 0;
if(a==null)a=D(b);else if(b==null)b=D(a);
let d='nsb'.indexOf(T(a))-'nsb'.indexOf(T(b));
if(d)return d;
if(T(a)=='s')a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:+(a>b)
},
PR=o=>o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:/^[<>=]/.test(o)?1:0,
solve=txt=>{
let val=[],fn=[],dep=[],ord=[],ids=[],
G=id=>{
if(id in val){let v=val[id];if(v?.e)throw v.e;return v}
if(!(id in fn))return;
try{return val[id]=V(fn[id])}catch(e){val[id]={e};throw e}
},
V=n=>A(n)?(n.length<3?G(n[0]*26+n[1]):E(0)):n(),
X=n=>A(n)?[n[0],n[1],n[2]??n[0],n[3]??n[1]]:E(0),
R=(a,l,h=l)=>{if(a.length<l||a.length>h)E(0)},
Q=(n,cb)=>{
let[r1,c1,r2,c2]=X(n);
for(let id of ids){let r=id/26|0,c=id%26;if(r>=r1&&r<=r2&&c>=c1&&c<=c2)cb(id,r,c)}
},
L=(v,r1,c1,r2,c2,t)=>{
let b=-1,nt=T(v);
for(let id of ids){
let r=id/26|0,c=id%26,u;
if(r<r1||r>r2||c<c1||c>c2)continue;
try{u=G(id)}catch{continue}
if(u==null||T(u)!=nt)continue;
let d=K(u,v),p=r-r1+c-c1+1;
if(!t){if(!d)return p}
else if(t>0?d>0:d<0)break;
else b=p
}
return b<0?E(3):b
},
BI=(o,l,r)=>{
if(o=='&')return S(V(l))+S(V(r));
if(PR(o)==1){let c=K(V(l),V(r));return o.includes(c<0?'<':c>0?'>':'=')}
let a=N(V(l)),b=N(V(r)),
q=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?(b?a/b:E(2)):(!a&&!b?E(1):!a&&b<0?E(2):a**b);
return F_(q)?q||0:E(1)
},
AG=(a,m)=>{
let s=0,k=0,mn=1/0,mx=-1/0,
u=x=>{s+=x;if(m<2&&!F_(s))E(1);if(x<mn)mn=x;if(x>mx)mx=x;k++};
for(let x of a)A(x)?Q(x,id=>{let v=G(id);if(T(v)=='n')u(v)}):u(N(V(x)));
return!m?s||0:m==1?(!k?E(2):(s/k)||0):k?(m==2?mn:mx)||0:0
},
LR=(a,f)=>{R(a,1,2);let s=S(V(a[0])),n=a[1]?I(V(a[1])):1;return n<0?E(0):f?s.slice(0,n):n?s.slice(-n):''},
DT=(a,p)=>{
R(a,1);
let s=M.floor(N(V(a[0])));
if(!F_(s)||s<61||s>2958465)E(1);
let d=new Date((s-25569)*864e5);
return p?p==1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()
},
FN={
SUM:a=>AG(a,0),AVERAGE:a=>AG(a,1),MIN:a=>AG(a,2),MAX:a=>AG(a,3),
COUNT:a=>{
let c=0;
for(let x of a)A(x)?Q(x,id=>{try{if(T(G(id))=='n')c++}catch{}}):(()=>{try{let v=V(x);if(v!=null)N(v),c++}catch{}})();
return c
},
IF:a=>(R(a,2,3),B(V(a[0]))?V(a[1]):a[2]?V(a[2]):!1),
VLOOKUP:a=>{
R(a,3,4);let v=V(a[0]);if(v==null)E(3);
let[r1,c1,r2,c2]=X(a[1]),col=I(V(a[2])),ap=a[3]?B(V(a[3])):!0;
if(col<1)E(0);if(col>c2-c1+1)E(4);
return G((r1+L(v,r1,c1,r2,c1,ap?1:0)-1)*26+c1+col-1)
},
INDEX:a=>{
R(a,2,3);let[r1,c1,r2,c2]=X(a[0]),h=r2-r1+1,w=c2-c1+1,ri=I(V(a[1])),ci=a[2]?I(V(a[2])):1;
if(!a[2]&&h==1&&w>1)[ri,ci]=[1,ri];
if(ri<1||ci<1)E(0);if(ri>h||ci>w)E(4);
return G((r1+ri-1)*26+c1+ci-1)
},
MATCH:a=>{
R(a,2,3);let v=V(a[0]);if(v==null)E(3);
let[r1,c1,r2,c2]=X(a[1]),t=a[2]?M.sign(I(V(a[2]))):1;
if(r2>r1&&c2>c1)E(3);
return L(v,r1,c1,r2,c2,t)
},
CONCAT:a=>{let o='';for(let x of a)A(x)?Q(x,id=>{o+=S(G(id))}):o+=S(V(x));return o},
LEFT:a=>LR(a,1),RIGHT:a=>LR(a,0),LEN:a=>(R(a,1),S(V(a[0])).length),
DATE:a=>{
R(a,3);let y=I(V(a[0])),m=I(V(a[1])),d=I(V(a[2]));
if(y<1900||y>9999)E(1);
let s=Date.UTC(y,m-1,d)/864e5+25569;
return F_(s)&&s>=61&&s<=2958465?s:E(1)
},
YEAR:a=>DT(a,0),MONTH:a=>DT(a,1),DAY:a=>DT(a,2)
},
CP=(src,dp)=>{
let tk=src.match(/"(?:[^"]|"")*"|\d+(?:\.\d+)?|[$A-Za-z_][$A-Za-z0-9_]*|<=|>=|<>|[^\s]/g)||[],p=0,
ex=(mp=1)=>{let l=pc();while(PR(tk[p])>=mp){let o=tk[p++],x=l,r=ex(PR(o)+1);l=()=>BI(o,x,r)}return l},
pc=()=>{let x=sg();while(tk[p]=='%'){p++;let y=x;x=()=>{let r=N(V(y))/100;return F_(r)?r||0:E(1)}}return x},
sg=()=>{let t=tk[p];if(t=='+'||t=='-'){p++;let x=sg();return t=='+'?()=>V(x):()=>-N(V(x))||0}return pr()},
pr=()=>{
let t=tk[p++];
if(t=='('){let x=ex();p++;return x}
if(t[0]=='"'){let s=t.slice(1,-1).replaceAll('""','"');return()=>s}
if(t[0]>='0'&&t[0]<='9'){let n=+t;return()=>n}
if(tk[p]=='('){
p++;let a=[];if(tk[p]!=')')do a.push(ex());while(tk[p]==','&&++p);p++;
let k=t.toUpperCase();return()=>FN[k]?FN[k](a):E(5)
}
let r1=P(t);
if(r1){
if(tk[p]==':'){p++;let r2=P(tk[p++]),b=[M.min(r1[0],r2[0]),M.min(r1[1],r2[1]),M.max(r1[0],r2[0]),M.max(r1[1],r2[1])];dp.push(b);return b}
dp.push(r1);return r1
}
let u=t.toUpperCase();return u=='TRUE'?()=>!0:u=='FALSE'?()=>!1:()=>E(5)
};
return ex()
};
for(let ln of txt.split('\n')){
if(!ln)continue;
let[ref,c]=ln.split('\t'),[r,col]=P(ref),id=r*26+col;
ids.push(id);
if(c[0]=='='){let d=[];fn[id]=CP(c.slice(1),d);dep[id]=d;ord.push(id)}
else val[id]=c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c||0:c
}
ids.sort((a,b)=>a-b);
let push=(id,stk)=>{for(let d of dep[id])Q(d,tid=>{if(tid in fn)stk.push(tid)})};
for(let st of ord){
let vis={},stk=[];push(st,stk);
while(stk.length){
let cur=stk.pop();
if(cur==st){val[st]={e:C[6]};break}
if(!(cur in vis))vis[cur]=1,push(cur,stk)
}
}
return ord.map(id=>{
let v;try{v=G(id)}catch(e){v={e}}
return`${String.fromCharCode(65+id%26)}${id/26|0}\t${v?.e||(v==null?0:T(v)=='s'?JSON.stringify(v):T(v)=='b'?(v+'').toUpperCase():v||0)}\n`
}).join('')
};
let IN=process.env.MAKEFUN_INPUT_DIR??'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of fs.readdirSync(IN).sort()){
fs.mkdirSync(`${OUT}/${id}`,{recursive:true});
fs.writeFileSync(`${OUT}/${id}/values.txt`,solve(fs.readFileSync(`${IN}/${id}/workbook.txt`,'utf8')))
}
