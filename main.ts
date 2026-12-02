import f from'fs';
let E=(i=0)=>{throw{e:'#'+'VALUE!,NUM!,DIV/0!,N/A,REF!,NAME?'.split(',')[i]}},M=Math,R=v=>isFinite(v)?v||0:E(1),U=String.fromCharCode,Z=x=>'nsb'.indexOf((typeof x)[0]),l=s=>s.toLowerCase(),P=s=>(s=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(s))&&[+s[2],s[1].charCodeAt()],Y=o=>o&&'=<>&  +- */ ^'.indexOf(o[0])/3+1|0,F='sum average min max count concat if vlookup index match left right len date year month day'.split(' '),{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let d of f.readdirSync(A)){
let C={},D={},o=O+'/'+d,t='',
G=(k,v=C[k])=>{try{if(v?.call)return C[k]=v()}catch(e){throw C[k]=e}if(v?.e)throw v;return v},
V=n=>n?.map?n[2]?E():G(U(n[1])+n[0]):n?.call?n():n,
H=([a,b,c=a,e=b],m=[],j)=>{for(;a<=c;a++)for(j=b;j<=e;j++)m.push(U(j)+a);return m},
N=v=>Z(v=V(v))-1?+v||0:(v=v.match(/^\s*([+-]?(\d+\.?|\.\d)\d*(e[+-]?\d+)?)\s*(%?)\s*$/i))?R(v[1]/100**!!v[4]):E(),
I=v=>(v=N(v))-v%1||0,
S=v=>(v=V(v))==null?'':Z(v)==1?v:Z(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
B=(v,e)=>Z(v=V(v))-1?!!v:/^(true|false)$/i.test(v)?!v[4]:E(e),
K=(a,b,e=[0,'',!1])=>(a??=e[Z(b)],b??=e[Z(a)],Z(a)-Z(b)||(Z(a)==1&&(a=l(a),b=l(b)),a<b?-1:+(a>b))),
L=(v,q,t,r,i=0,u)=>{for(let k of H(q))try{i++;if(Z(u=G(k))==Z(v)&&(u=K(u,v),t?u*t>0||(r=i,0):!u&&(r=i)))break}catch{}return r||E(3)},
J=(k,a,[x,y,z,w]=a,i=F.indexOf(k),q=+'23221113111'[i-6],s=0,v,n=0)=>{i<0&&E(5);(a.length<q||a.length>q+(i<12))&&E();if(i<6){let u=[],o='';for(let e of a)for(let j of e.map?H(e):[e])try{v=e.map?G(j):V(j);i>4?o+=S(v):(e.map?!Z(v):i-4||v!=null)&&(n=u.push(v=N(v)),s+=v)}catch(r){if(i-4)throw r}return i>4?o:i>3?n:i<2?R(i?n?s/n:E(2):s):n&&(i<3?M.min:M.max)(...u)||0}if(i==6)return B(x)?V(y):z?V(z):!1;if(i<10){v=i-8&&(V(x)??E(3));let t=i-8?y:x,[r,c,W=r,X=c]=t?.map?t:E(),h=W-r,g=X-c,p;if(i==9)return q=z?I(z):1,h&&g?E(3):L(v,t,q);p=i>7?I(y)-1:0;q=z?I(z)-1:0;i>7?!z&&!h&&g&&([p,q]=[0,p]):w=!w||B(w);return p<0||q<0?E():p>h||q>g?E(4):G(U(c+q)+(r+(i==7?L(v,[r,c,W,c],+w)-1:p)))}if(i<13)return s=S(x),q=y?I(y):1,i>11?s.length:q<0?E():i<11?s.slice(0,q):q?s.slice(-q):'';s=i<14?(x=I(x),y=I(y),z=I(z),x<1900||x>9999?E(1):Date.UTC(x,y-1,z)/864e5+25569):N(x);return s>=61&&s<2958466?i<14?s:+new Date(((s|0)-25569)*864e5).toISOString().split(/\D/)[i-14]:E(1)},
y=(s,u,v)=>D[u].some(d=>H(d).some(k=>D[k]&&(k==s||!v[k]&&(v[k]=1,y(s,k,v)))));
(f.readFileSync(A+'/'+d+'/workbook.txt')+'').replace(/(.+)\t(.*)/g,(_,m,c)=>{if(c[0]=='='){let z=D[m]=[],k=c.match(/"([^"]|"")*"|\d+(\.\d+)?|[\w$]+|<=|>=|<>|\S/g),p=1,e=(m=1,u=g())=>{for(;Y(k[p])>=m;){let o=k[p++],x=u,r=e(Y(o)+1);u=(a,b)=>o=='&'?S(x)+S(r):Y(o)<2?o.includes('<=>'[1+M.sign(K(V(x),V(r)))]):R((a=N(x),b=N(r),o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b?a/b:E(2):!a&&b<=0?E(b?2:1):a**b))}return u},g=(t=k[p],j,x=t=='+'||t=='-'?(p++,j=g(),()=>t=='+'?V(j):-N(j)||0):q())=>{for(;k[p]=='%';p++){let b=x;x=()=>N(b)/100||0}return x},q=(t=k[p++],r)=>{if(t=='(')return r=e(),p++,r;if(k[p]=='('){for(r=[],p++;k[p]!=')';k[p]==','&&p++)r.push(e());return p++,()=>J(l(t),r)}if(r=P(t)){if(k[p]==':'){let[a,b]=r,[u,j]=P(k[++p]);p++;r=[a<u?a:u,b<j?b:j,a>u?a:u,b>j?b:j]}return z.push(r),r}return()=>t<'#'?t.slice(1,-1).replace(/""/g,'"'):+t>=0?+t:B(t,5)},w=e();C[m]=()=>V(w)}else C[m]=c[0]=="'"?c.slice(1):/^(TRUE|FALSE|-?\d+(\.\d+)?)$/.test(c)?c<'A'?+c||0:!c[4]:c});
for(let k in D)y(k,k,{})&&(C[k]={e:'#CIRC!'});
f.mkdirSync(o,{recursive:!0});
for(let k in D){try{G(k)}catch{}let v=C[k];t+=`${k}\t${v?.e||(Z(v)>1?S(v):JSON.stringify(v??0))}\n`}
f.writeFileSync(o+'/values.txt',t)
}
