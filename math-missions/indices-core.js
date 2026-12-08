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
function texMath(tex) {
  let cursor = 0;
  const row = content => '<mrow>' + content + '</mrow>';
  const fence = symbol => '<mo fence="true" stretchy="true" symmetric="true">' + symbol + '</mo>';

  // Omit multiplicative coefficients of 1 in each row, without touching a
  // standalone 1 in a fraction or the numerator of a rational exponent.
  const unit = html => html.replace(/<\/?mrow>/g, '') === '<mn>1</mn>';
  const algebra = html => /<mi>/.test(html || '');
  function products(parts) {
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i], next = parts[i + 1];
      if (unit(part) && algebra(next)) continue;
      if (unit(part) && next === '<mo>×</mo>' && algebra(parts[i + 2])) { i++; continue; }
      if (part === '<mo>×</mo>' && unit(next || '') && algebra(out.at(-1))) { i++; continue; }
      if (unit(part) && algebra(out.at(-1))) continue;
      out.push(part);
    }
    return out.join('');
  }

  function group() {
    if (tex[cursor] !== '{') return atom();
    cursor++;
    const content = sequence('}');
    cursor++;
    return row(content);
  }

  function fenced(open) {
    const close = open === '(' ? ')' : ']';
    const content = sequence(close);
    if (tex.startsWith('\\right', cursor)) cursor += 6;
    if (tex[cursor] === close) cursor++;
    return row(fence(open) + row(content) + fence(close));
  }

  function atom() {
    const symbol = tex[cursor++];
    if (symbol === '(' || symbol === '[') return fenced(symbol);
    if (symbol === '\\') {
      const command = /^[a-z]+/.exec(tex.slice(cursor))?.[0];
      if (!command) return '<mo>\\</mo>';
      cursor += command.length;
      if (command === 'frac') return '<mfrac>' + group() + group() + '</mfrac>';
      if (command === 'sqrt') {
        let degree = null;
        if (tex[cursor] === '[') {
          cursor++;
          degree = sequence(']');
          cursor++;
        }
        const inside = group();
        return degree
          ? '<mroot>' + inside + row(degree) + '</mroot>'
          : '<msqrt>' + inside + '</msqrt>';
      }
      if (command === 'times') return '<mo>×</mo>';
      if (command === 'div') return '<mo>÷</mo>';
      if (command === 'left' || command === 'right') return atom();
      return '<mi>' + command + '</mi>';
    }
    if (!symbol) return '';
    if (/\d/.test(symbol)) {
      let digits = symbol;
      while (/\d/.test(tex[cursor] || '') && cursor < tex.length) digits += tex[cursor++];
      return '<mn>' + digits + '</mn>';
    }
    if (/[a-z]/i.test(symbol)) return '<mi>' + symbol + '</mi>';
    return '<mo>' + (symbol === '-' ? '−' : symbol) + '</mo>';
  }

  function sequence(stop) {
    const parts = [];
    while (cursor < tex.length && tex[cursor] !== stop && !tex.startsWith('\\right', cursor)) {
      if (/\s/.test(tex[cursor])) {
        cursor++;
      } else if (tex[cursor] === '^') {
        cursor++;
        const base = parts.pop() || '<mi>?</mi>';
        const exponent = group();
        parts.push(unit(exponent) ? base : '<msup>' + base + exponent + '</msup>');
      } else if (tex[cursor] === '{') {
        parts.push(group());
      } else {
        parts.push(atom());
      }
    }
    return products(parts);
  }

  const label = tex.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" aria-label="' + label + '">' +
    row(sequence()) + '</math>';
}
function question(tex,ascii,hint,rootOnly=false,vars=null){tex=tex.replace(/\^\{1\}(?!\d)/g,'');ascii=ascii.replace(/\^1(?!\d)/g,'');const expected=parse(ascii);return {tex,ascii,hint,expected,rootOnly,vars:vars||[...new Set((ascii.match(/[a-z]/g)||[]).filter(c=>c!=='s'&&c!=='q'))]}}
const mixedRules={
 multiply:String.raw`\frac{A}{B}\times\frac{C}{D}=\frac{AC}{BD}`,
 divide:String.raw`\frac{A}{B}\div\frac{C}{D}=\frac{A}{B}\times\frac{D}{C}`,
 rational:String.raw`\left(\frac{A}{B}\right)^{\frac{m}{n}}=\frac{A^{\frac{m}{n}}}{B^{\frac{m}{n}}}`,
 negative:String.raw`\left(\frac{A}{B}\right)^{-\frac{m}{n}}=\left(\frac{B}{A}\right)^{\frac{m}{n}}`,
 zero:String.raw`A^0=1`
};
// Generate from a seed so the server can reproduce each question independently.
function generateFromSeed(level, index, seed) {
  if (!Number.isInteger(level) || level < 0 || level > 8 ||
      !Number.isInteger(index) || index < 0 || index > 1000000000 ||
      !Number.isInteger(seed) || seed < 1 || seed > 2147483646) {
    throw Error('Invalid Indices generator settings.');
  }

  let state = seed;
  const draw = (low, high) => {
    state = state * 48271 % 2147483647;
    return low + state % (high - low + 1);
  };
  const p = draw(2, 8), q = draw(2, 6), r = draw(1, 4), s = draw(1, 4);
  const c = draw(2, 9), d = draw(2, 7), k = draw(2, 7), j = draw(2, 6);
  const factor = draw(2, 6), degree = draw(2, 4);
  const letters = [
    ['x', 'y', 'z'], ['y', 'z', 'x'], ['z', 'x', 'y'],
    ['a', 'b', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b']
  ];
  const [v, w, z] = letters[draw(0, 5)];
  const n = degree - 1;
  const powerTex = String.raw`\frac{${n}}{${degree}}`;
  const top = c ** degree, bottom = d ** degree;
  const quotientTex = String.raw`\frac{${top}${v}^{${degree * p}}}{${bottom}${w}^{${degree * q}}}`;
  const quotient = `${top}*${v}^${degree * p}/(${bottom}*${w}^${degree * q})`;
  let tex, ascii, hint, rootOnly = false, rule = '', note = '';

  switch (level) {
    case 0:
      tex = String.raw`${c}${v}^{${p}}\times${d}${v}^{${q}}`;
      ascii = `${c}*${v}^${p}*${d}*${v}^${q}`;
      hint = 'Multiply the coefficients and add the exponents of the shared base.';
      break;
    case 1:
      tex = index % 2
        ? String.raw`\frac{${c * d}${v}^{${p + q}}}{${d}${v}^{${q}}}`
        : String.raw`\frac{${v}^{${p + q}}}{${v}^{${q}}}`;
      ascii = index % 2
        ? `${c * d}*${v}^${p + q}/(${d}*${v}^${q})`
        : `${v}^${p + q}/${v}^${q}`;
      hint = 'Divide the coefficients and subtract the denominator exponent.';
      break;
    case 2:
      tex = String.raw`\left(${v}^{${p}}\right)^{${q}}`;
      ascii = `(${v}^${p})^${q}`;
      hint = 'Multiply the inner and outer exponents.';
      break;
    case 3:
      tex = String.raw`\left(${c}${v}^{${p}}\right)^{${r + 1}}`;
      ascii = `(${c}*${v}^${p})^${r + 1}`;
      hint = 'Raise both the coefficient and the variable power.';
      break;
    case 4:
      tex = String.raw`\left(\frac{${c}${v}^{${p}}}{${d}${w}^{${q}}}\right)^{${r + 1}}`;
      ascii = `(${c}*${v}^${p}/(${d}*${w}^${q}))^${r + 1}`;
      hint = 'Apply the outside power to the entire numerator and denominator.';
      break;
    case 5: {
      const forms = [
        [`${v}^0`, `${v}^0`],
        [String.raw`\left(${c}${v}\right)^0`, `(${c}*${v})^0`],
        [String.raw`\left(\frac{${c}${v}${w}}{${z}}\right)^0`, `(${c}*${v}*${w}/${z})^0`],
        [String.raw`\frac{${v}^{${p}}}{${v}^{${p}}}`, `${v}^${p}/${v}^${p}`]
      ];
      [tex, ascii] = forms[index % forms.length];
      hint = 'A non-zero base to the power of zero is 1.';
      break;
    }
    case 6: {
      const forms = [
        [String.raw`${v}^{-${p}}`, `${v}^(-${p})`],
        [String.raw`\frac{${v}^{${p}}}{${v}^{${p + q}}}`, `${v}^${p}/${v}^${p + q}`],
        [String.raw`\frac{${c}${v}^{-${p}}}{${d}${w}^{-${q}}}`, `${c}*${v}^(-${p})/(${d}*${w}^(-${q}))`]
      ];
      [tex, ascii] = forms[index % forms.length];
      hint = 'Move factors across the fraction bar to write positive exponents.';
      break;
    }
    case 7:
      switch (index % 6) {
        case 0:
          tex = String.raw`${v}^{\frac{1}{2}}`;
          ascii = `${v}^(1/2)`;
          rootOnly = true;
          hint = 'Write the simplified square root.';
          break;
        case 1:
          tex = String.raw`\left(${v}^{${degree * p}}\right)^{\frac{1}{${degree}}}`;
          ascii = `(${v}^${degree * p})^(1/${degree})`;
          hint = 'Take the indicated root of the variable power.';
          break;
        case 2:
          tex = String.raw`\left(${quotientTex}\right)^{${powerTex}}`;
          ascii = `(${quotient})^(${n}/${degree})`;
          hint = 'Take the indicated root, then raise to the numerator of the index.';
          break;
        case 3:
          tex = String.raw`\left(${quotientTex}\right)^{-${powerTex}}`;
          ascii = `(${quotient})^(-${n}/${degree})`;
          hint = 'Invert the fraction first, then apply the positive rational index.';
          break;
        case 4:
          tex = String.raw`\left(\frac{${v}^{${degree * p}}}{${bottom}${w}^{${degree * q}}}\right)^{\frac{1}{${degree}}}`;
          ascii = `(${v}^${degree * p}/(${bottom}*${w}^${degree * q}))^(1/${degree})`;
          hint = 'Take the indicated root of every factor.';
          break;
        case 5:
          tex = String.raw`\left(\frac{${factor * top}${v}^{${degree * p}}}{${factor * bottom}${w}^{${degree * q}}}\right)^{${powerTex}}`;
          ascii = `(${factor * top}*${v}^${degree * p}/(${factor * bottom}*${w}^${degree * q}))^(${n}/${degree})`;
          hint = 'Cancel the common integer factor before applying the rational index.';
          break;
      }
      break;
    case 8: {
      const kind = index % 10;
      if (kind === 0) {
        tex = String.raw`\frac{${2 * c}${v}^{${p}}${w}^{${q}}}{${3 * d}${z}^{${r}}}\times\frac{${3 * d}${v}^{${s}}${z}^{${r + 1}}}{${c}${w}^{${s}}}`;
        ascii = `(${2 * c}*${v}^${p}*${w}^${q}/(${3 * d}*${z}^${r}))*(${3 * d}*${v}^${s}*${z}^${r + 1}/(${c}*${w}^${s}))`;
        rule = mixedRules.multiply;
        hint = 'Multiply numerators and denominators, then cancel factors and combine powers.';
      } else if (kind === 1) {
        tex = String.raw`\frac{${2 * c}${v}^{${p}}${w}^{${q}}}{${3 * d}${z}^{${r}}}\div\frac{${c}${v}^{${s}}${z}^{${r + 1}}}{${3 * d}${w}^{${s}}}`;
        ascii = `(${2 * c}*${v}^${p}*${w}^${q}/(${3 * d}*${z}^${r}))/(${c}*${v}^${s}*${z}^${r + 1}/(${3 * d}*${w}^${s}))`;
        rule = mixedRules.divide;
        hint = 'Multiply by the reciprocal of the second fraction.';
      } else if (kind === 2) {
        tex = String.raw`\frac{${c}${v}^{${p}}${w}}{${d}}\div\frac{${k}${w}^{${q}}}{${v}^{${s}}}`;
        ascii = `(${c}*${v}^${p}*${w}/${d})/(${k}*${w}^${q}/${v}^${s})`;
        rule = mixedRules.divide;
        hint = 'Multiply by the reciprocal, then collect the powers of each letter.';
      } else if (kind === 3) {
        tex = String.raw`\frac{${c}${v}^{${p}}${w}^{${q}}}{${d}${z}^{${r}}}\div\frac{${k}${v}^{${s}}${z}}{${j}${w}^{${r}}}`;
        ascii = `(${c}*${v}^${p}*${w}^${q}/(${d}*${z}^${r}))/(${k}*${v}^${s}*${z}/(${j}*${w}^${r}))`;
        rule = mixedRules.divide;
        hint = 'Multiply by the reciprocal and simplify each letter separately.';
      } else if (kind === 4) {
        tex = String.raw`\left(${quotientTex}\right)^{${powerTex}}`;
        ascii = `(${quotient})^(${n}/${degree})`;
        rule = mixedRules.rational;
        hint = 'Take the indicated root, then apply the numerator of the index.';
      } else if (kind === 5) {
        tex = String.raw`\left(${quotientTex}\right)^{-${powerTex}}`;
        ascii = `(${quotient})^(-${n}/${degree})`;
        rule = mixedRules.negative;
        hint = 'Invert the quotient, then apply the positive rational index.';
      } else if (kind === 6) {
        tex = String.raw`\left(\frac{${factor * top}${v}^{${degree * p}}}{${factor * bottom}${w}^{${degree * q}}}\right)^{${powerTex}}`;
        ascii = `(${factor * top}*${v}^${degree * p}/(${factor * bottom}*${w}^${degree * q}))^(${n}/${degree})`;
        rule = mixedRules.rational;
        hint = 'Cancel the common factor before applying the rational index.';
      } else if (kind === 7) {
        tex = String.raw`\left(${quotientTex}\right)^{${powerTex}}\times\frac{${d}${w}^{${s}}}{${c}${v}^{${r}}}`;
        ascii = `(${quotient})^(${n}/${degree})*(${d}*${w}^${s}/(${c}*${v}^${r}))`;
        rule = mixedRules.rational;
        hint = 'Apply the rational index first, then multiply and combine powers.';
      } else if (kind === 8) {
        const zeroForms = [
          [v+'^0', v+'^0'],
          [String.raw`\left(${c}${v}\right)^0`, `(${c}*${v})^0`],
          [String.raw`\left(\frac{${c}${v}${w}}{${z}}\right)^0`, `(${c}*${v}*${w}/${z})^0`]
        ];
        [tex, ascii] = zeroForms[k % zeroForms.length];
        rule = mixedRules.zero;
        hint = 'Apply the zero-index law to the whole non-zero base.';
      } else {
        tex = String.raw`\left(\frac{${c}${v}${w}}{${z}}\right)^0\times\frac{${d}${v}^{${p}}${z}}{${c}${v}^{${r}}${w}}`;
        ascii = `(${c}*${v}*${w}/${z})^0*(${d}*${v}^${p}*${z}/(${c}*${v}^${r}*${w}))`;
        rule = mixedRules.zero;
        hint = 'Replace the zero-index factor with 1, then simplify the fraction.';
      }
      note = 'Simplify using the laws of indices. All letters represent positive numbers.';
      break;
    }
  }

  return { ...question(tex, ascii, hint, rootOnly), rule, note };
}

function generatedQuestion(type, variant, seed) {
  const level = Number(type.slice(8)) - 1;
  const { expected, ascii, ...content } = generateFromSeed(level, variant, seed);
  return { ...content, type, eq: ascii, x: signature(expected), generator: 2, seed, variant };
}

// Student RPCs intentionally send expressions without answer or generator data.
// Rebuild the display and local checks from that expression instead of requiring
// a match in the legacy catalogue.
function storedQuestion(item) {
  if (!/^indices-[1-9]$/.test(item?.type) || typeof item.eq !== 'string') {
    throw Error('This Indices question is incomplete. Refresh missions and try again.');
  }
  const expected = parse(item.eq), tree = readShape(item.eq);
  const ungroup = node => node.k === 'group' ? ungroup(node.v) : node;
  const plain = node => show(ungroup(node));
  function show(node) {
    if (node.k === 'n' || node.k === 'v') return node.v;
    if (node.k === 'group') return String.raw`\left(${show(node.v)}\right)`;
    if (node.k === 'sign') return node.sign + show(node.v);
    if (node.k === 'root') return String.raw`\sqrt[${plain(node.n)}]{${plain(node.v)}}`;
    if (node.k === '^') return `${show(node.a)}^{${plain(node.b)}}`;
    if (node.k === '/') return ungroup(node.a).k==='/'&&ungroup(node.b).k==='/'?plain(node.a)+String.raw`\div `+plain(node.b):String.raw`\frac{${plain(node.a)}}{${plain(node.b)}}`;
    if (node.k === '*') {
      const right = ungroup(node.b);
      const adjacent = right.k === 'v' || right.k === '^' && ungroup(right.a).k === 'v';
      return plain(node.a) + (adjacent ? '' : String.raw`\times `) + plain(node.b);
    }
    return show(node.a) + node.k + show(node.b);
  }
  const level = Number(item.type.slice(8)) - 1;
  const hints = [
    'Multiply the coefficients and add the exponents of the shared base.',
    'Divide the coefficients and subtract the denominator exponent.',
    'Multiply the inner and outer exponents.',
    'Raise both the coefficient and the variable power.',
    'Apply the outside power to the entire numerator and denominator.',
    'A non-zero base to the power of zero is 1.',
    'Move factors across the fraction bar to write positive exponents.',
    'Take the indicated root, then apply the numerator of the index.',
    'Simplify coefficients and combine powers; apply zero, negative and rational index laws where needed.'
  ];
  const rootOnly = level === 7 && /^[a-z]\^\(1\/2\)$/.test(item.eq.replace(/\s/g, ''));
  let hint=rootOnly ? 'Write the simplified square root.' : hints[level], rule='';
  if(level===8){
    const nodes=[];
    const visit=node=>{nodes.push(node);for(const field of ['v','a','b','n'])if(node[field]&&typeof node[field]==='object')visit(node[field]);};
    visit(tree);
    const indexValue=node=>{
      const n=ungroup(node);
      if(n.k==='n')return rat(n.v);
      if(n.k==='sign')return n.sign==='-'?neg(indexValue(n.v)):indexValue(n.v);
      if(n.k==='/')return divide(indexValue(n.a),indexValue(n.b));
      if(n.k==='*')return times(indexValue(n.a),indexValue(n.b));
      if(n.k==='+')return add(indexValue(n.a),indexValue(n.b));
      if(n.k==='-')return sub(indexValue(n.a),indexValue(n.b));
      return R1;
    };
    const zero=nodes.some(n=>n.k==='^'&&indexValue(n.b).n===0n);
    const negative=nodes.some(n=>n.k==='^'&&indexValue(n.b).n<0n);
    const outer=ungroup(tree);
    if(zero){rule=mixedRules.zero;hint='Replace each zero-index factor with 1, then simplify the remaining factors.';}
    else if(outer.k==='/'&&ungroup(outer.b).k==='/'){rule=mixedRules.divide;hint='Multiply by the reciprocal, then collect the powers of each letter.';}
    else if(outer.k==='*'&&ungroup(outer.a).k==='/'&&ungroup(outer.b).k==='/'){rule=mixedRules.multiply;hint='Multiply numerators and denominators, then cancel factors and combine powers.';}
    else{rule=negative?mixedRules.negative:mixedRules.rational;hint=negative?'Invert the fraction first, then apply the positive rational index.':'Take the indicated root, then apply the numerator of the index and combine powers.';}
  }
  return {
    type:item.type, eq:item.eq, ascii:item.eq, tex:show(tree), expected,
    x:signature(expected), rootOnly,
    vars:[...new Set(item.eq.replace(/sqrt|root/g, '').match(/[a-z]/g) || [])],
    hint, rule, note:'Simplify using the laws of indices. All letters represent positive numbers.'
  };
}

const practiceParts=[
 ...Array.from({length:7},(_,i)=>({id:'indices-'+(i+1),type:'indices-'+(i+1),label:['Multiply powers','Divide powers','Power of a power','Power of a product','Power of a quotient','Zero indices','Negative indices'][i],forms:[1,2,1,1,1,8,3][i]})),
 {id:'indices-unit',type:'indices-8',label:'Rational indices · ±1/n',forms:8},
 {id:'indices-general',type:'indices-8',label:'Rational indices · ±m/n',forms:8},
 {id:'indices-multiply',type:'indices-9',label:'Mixed · fraction × fraction',forms:1},
 {id:'indices-divide',type:'indices-9',label:'Mixed · fraction ÷ fraction',forms:3},
 {id:'indices-power-product',type:'indices-9',label:'Mixed · power × fraction',forms:1},
 {id:'indices-power',type:'indices-9',label:'Mixed · power of a fraction',forms:3},
 {id:'indices-zero-mixed',type:'indices-9',label:'Mixed · zero-index combinations',forms:8}
];
const partInfo=id=>practiceParts.find(p=>p.id===id);
const normaliseInput=source=>String(source).replace(/[\u200b\u200c\u200d\ufeff]/g,'').trim();
function answerForm(q){return q.type==='indices-8'&&!/sqrt|root/.test(q.eq||q.ascii||'')?'radical':'index';}
function instruction(q){return answerForm(q)==='radical'?'Rewrite the following in radical form.':'Simplify the following, leaving your answer in positive index form.';}
function generatedPartQuestion(part,variant,seed){
 const info=partInfo(part);
 if(!info||!Number.isInteger(variant)||variant<0||variant>1000000000||!Number.isInteger(seed)||seed<1||seed>2147483646)throw Error('Invalid Indices practice settings.');
 const form=variant%(['indices-6','indices-zero-mixed'].includes(part)?4:info.forms);
 let q;
 if(/^indices-[1-7]$/.test(part))q=generatedQuestion(part,form,seed);
 else if(part==='indices-multiply')q=generatedQuestion('indices-9',0,seed);
 else if(part==='indices-divide')q=generatedQuestion('indices-9',1+form,seed);
 else if(part==='indices-power-product')q=generatedQuestion('indices-9',7,seed);
 else if(part==='indices-power')q=generatedQuestion('indices-9',[4,5,6][form],seed);
 else{
  let state=seed;
  const draw=(lo,hi)=>{state=state*48271%2147483647;return lo+state%(hi-lo+1)};
  const p=draw(2,8),r=draw(2,6),choice=draw(1,4);draw(1,4);
  const c=draw(2,9),d=draw(2,7);draw(2,7);draw(2,6);draw(2,6);
  let degree=draw(2,5);
  const [v,w,z]=[['x','y','z'],['y','z','x'],['z','x','y'],['a','b','c'],['b','c','a'],['c','a','b']][draw(0,5)];
  let expression;
  if(part==='indices-zero-mixed'){
   expression=form===0?v+'^0':form===1?`(${c}*${v})^0`:form===2?`(${c}*${v}*${w}/${z})^0`:generatedQuestion('indices-9',9,seed).eq;
  }else{
   if(part==='indices-general'&&degree===2)degree=3;
   const numerators=Array.from({length:degree-2},(_,i)=>i+2).filter(n=>rat(n,degree).d===BigInt(degree));
   const m=part==='indices-unit'?1:numerators[(choice-1)%numerators.length];
   const numeratorPower=1+p%(degree-1),denominatorPower=1+r%(degree-1);
   const top=(1+c%5)**degree,bottom=(1+d%5)**degree;
   const base=form%2?`${top}*${v}^${numeratorPower}/(${bottom}*${w}^${denominatorPower})`:v;
   if(form<4)expression=`(${base})^(${form>=2?'-':''}${m}/${degree})`;
   else{
    const radical=`root(${m===1?'('+base+')':'(('+base+')^'+m+')'},${degree})`;
    expression=form>=6?'1/'+radical:radical;
   }
  }
  q=storedQuestion({type:info.type,eq:expression});
 }
 const {expected,ascii,...content}=q;
 return {...content,type:info.type,part,variant,seed,generator:3,answerForm:answerForm(q)};
}
// Version 3 stays frozen so previously published missions and daily quests regenerate identically.
function expandedPartQuestion(part,variant,seed){
 if(!['indices-6','indices-zero-mixed'].includes(part))return generatedPartQuestion(part,variant,seed);
 const original=generatedPartQuestion(part,variant,seed),form=variant%8;
 if(form<4)return {...original,generator:4,variant};
 let state=seed;const draw=(lo,hi)=>{state=state*48271%2147483647;return lo+state%(hi-lo+1)};
 const p=draw(2,8),r=draw(2,6),q=draw(1,4);draw(1,4);
 const c=draw(2,9),d=draw(2,7);draw(2,7);draw(2,6);draw(2,6);draw(2,5);
 const [v,w,z]=[['x','y','z'],['y','z','x'],['z','x','y'],['a','b','c'],['b','c','a'],['c','a','b']][draw(0,5)];
 const expression=[`${c}*${v}^0*${w}/${z}^2`,`${c}*${v}^${p}*${w}^0/(${d}*${z}^${r})`,`(${c}*${v}*${w}/${z})^0*(${d}*${w}^${p}/(${c}*${z}^${r}))`,`(${c}*${v}^0*${w}^${q})/(${d}*${w}^${q})`][form-4];
 const {expected,ascii,...content}=storedQuestion({type:original.type,eq:expression});
 return {...content,type:original.type,part,variant,seed,generator:4,answerForm:'index'};
}
function questionPart(q){
 if(partInfo(q.part))return q.part;
 if(q.type!=='indices-8'&&q.type!=='indices-9')return q.type;
 if(q.type==='indices-8'){
  const fraction=/\^\(\s*(-?\d+)\s*\/\s*\d+\s*\)/.exec(q.eq);
  if(fraction)return Math.abs(Number(fraction[1]))===1?'indices-unit':'indices-general';
  return /\^[2-9]/.test(q.eq)?'indices-general':'indices-unit';
 }
 const un=n=>n.k==='group'?un(n.v):n,tree=un(readShape(q.eq));
 if(/\^0(?:\D|$)/.test(q.eq))return 'indices-zero-mixed';
 if(tree.k==='*'&&[un(tree.a),un(tree.b)].some(n=>n.k==='^'))return 'indices-power-product';
 if(tree.k==='/'&&un(tree.a).k==='/'&&un(tree.b).k==='/')return 'indices-divide';
 if(tree.k==='*')return 'indices-multiply';
 return 'indices-power';
}
function radicalIssue(source){
 let hasRoot=false;
 const un=n=>n.k==='group'?un(n.v):n;
 function visit(node){
  const n=un(node);
  if(n.k==='root'){
   const value=parse(shapeSource(n.n));
   if(Object.values(value.e).some(e=>e.n)||value.c.d!==1n||value.c.n<2n||value.c.n>32n)throw Error();
   hasRoot=true;visit(n.v);return;
  }
  if(n.k==='^'){
   const value=parse(shapeSource(n.b));
   if(Object.values(value.e).some(e=>e.n)||value.c.d!==1n||value.c.n<0n)throw Error();
   visit(n.a);return;
  }
  if(n.k==='sign'){visit(n.v);return;}
  if(n.a)visit(n.a);if(n.b)visit(n.b);
 }
 try{visit(readShape(source));if(!hasRoot)throw Error();return null;}
 catch{return 'Write an equivalent radical form using roots and positive integer powers, with a reciprocal for negative indices.';}
}
function shapeSource(n){return n.k==='n'||n.k==='v'?n.v:n.k==='group'?'('+shapeSource(n.v)+')':n.k==='sign'?n.sign+'('+shapeSource(n.v)+')':n.k==='root'?'root('+shapeSource(n.v)+','+shapeSource(n.n)+')':'('+shapeSource(n.a)+n.k+shapeSource(n.b)+')';}

function generate(level, index) {
  return generateFromSeed(level, index, randint(1, 2147483646));
}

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
 source=normaliseInput(source);
 const expected=q.expected||parse(q.ascii||q.eq),value=parse(source);
 if(!eq(value,expected))throw Error('Check the coefficient and powers of each letter.');
 const form=answerForm(q);
 const issue=form==='radical'?radicalIssue(source):/sqrt|root|√/.test(source)?'Write the answer in positive index form rather than radical form.':finalIssue(source,false);
 return {final:!issue,issue,value:signature(value)};
}

