import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=i=>({e:['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'][i]});
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const _n=v=>typeof v=='number',_s=v=>typeof v=='string',_b=v=>typeof v=='boolean';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?)(?::(\$?[A-Z]\$?[1-9]\d?\d?))?(?!\w|[.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const parse=src=>{const t=[...src.matchAll(R)];let i=0;const is=v=>t[i]?.[6]==v;const bin=(x,o)=>()=>{let a=x();while(o.includes(t[i]?.[6]))a=[6,t[i++][6],a,x()];return a;};const prim=()=>{const x=t[i++];if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const A=at(x[3].replaceAll('$','')),B=at((x[4]||x[3]).replaceAll('$',''));return x[4]?[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:[1,A[0],A[1]];}if(x[5]){const w=x[5].toUpperCase();if(is('(')){i++;const a=[];for(;!is(')');a.push(cmp()))is(',')&&i++;i++;return[3,w,a];}return[w=='TRUE'||w=='FALSE'?0:4,w=='TRUE'];}const e=cmp();i++;return e;};const pct=()=>{let a=is('-')||is('+')?[5,t[i++][6],pct()]:prim();for(;is('%');i++)a=[5,'%',a];return a;};const cmp=['^','*/','+-','&','=<> <= >='].reduce((x,o)=>bin(x,o),pct);return cmp();};
const civil=(z,k)=>+new Date(-2209161600000+z*864e5).toISOString().slice(0,10).split('-')[k];
const wb=text=>{
const cells=[],L=[],F=[];
for(const l of text.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),x={};if(s[0]=='='){x.a=parse(s.slice(1));L.push(r);F.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':(/^-?\d+(\.\d+)?$/.test(s)?+s:s);cells[x.k=+r.slice(1)*32+r.charCodeAt(0)-64]=x;}
for(const f of F){const s=new Set();const w=n=>{if(n[0]==1){const g=cells[n[2]*32+n[1]];if(g&&g.a)s.add(g);return;}if(n[0]==2){for(const g of F){const c=g.k%32,r=g.k/32|0;if(c>=n[1]&&c<=n[3]&&r>=n[2]&&r<=n[4])s.add(g);}return;}for(const y of n)if(Array.isArray(y))w(y);};w(f.a);f.d=s;}
for(const f of F){const s=[f],k=[f];while(k.length){const v=k.pop();for(const w of v.d){if(w===f){f.c=1;k.length=0;break;}s.includes(w)||(s.push(w),k.push(w));}}}
const fin=x=>isFinite(x)?x:E(4);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,n,t,c,v;
const N=v=>_n(v)?v:v==null?0:v&&v.e?v:_b(v)?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:E(0);
const T=v=>_s(v)?v:v==null?'':v&&v.e?v:_b(v)?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)));
const Bo=v=>_b(v)?v:v&&v.e?v:v==null?false:_n(v)?v!=0:(v=v.toLowerCase())=='true'?true:v=='false'?false:E(0);
const Z=(a,b)=>a==null?(_n(b)?0:_s(b)?'':!1):a;
const ord=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=_n(a)?0:_s(a)?1:2,y=_n(b)?0:_s(b)?1:2;if(x-y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const get=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.a?x.v:x.c?E(5):x.v??(x.v=ev(x.a)??0);};
const rc=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x.e||typeof x!=typeof v)continue;const o=ord(x,v);if(t?o*t<=0:o==0){if(!t)return k;f=k;}else if(t)break;}return f;};
const ck=(a,l,h)=>a.length<l||a.length>h;
const S=x=>x.reduce((s,v)=>s+v,0);
const G=f=>a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?all(q):[ev(n)]){const x=q?v:N(v);if(x&&x.e)return x;if(_n(x))o.push(x);}}return f(o);};
const ZI=(a,k)=>(v=N(ev(a[k])))&&v.e?v:Math.trunc(v);
let Q;
const VL=(a,l,h)=>{if(ck(a,l,h))return E(0);v=ev(a[0]);if(v&&v.e)return v;if(v==null)return E(3);return(Q=rc(a[1]))?v:E(0);};
const side=(a,l)=>{if(ck(a,1,2))return E(0);const t=T(ev(a[0]));if(t&&t.e)return t;n=a[1]?ZI(a,1):1;if(n&&n.e||n<0)return n&&n.e?n:E(0);return l?t.slice(0,n):n?t.slice(-n):'';};
const part=(a,k)=>a.length-1?E(0):(n=N(ev(a[0])),n&&n.e?n:(n=Math.floor(n),n<61||n>2958465?E(4):civil(n,k)));
const FN={SUM:G(x=>fin(S(x))),AVERAGE:G(x=>x.length?fin(S(x)/x.length):E(1)),MIN:G(x=>x.length?Math.min(...x):0),MAX:G(x=>x.length?Math.max(...x):0),COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+all(q).filter(_n).length;const v=ev(x);return n+(_n(v)||_b(v)||_s(v)&&!N(v).e);},0),IF:a=>ck(a,2,3)?E(0):(c=Bo(ev(a[0])),c&&c.e?c:c?ev(a[1]):a[2]?ev(a[2]):false),VLOOKUP:a=>{const v=VL(a,3,4);if(v&&v.e)return v;const q=Q,col=ZI(a,2),ap=a[3]?Bo(ev(a[3])):true;if(col&&col.e||ap&&ap.e)return col&&col.e?col:ap;if(col<1)return E(0);if(col>q[2]-q[0]+1)return E(2);q[2]=q[0];const k=look(v,all(q),ap?1:0);return k<0?E(3):get(q[0]+col-1,q[1]+k);},INDEX:a=>{if(ck(a,2,3))return E(0);const q=rc(a[0]);if(!q)return E(0);let row=ZI(a,1),col=1;if(row&&row.e)return row;if(a[2]){if((col=ZI(a,2))&&col.e)return col;}else if(q[1]==q[3]&&q[2]>q[0])col=row,row=1;if(row<1||col<1)return E(0);if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E(2);return get(q[0]+col-1,q[1]+row-1);},MATCH:a=>{const v=VL(a,2,3);if(v&&v.e)return v;const q=Q;let t=a[2]?ZI(a,2):1;if(t&&t.e)return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return E(3);const k=look(v,all(q),t);return k<0?E(3):k+1;},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){t=T(v);if(t&&t.e)return t;s+=t;}}return s;},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>a.length-1?E(0):(t=T(ev(a[0])),t&&t.e?t:t.length),DATE:a=>{if(a.length-3)return E(0);const p=a.map((x,i)=>ZI(a,i));for(const v of p)if(v&&v.e)return v;const[y,m,d]=p;if(y<1900||y>9999)return E(4);const s=(new Date(0).setUTCFullYear(y,m-1,d)+2209161600000)/864e5;return s>=61&&s<=2958465?s:E(4);},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const H=[n=>n[1],n=>get(n[1],n[2]),()=>E(0),n=>Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):E(6),()=>E(6),n=>{let v=ev(n[2]);if(n[1]=='+')return v;v=N(v);if(v&&v.e)return v;return n[1]=='%'?v/100:-v||0;},n=>bin(n[1],ev(n[2]),ev(n[3]))];
const ev=n=>H[n[0]](n);
function bin(op,a,b){if(op=='&'){const s=T(a),t=T(b);return s&&s.e?s:t&&t.e?t:s+t;}if('<>='.includes(op[0])){if(a&&a.e)return a;if(b&&b.e)return b;const o=ord(a,b);return o<0?op[0]=='<':o>0?op[0]=='>'||op=='<>':op.includes('=');}const x=N(a),y=N(b);if(x&&x.e)return x;if(y&&y.e)return y;return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):op=='/'?y?fin(x/y):E(1):x?isNaN(x**y)?E(4):fin(x**y):y?y<0?E(1):0:E(4);}
const fmt=v=>v&&v.e?v.e:_b(v)?v?'TRUE':'FALSE':_s(v)?JSON.stringify(v):v+'';
return L.map(r=>r+'\t'+fmt(get(at(r)[0],at(r)[1]))+'\n').join('');};
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
