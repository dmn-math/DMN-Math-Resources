/* Exact Indices arithmetic and generators adapted from the supplied Equation Lab HTML. */
(function(global){'use strict';
const randint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let x=a<0n?-a:a,y=b;while(y){[x,y]=[y,x%y]}return {n:a/x,d:b/x}};
const add=(a,b)=>rat(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>rat(-a.n,a.d),sub=(a,b)=>add(a,neg(b)),times=(a,b)=>rat(a.n*b.n,a.d*b.d),divide=(a,b)=>rat(a.n*b.d,a.d*b.n);
const R1=rat(1),base=(c=R1,e={})=>({c,e});
function multiply(a,b){const e={...a.e};for(const [v,n] of Object.entries(b.e))e[v]=add(e[v]||rat(0),n);return base(times(a.c,b.c),e)}
function reciprocal(a){const e={};for(const [v,n] of Object.entries(a.e))e[v]=neg(n);return base(divide(R1,a.c),e)}
function rootInt(value,n){if(value<0n)throw Error('positive bases required');let lo=0n,hi=value+1n;while(lo+1n<hi){const mid=(lo+hi)/2n;if(mid**BigInt(n)<=value)lo=mid;else hi=mid}if(lo**BigInt(n)!==value)throw Error('irrational coefficient');return lo}
function raise(a,p){const n=Number(p.d);if(n>32)throw Error('power too large');const abs=p.n<0n?-p.n:p.n;if(abs>128n)throw Error("Power too large.");let cn=rootInt(a.c.n,n)**abs,cd=rootInt(a.c.d,n)**abs;if(p.n<0n)[cn,cd]=[cd,cn];const e={};for(const [v,k] of Object.entries(a.e))e[v]=times(k,p);return base(rat(cn,cd),e)}
function parse(input){if(String(input).length>450)throw Error("Use a shorter expression.");const raw=input.toLowerCase().replace(/[\s\u200b]/g,'').replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('²','^2').replaceAll('√','sqrt');const tok=raw.match(/sqrt|root|\d+|[a-z]|[()+\-*/^,]/g);if(!tok||tok.join('')!==raw)throw Error('Use the maths keys or the notation guide.');const t=[];for(let j=0;j<tok.length;j++){const prev=tok[j-1],next=tok[j];if(j&&(prev===')'||/^[a-z0-9]$/.test(prev)||/^\d+$/.test(prev))&&(next==='('||/^[a-z0-9]$/.test(next)||/^\d+$/.test(next))&&!((prev==='sqrt'||prev==='root')&&next==='('))t.push('*');t.push(next)}let i=0;
 function atom(){const v=t[i++];if(v==='-')return multiply(base(rat(-1)),expression(3));if(v==='+')return expression(3);if(v==='('){const result=expression(0);if(t[i++]!==')')throw Error('Close the brackets.');return result}if(v==='sqrt'||v==='root'){if(t[i++]!=='(')throw Error('Use brackets for the root.');const a=expression(0);let n=base(rat(2));if(v==='root'){if(t[i++]!==',')throw Error('Include the root number.');n=expression(0)}if(t[i++]!==')'||Object.keys(n.e).length)throw Error('Close the root.');return raise(a,divide(R1,n.c))}if(/^\d+$/.test(v||'')){if(v.length>8)throw Error('Number too large.');return base(rat(BigInt(v)));}if(/^[a-z]$/.test(v||''))return base(R1,{[v]:R1});throw Error('Complete the expression.')}
 function expression(min){let left=atom();while(i<t.length){const op=t[i],prec=op==='+'||op==='-'?1:op==='*'||op==='/'?2:op==='^'?4:0;if(prec<min||!prec)break;i++;const right=expression(prec+(op==='^'?0:1));if(op==='^'){if(Object.keys(right.e).length)throw Error('The exponent must be a number.');left=raise(left,right.c)}else if(op==='*')left=multiply(left,right);else if(op==='/')left=multiply(left,reciprocal(right));else {if(Object.keys(left.e).length||Object.keys(right.e).length)throw Error('Combine like bases with multiplication or division.');left=base(op==='+'?add(left.c,right.c):sub(left.c,right.c))}}return left}
 const out=expression(0);if(i!==t.length)throw Error('Check the brackets and symbols.');return out}
function eq(a,b){if(a.c.n!==b.c.n||a.c.d!==b.c.d)return false;return [...new Set([...Object.keys(a.e),...Object.keys(b.e)])].every(v=>{const x=a.e[v]||rat(0),y=b.e[v]||rat(0);return x.n===y.n&&x.d===y.d})}
const expTex=e=>e.d===1n?String(e.n):String.raw`\frac{${e.n}}{${e.d}}`;
function answerTex(m){let top=[],bottom=[];if(m.c.n!==1n||!Object.values(m.e).some(e=>e.n>0n))top.push(String(m.c.n));if(m.c.d!==1n)bottom.push(String(m.c.d));for(const [v,e] of Object.entries(m.e).sort(([a],[b])=>a.localeCompare(b))){if(e.n===0n)continue;const n=e.n<0n?neg(e):e;const term=v+(n.n===n.d?'':`^{${expTex(n)}}`);(e.n<0n?bottom:top).push(term)}const numerator=top.join('')||'1';return bottom.length?String.raw`\frac{${numerator}}{${bottom.join('')}}`:numerator}
function texMath(tex){let i=0;const wrap=x=>`<mrow>${x}</mrow>`,group=()=>{if(tex[i]==='{'){i++;const x=seq('}');i++;return wrap(x)}const x=atom();return x};function atom(){if(tex[i]==='\\'){i++;const match=/^[a-z]+/.exec(tex.slice(i));if(!match)return '<mo>\\</mo>';const cmd=match[0];i+=cmd.length;if(cmd==='frac')return `<mfrac>${group()}${group()}</mfrac>`;if(cmd==='sqrt'){let degree=null;if(tex[i]==='['){i++;degree=seq(']');i++}const inside=group();return degree?`<mroot>${inside}${wrap(degree)}</mroot>`:`<msqrt>${inside}</msqrt>`}if(cmd==='times')return '<mo>×</mo>';if(cmd==='div')return '<mo>÷</mo>';if(cmd==='left'||cmd==='right')return atom();return `<mi>${cmd}</mi>`}const v=tex[i++];if(!v)return '';if(/\d/.test(v)){let digits=v;while(i<tex.length&&/\d/.test(tex[i]))digits+=tex[i++];return `<mn>${digits}</mn>`}if(/[a-z]/i.test(v))return `<mi>${v}</mi>`;return `<mo>${v==='-'?'−':v}</mo>`}
 function seq(stop){let parts=[];while(i<tex.length&&tex[i]!==stop){if(/\s/.test(tex[i])){i++;continue}if(tex[i]==='^'){i++;const previous=parts.pop()||'<mi>?</mi>';parts.push(`<msup>${previous}${group()}</msup>`);continue}if(tex[i]==='{'){parts.push(group());continue}parts.push(atom())}return parts.join('')};return `<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" aria-label="${tex.replaceAll('&','&amp;').replaceAll('"','&quot;')}">${wrap(seq())}</math>`}
function question(tex,ascii,hint,rootOnly=false,vars=null){tex=tex.replace(/\^\{1\}(?!\d)/g,'');ascii=ascii.replace(/\^1(?!\d)/g,'');const expected=parse(ascii);return {tex,ascii,hint,expected,rootOnly,vars:vars||[...new Set((ascii.match(/[a-z]/g)||[]).filter(c=>c!=='s'&&c!=='q'))]}}
const mixedRules={
 multiply:String.raw`\frac{A}{B}\times\frac{C}{D}=\frac{AC}{BD}`,
 divide:String.raw`\frac{A}{B}\div\frac{C}{D}=\frac{A}{B}\times\frac{D}{C}`,
 rational:String.raw`\left(\frac{A}{B}\right)^{\frac{m}{n}}=\frac{A^{\frac{m}{n}}}{B^{\frac{m}{n}}}`,
 negative:String.raw`\left(\frac{A}{B}\right)^{-\frac{m}{n}}=\left(\frac{B}{A}\right)^{\frac{m}{n}}`,
 zero:String.raw`A^0=1`
};
function mixedQuestion(tex,ascii,hint,type,note){return {...question(tex,ascii,hint),rule:mixedRules[type],note}}
function generateMixed(index){
 const make=(tex,ascii,hint,type,note)=>mixedQuestion(tex,ascii,hint,type,note);
 const preset=[
  [String.raw`\frac{6a^3b}{5}\times\frac{10a^2}{3b}`,'(6*a^3*b/5)*(10*a^2/(3*b))','Multiply the numerators and denominators, then cancel b and simplify the coefficient.','multiply','Multiply two algebraic fractions, then combine like bases.'],
  [String.raw`\frac{6a^3b}{5}\div\frac{3a^2}{10b}`,'(6*a^3*b/5)/(3*a^2/(10*b))','Multiply by the reciprocal of the second fraction.','divide','Divide two algebraic fractions, then combine like bases.'],
  [String.raw`\frac{4x^2y}{3}\div\frac{2y^3}{x}`,'(4*x^2*y/3)/(2*y^3/x)','Multiply by the reciprocal, then combine the powers of x and y.','divide','Divide two algebraic fractions, then combine like bases.'],
  [String.raw`\frac{18x^3y^3}{5z^3}\div\frac{3x^5z}{10y^2}`,'(18*x^3*y^3/(5*z^3))/(3*x^5*z/(10*y^2))','Multiply by the reciprocal and simplify each letter separately.','divide','Divide two algebraic fractions, then combine like bases.'],
  [String.raw`\left(\frac{27a^6}{8b^9}\right)^{\frac{2}{3}}`,'(27*a^6/(8*b^9))^(2/3)','Take the cube root of the numerator and denominator, then square.','rational','Apply a rational index to a quotient.'],
  [String.raw`\left(\frac{16x^8}{y^4}\right)^{-\frac{1}{2}}`,'(16*x^8/y^4)^(-1/2)','Invert the quotient, then take the square root.','negative','Use a negative rational index on a quotient.'],
  [String.raw`\left(\frac{54a^6}{2b^9}\right)^{\frac{2}{3}}`,'(54*a^6/(2*b^9))^(2/3)','Cancel the common integer factor before taking the cube root.','rational','Simplify the quotient before applying its rational index.'],
  [String.raw`\left(\frac{8x^6}{27y^9}\right)^{\frac{2}{3}}\times\frac{3y^2}{x}`,'(8*x^6/(27*y^9))^(2/3)*(3*y^2/x)','Simplify the rational power first, then multiply and collect like bases.','rational','Combine a rational index with multiplication.'],
  [String.raw`a^0`,'a^0','A non-zero base to the power of zero is 1.','zero','Apply the zero-index law to one letter.'],
  [String.raw`(2a)^0`,'(2*a)^0','The whole bracket is a non-zero base.','zero','Apply the zero-index law to a product.'],
  [String.raw`\left(\frac{2ab}{c}\right)^0`,'(2*a*b/c)^0','The whole quotient is a non-zero base.','zero','Apply the zero-index law to a quotient.'],
  [String.raw`\left(\frac{2ab}{c}\right)^0\times\frac{6a^3c}{3a^2b}`,'(2*a*b/c)^0*(6*a^3*c/(3*a^2*b))','Replace the zero-index factor with 1, then simplify the remaining fraction.','zero','Combine a zero index with algebraic fractions.']
 ];
 if(index<preset.length)return make(...preset[index]);
 const [u,w,z]=index%2?['x','y','z']:['a','b','c'];
 const p=randint(2,5),q=randint(2,5),r=randint(1,3),s=randint(1,3),k=randint(2,5),j=randint(2,5),factor=randint(2,6);
 const type=(index-preset.length)%8;
 if(type===0){const A=2*k,B=3*j,C=3*j,D=k;return make(String.raw`\frac{${A}${u}^{${p}}${w}^{${q}}}{${B}${z}^{${r}}}\times\frac{${C}${u}^{${s}}${z}^{${r+1}}}{${D}${w}^{${s}}}`,`(${A}*${u}^${p}*${w}^${q}/(${B}*${z}^${r}))*(${C}*${u}^${s}*${z}^${r+1}/(${D}*${w}^${s}))`,'Multiply the numerators and denominators, then cancel integer factors and collect powers.','multiply','Multiply two algebraic fractions, then combine like bases.')}
 if(type===1){const A=2*k,B=3*j,C=k,D=3*j;return make(String.raw`\frac{${A}${u}^{${p}}${w}^{${q}}}{${B}${z}^{${r}}}\div\frac{${C}${u}^{${s}}${z}^{${r+1}}}{${D}${w}^{${s}}}`,`(${A}*${u}^${p}*${w}^${q}/(${B}*${z}^${r}))/(${C}*${u}^${s}*${z}^${r+1}/(${D}*${w}^${s}))`,'Multiply by the reciprocal of the second fraction.','divide','Divide two algebraic fractions, then combine like bases.')}
 const degree=index%2?3:2,exponent=degree===3?2:1;
 const powerTex=String.raw`\frac{${exponent}}{${degree}}`,powerAscii=`(${exponent}/${degree})`;
 const top=k**degree,bottom=j**degree;
 const fractionTex=String.raw`\frac{${top}${u}^{${degree*p}}}{${bottom}${w}^{${degree*q}}}`;
 const fractionAscii=`${top}*${u}^${degree*p}/(${bottom}*${w}^${degree*q})`;
 if(type===2)return make(String.raw`\left(${fractionTex}\right)^{${powerTex}}`,`(${fractionAscii})^${powerAscii}`,'Take the indicated root of both parts, then raise them to the numerator of the index.','rational','Apply a rational index to a quotient.');
 if(type===3)return make(String.raw`\left(${fractionTex}\right)^{-${powerTex}}`,`(${fractionAscii})^(-${exponent}/${degree})`,'Invert the quotient first, then apply the positive rational index.','negative','Use a negative rational index on a quotient.');
 if(type===4)return make(String.raw`\left(\frac{${factor*top}${u}^{${degree*p}}}{${factor*bottom}${w}^{${degree*q}}}\right)^{${powerTex}}`,`(${factor*top}*${u}^${degree*p}/(${factor*bottom}*${w}^${degree*q}))^${powerAscii}`,'Cancel the common integer factor before applying the rational index.','rational','Simplify the quotient before applying its rational index.');
 if(type===5)return make(String.raw`\left(${fractionTex}\right)^{${powerTex}}\times\frac{${j}${w}^{${s}}}{${k}${u}^{${r}}`,`(${fractionAscii})^${powerAscii}*(${j}*${w}^${s}/(${k}*${u}^${r}))`,'Apply the rational index first, then multiply and combine powers.','rational','Combine a rational index with multiplication.');
 if(type===6){const form=Math.floor((index-preset.length)/8)%3;
  if(form===0)return make(String.raw`${u}^0`,`${u}^0`,'Any non-zero letter to the power of zero is 1.','zero','Apply the zero-index law to one letter.');
  if(form===1)return make(String.raw`(${k}${u})^0`,`(${k}*${u})^0`,'Apply the power of zero to the entire bracket.','zero','Apply the zero-index law to a product.');
  return make(String.raw`\left(\frac{${k}${u}${w}}{${z}}\right)^0`,`(${k}*${u}*${w}/${z})^0`,'Apply the power of zero to the entire quotient.','zero','Apply the zero-index law to a quotient.');
 }
 return make(String.raw`\left(\frac{${k}${u}${w}}{${z}}\right)^0\times\frac{${j}${u}^{${p}}${z}}{${k}${u}^{${r}}${w}}`,`(${k}*${u}*${w}/${z})^0*(${j}*${u}^${p}*${z}/(${k}*${u}^${r}*${w}))`,'Replace the zero-index factor with 1, then simplify the remaining fraction.','zero','Combine a zero index with algebraic fractions.');
}
function generate(level,index){const p=randint(2,7),q=randint(2,5),c=randint(2,5),d=randint(2,5),v=['x','y','z','a','b','c'][index%6],w=({x:'y',y:'z',z:'x',a:'b',b:'c',c:'a'})[v];let tex,ascii,hint='';
 if(level===7&&index===2)return question(String.raw`\left(\frac{64x^6}{y^3}\right)^{\frac{2}{3}}`,'(64*x^6/y^3)^(2/3)','Take the cube root of the numerator and denominator, then square.');
 if(level===7&&index===3)return question(String.raw`\left(\frac{x^8}{y^6}\right)^{-\frac{3}{2}}`,'(x^8/y^6)^(-3/2)','The negative power inverts the fraction. Then take the square root and cube.');
 if(level===7&&index===4)return question(String.raw`\left(\frac{a^9}{27b^{15}}\right)^{\frac{1}{3}}`,'(a^9/(27*b^15))^(1/3)','Take the cube root of each factor.');
 if(level===7&&index===5)return question(String.raw`\left(\frac{16x^8}{y^{12}}\right)^{\frac{1}{4}}`,'(16*x^8/y^12)^(1/4)','Take the fourth root of the coefficient and powers.');
 if(level===0){if(index===0)return question(String.raw`3y^5\times5y^3`,'3*y^5*5*y^3','Multiply the coefficients, then add the exponents of y.');tex=String.raw`${c}${v}^{${p}}\times${d}${v}^{${q}}`;ascii=`${c}*${v}^${p}*${d}*${v}^${q}`;hint='Multiply the coefficients and add exponents for the shared base.'}
 if(level===1){const n=p+q;if(index%3===0){tex=String.raw`\frac{${v}^{${n}}}{${v}^{${q}}}`;ascii=`${v}^${n}/${v}^${q}`}else{tex=String.raw`\frac{${c*d}${v}^{${n}}}{${d}${v}^{${q}}}`;ascii=`${c*d}*${v}^${n}/(${d}*${v}^${q})`}hint='Divide the coefficients, then subtract the denominator exponent.'}
 if(level===2){tex=String.raw`\left(${v}^{${p}}\right)^{${q}}`;ascii=`(${v}^${p})^${q}`;hint='Multiply the inner exponent by the outside exponent.'}
 if(level===3){tex=String.raw`\left(${c}${v}^{${p}}\right)^{${q}}`;ascii=`(${c}*${v}^${p})^${q}`;hint='Raise both the coefficient and the variable power.'}
 if(level===4){tex=String.raw`\left(\frac{${c}${v}^{${p}}}{${d}${w}^{${q}}}\right)^{${index%2?3:2}}`;ascii=`(${c}*${v}^${p}/(${d}*${w}^${q}))^${index%2?3:2}`;hint='Apply the outside power to the entire numerator and denominator.'}
 if(level===5){if(index%3===0){tex=String.raw`a^0`;ascii='a^0'}else if(index%3===1){tex=String.raw`${v}^0`;ascii=`${v}^0`}else{tex=String.raw`\frac{${v}^{${p}}}{${v}^{${p}}}`;ascii=`${v}^${p}/${v}^${p}`}hint='A non-zero base to the power of zero is 1.'}
 if(level===6){if(index%3===0){tex=String.raw`${v}^{-${p}}`;ascii=`${v}^(-${p})`}else if(index%3===1){tex=String.raw`\frac{${v}^{${p}}}{${v}^{${p+q}}}`;ascii=`${v}^${p}/${v}^${p+q}`}else{tex=String.raw`\frac{${c}${v}^{-${p}}}{${d}${w}^{-${q}}}`;ascii=`${c}*${v}^(-${p})/(${d}*${w}^(-${q}))`}hint='Move factors with negative exponents across the fraction bar to write positive exponents.'}
 if(level===7){const kind=index===0?0:index===1?1:index===2?2:index===3?3:(index-4)%3+2;if(kind===0){tex=String.raw`${v}^{\frac{1}{2}}`;ascii=`${v}^(1/2)`;hint='Use square root notation: sqrt(x) or √x.';return question(tex,ascii,hint,true,[v])}if(kind===1){tex=String.raw`\left(${v}^{${3*q}}\right)^{\frac{1}{3}}`;ascii=`(${v}^${3*q})^(1/3)`;hint='Take the cube root of the inner power.'}if(kind===2){const root=3,outer=2,k=randint(2,5);tex=String.raw`\left(\frac{${k**root}${v}^{${root*p}}}{${w}^{${root*q}}}\right)^{\frac{${outer}}{${root}}}`;ascii=`(${k**root}*${v}^${root*p}/${w}^${root*q})^(${outer}/${root})`;hint='Take the cube root of the coefficient and the variable powers, then square.'}if(kind===3){tex=String.raw`\left(\frac{x^{${2*p}}}{y^{${2*q}}}\right)^{-\frac{3}{2}}`;ascii=`(x^${2*p}/y^${2*q})^(-3/2)`;hint='The negative power turns the fraction upside down. Then take its square root and cube.'}if(kind===4){const root=randint(3,4),k=randint(2,4);tex=String.raw`\left(\frac{${v}^{${root*p}}}{${k**root}${w}^{${root*q}}}\right)^{\frac{1}{${root}}}`;ascii=`(${v}^${root*p}/(${k**root}*${w}^${root*q}))^(1/${root})`;hint='Take the indicated root of the numerator and denominator.'}}
 if(level===8)return generateMixed(index);
 return question(tex,ascii,hint)}

function signature(value){return JSON.stringify([String(value.c.n),String(value.c.d),Object.entries(value.e).filter(([,e])=>e.n!==0n).sort(([a],[b])=>a.localeCompare(b)).map(([v,e])=>[v,String(e.n),String(e.d)])]);}
function readShape(source){
 const raw=source.replaceAll('²','^2').replaceAll('√','sqrt').replace(/[\s\u200b]/g,'').replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').toLowerCase();
 const tokens=raw.match(/sqrt|root|\d+|[a-z]|[()+\-*/^,]/g)||[];let i=0;
 const atom=()=>{const t=tokens[i++];if(t==='('){const v=expr(0);if(tokens[i++]!==')')throw Error();return {k:'group',v};}if(t==='sqrt'||t==='root'){if(tokens[i++]!=='(')throw Error();const v=expr(0),n=t==='sqrt'?{k:'n',v:'2'}:(tokens[i++ ]===','?expr(0):null);if(tokens[i++]!==')'||!n)throw Error();return {k:'root',v,n};}if(/^\d+$/.test(t||''))return {k:'n',v:t};if(/^[a-z]$/.test(t||''))return {k:'v',v:t};if(t==='+'||t==='-')return {k:'sign',sign:t,v:expr(3)};throw Error();};
 function expr(min){let a=atom();while(i<tokens.length){let op=tokens[i],implicit=/^(?:\d+|[a-z]|sqrt|root|\()$/.test(op||''),p=op==='+'||op==='-'?1:op==='*'||op==='/'||implicit?2:op==='^'?4:0;if(!p||p<min)break;if(implicit)op='*';else i++;a={k:op,a,b:expr(p+(op==='^'?0:1))};}return a;}
 const tree=expr(0);if(i!==tokens.length)throw Error("Complete the expression.");return tree;
}
function finalIssue(source,rootOnly=false){
 const un=n=>n?.k==='group'?un(n.v):n;
 const number=n=>{n=un(n);return n?.k==='n'?BigInt(n.v):null};
 const exponent=n=>{n=un(n);let a=number(n);if(a!==null)return a>1n; if(n?.k!=='/')return false;const top=number(n.a),bottom=number(n.b);return top!==null&&bottom!==null&&top>0n&&bottom>1n&&rat(top,bottom).d===bottom;};
 const vars=new Set(),numbers=[[],[]];let hasRoot=false;
 function factor(node,side){const n=un(node);if(n.k==='*'){factor(n.a,side);factor(n.b,side);return}if(n.k==='n'){numbers[side].push(BigInt(n.v));return}
  let variable;
  if(n.k==='v')variable=n.v;
  else if(n.k==='^'){const b=un(n.a);if(b.k!=='v'||!exponent(n.b))throw Error();variable=b.v;}
  else if(n.k==='root'){
   const degree=number(n.n),rad=un(n.v);let pow=1n;
   if(degree===null||degree<2n||degree>32n)throw Error();
   if(rad.k==='v')variable=rad.v;
   else if(rad.k==='^'&&un(rad.a).k==='v'&&number(rad.b)!==null){variable=un(rad.a).v;pow=number(rad.b);}else throw Error();
   if(pow<1n||pow>=degree||rat(pow,degree).d!==degree)throw Error();hasRoot=true;
  }else throw Error();
  if(vars.has(variable))throw Error();vars.add(variable);
 }
 try{let tree=un(readShape(source));if(tree.k==='/'){factor(tree.a,0);factor(tree.b,1)}else factor(tree,0);
  if(numbers.some(ns=>ns.length>1||ns.some(n=>n<=0n)))throw Error();
  const a=numbers[0][0]??1n,b=numbers[1][0]??1n;if(rat(a,b).d!==b)throw Error();
  if((numbers[0][0]===1n&&vars.size&&tree.k!=='/')||numbers[1][0]===1n)throw Error();
  if(rootOnly&&!hasRoot)return 'Write the simplified square root.';
  return null;
 }catch{return 'Simplify powers, roots and number factors; use positive, reduced indices and one term for each letter.';}
}
function check(source,q){
 const expected=q.expected||parse(q.ascii||q.eq),value=parse(source);
 if(!eq(value,expected))throw Error('Check the coefficient and powers of each letter.');
 const issue=finalIssue(source,q.rootOnly);
 return {final:!issue,issue,value:signature(value)};
}

function asciiMath(source){
 const show=n=>n.k==='n'?'<mn>'+n.v+'</mn>':n.k==='v'?'<mi>'+n.v+'</mi>':n.k==='group'?'<mrow><mo>(</mo>'+show(n.v)+'<mo>)</mo></mrow>':n.k==='sign'?'<mrow><mo>'+n.sign+'</mo>'+show(n.v)+'</mrow>':n.k==='root'?'<mroot>'+show(n.v)+show(n.n)+'</mroot>':n.k==='^'?'<msup>'+show(n.a)+show(n.b)+'</msup>':n.k==='/'?'<mfrac>'+show(n.a)+show(n.b)+'</mfrac>':'<mrow>'+show(n.a)+'<mo>'+({'*':'×','-':'−'}[n.k]||n.k)+'</mo>'+show(n.b)+'</mrow>';
 return '<math xmlns="http://www.w3.org/1998/Math/MathML">'+show(readShape(source))+'</math>';
}

global.AlgebraTownIndices={parse,eq,generate,texMath,answerTex,signature,check,finalIssue,asciiMath,titles:["Law 1 · Multiply powers", "Law 2 · Divide powers", "Law 3 · Power of a power", "Law 4 · Power of a product", "Law 5 · Power of a quotient", "Zero indices", "Negative indices", "Rational indices", "Mixed practice"]};
})(typeof window==='undefined'?globalThis:window);