function asciiMath(source,compactProducts=false){
 const ungroup=n=>n.k==='group'?ungroup(n.v):n;
 const adjacent=n=>{n=ungroup(n);return n.k==='v'||n.k==='^'&&ungroup(n.a).k==='v';};
 const show=n=>n.k==='n'?'<mn>'+n.v+'</mn>':n.k==='v'?'<mi>'+n.v+'</mi>':n.k==='group'?'<mrow><mo fence="true" stretchy="true" symmetric="true">(</mo><mrow>'+show(n.v)+'</mrow><mo fence="true" stretchy="true" symmetric="true">)</mo></mrow>':n.k==='sign'?'<mrow><mo>'+n.sign+'</mo>'+show(n.v)+'</mrow>':n.k==='root'?'<mroot>'+show(n.v)+show(n.n)+'</mroot>':n.k==='^'?'<msup>'+show(n.a)+show(compactProducts?ungroup(n.b):n.b)+'</msup>':n.k==='/'?'<mfrac>'+show(compactProducts?ungroup(n.a):n.a)+show(compactProducts?ungroup(n.b):n.b)+'</mfrac>':'<mrow>'+show(n.a)+(n.k==='*'&&compactProducts&&adjacent(n.b)?'':'<mo>'+({'*':'×','-':'−'}[n.k]||n.k)+'</mo>')+show(n.b)+'</mrow>';
 return '<math xmlns="http://www.w3.org/1998/Math/MathML">'+show(readShape(source))+'</math>';
}

global.AlgebraTownIndices={practiceParts,partInfo,generatedPartQuestion,expandedPartQuestion,questionPart,normaliseInput,answerForm,instruction,parse,eq,generate,generatedQuestion,storedQuestion,texMath,answerTex,signature,check,finalIssue,asciiMath,titles:["Law 1 · Multiply powers", "Law 2 · Divide powers", "Law 3 · Power of a power", "Law 4 · Power of a product", "Law 5 · Power of a quotient", "Zero indices", "Negative indices", "Rational indices", "Mixed practice"]};
})(typeof window==='undefined'?globalThis:window);
