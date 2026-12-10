/* Cursor-local fences and visible-ink bracket sizing, shared by every mission. */
(function(global){'use strict';
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),installed=new WeakSet();
 const scope=':is(#math-response,#free-input,#simp-input,#subject-input,#expansion-input):is(.math-response,.structured-math-editor)';
 const svg=side=>'<svg viewBox="0 0 12 40" preserveAspectRatio="none" aria-hidden="true"><path d="'+(side==='left'?'M11 0 C1 10 1 30 11 40':'M1 0 C11 10 11 30 1 40')+'"/></svg>';
 function install(root){
  if(installed.has(root))return;installed.add(root);
  const style=document.createElement('style');style.dataset.mathBracketRules='';
  style.textContent=`
${scope} [data-math-group]{display:inline-block!important;position:relative;vertical-align:baseline!important;padding:0 0 0 .35em!important;line-height:inherit}
${scope} [data-math-group][data-math-group-closed="true"]{padding-right:.35em!important}
${scope} [data-math-group-content]{display:inline-block!important;vertical-align:baseline;min-width:0!important;min-height:0!important;padding:0!important;text-align:left;line-height:inherit}
${scope} [data-math-fence]{position:absolute!important;inset:0 auto 0 0;display:block;width:.35em;min-height:0!important;height:100%;margin:0;padding:0;pointer-events:none}
${scope} [data-math-fence="right"]{left:auto;right:0}
${scope} [data-math-fence] svg,${scope} [data-math-local-close] svg{position:absolute;left:0;width:100%;overflow:visible}
${scope} [data-math-fence] path,${scope} [data-math-local-close] path{fill:none;stroke:currentColor;stroke-width:1.3;vector-effect:non-scaling-stroke}
${scope} [data-math-local-close]{position:relative;display:inline-block;width:.35em;min-width:.35em;font-style:normal}
/* Keep the editable input focusable while its painted caret sits on the line's baseline. */
${scope} :is(input.math-token-input,input[data-math-id]):focus{appearance:none;-webkit-appearance:none;outline:none!important;box-shadow:none!important}
${scope} [data-math-empty-gap]{display:inline-block!important;position:relative;width:0!important;min-width:0!important;max-width:0!important;padding:0!important;margin:0!important;height:0;min-height:0;vertical-align:baseline}
${scope} [data-math-empty-gap]>input{position:absolute!important;left:0;bottom:0;width:1px!important;min-width:0!important;max-width:1px!important;height:1px!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;opacity:0}
${scope} [data-math-empty-gap] .math-gap{min-width:0!important;width:0!important}
${scope} [data-math-empty-gap]>:is(.math-cell-caret,.index-caret){left:0!important;top:auto!important;bottom:-.18em;height:1em!important}
`;
  (root.head||root).append(style);
 }
 function font(el){const s=getComputedStyle(el);return {s,value:[s.fontStyle,s.fontWeight,s.fontSize,s.fontFamily].join(' ')};}
 function baseline(ink){
  const probe=document.createElement('span');probe.style.cssText='display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline';
  ink.append(probe);const y=probe.getBoundingClientRect().top;probe.remove();return y;
 }
 function glyphBounds(el,text,y){
  const f=font(el);ctx.font=f.value;const m=ctx.measureText(text),size=parseFloat(f.s.fontSize)||20;
  const ascent=Number.isFinite(m.actualBoundingBoxAscent)?m.actualBoundingBoxAscent:size*.72;
  const descent=Number.isFinite(m.actualBoundingBoxDescent)?m.actualBoundingBoxDescent:size*.2;
  return {top:y-ascent,bottom:y+descent};
 }
 function emptyBounds(container){
  // An empty input can have a different baseline from painted text on Safari.
  // Use the neighbouring mathematical level, never a neighbouring exponent.
  const group=container.hasAttribute('data-math-group-content')?container.parentElement:null;
  const level=group?.parentElement.closest('[data-math-level]')||container;
  const ownInk=container.querySelector('.index-ink,.math-token-ink'),reference=ownInk||container;
  const neighbours=[...level.querySelectorAll('.index-ink,.math-token-ink')].filter(ink=>
   ink.textContent.trim()&&!group?.contains(ink)&&ink.closest('[data-math-level]')===level&&
   ink.closest('.index-power,.editing-power')===container.closest('.index-power,.editing-power')&&ink.getClientRects().length);
  const r=container.getBoundingClientRect();
  neighbours.sort((a,b)=>Math.abs(a.getBoundingClientRect().left-r.left)-Math.abs(b.getBoundingClientRect().left-r.left));
  const neighbour=neighbours[0];
  // The empty ink span has the same text baseline it will use once a digit is typed.
  if(!neighbour&&group&&ownInk?.getClientRects().length)return glyphBounds(ownInk,'5',baseline(ownInk));
  const anchor=neighbour||container;
  const axis=glyphBounds(anchor,'=',baseline(anchor)),height=glyphBounds(reference,'5',0);
  const centre=(axis.top+axis.bottom)/2,half=(height.bottom-height.top)/2;
  return {top:centre-half,bottom:centre+half};
 }
 function alignBracketCaret(input,caret){
  const shell=input.parentElement,inside=shell.parentElement;
  if(!inside.hasAttribute('data-math-group-content')||shell.hasAttribute('data-math-empty-gap'))return;
  const ink=shell.querySelector('.index-ink,.math-token-ink');
  if(!ink||!caret.getClientRects().length)return;
  const bounds=input.value?glyphBounds(ink,'5',baseline(ink)):emptyBounds(inside);
  const centre=(bounds.top+bounds.bottom)/2;
  caret.style.top=(centre-shell.getBoundingClientRect().top-caret.getBoundingClientRect().height/2)+'px';
 }
 function visibleBounds(container,before=null){
  const boxes=[],precedes=el=>!before||Boolean(el.compareDocumentPosition(before)&Node.DOCUMENT_POSITION_FOLLOWING);
  for(const ink of container.querySelectorAll('.index-ink,.math-token-ink')){
   if(!ink.getClientRects().length)continue;
   const chars=[...ink.children].filter(n=>n.matches('.index-letter,.index-number,.index-symbol,.math-ink-char')&&!n.hasAttribute('data-math-local-close'));
   if(chars.some(n=>n.textContent&&precedes(n))){const y=baseline(ink);for(const ch of chars)if(ch.textContent&&precedes(ch)){const b=glyphBounds(ch.querySelector('var')||ch,ch.textContent,y);if(b.bottom>b.top)boxes.push(b);}}
   else if(!before&&ink.closest('.index-cell--required,.math-required')&&getComputedStyle(ink,'::before').content.includes('□'))boxes.push(glyphBounds(ink,'□',baseline(ink)));
  }
  for(const el of container.querySelectorAll('[data-math-static-glyph]'))if(el.textContent&&precedes(el)&&el.getClientRects().length)boxes.push(glyphBounds(el,el.textContent,baseline(el.parentElement)));
  for(const el of container.querySelectorAll('.index-numerator,.numerator-slot')){
   if(!precedes(el))continue;const r=el.getBoundingClientRect(),w=parseFloat(getComputedStyle(el).borderBottomWidth)||0;if(w&&r.width)boxes.push({top:r.bottom-w,bottom:r.bottom});
  }
  for(const el of container.querySelectorAll('.index-root-sign svg,.root-sign svg,[data-math-fence] svg,[data-math-local-close] svg')){
   if(!precedes(el)||before?.contains(el))continue;const r=el.getBoundingClientRect();if(r.width&&r.height)boxes.push({top:r.top,bottom:r.bottom});
  }
  if(!boxes.length)return emptyBounds(container);
  return {top:Math.min(...boxes.map(b=>b.top)),bottom:Math.max(...boxes.map(b=>b.bottom))};
 }
 function position(shape,anchor,bounds){const r=anchor.getBoundingClientRect();shape.style.top=(bounds.top-r.top)+'px';shape.style.height=Math.max(1,bounds.bottom-bounds.top)+'px';}
 function layout(editor){
  if(!editor?.getClientRects().length)return;
  const groups=[...editor.querySelectorAll('[data-math-group]')].reverse(),closers=[...editor.querySelectorAll('[data-math-local-close]')];
  for(let pass=0;pass<2;pass++){
   for(const close of closers){const level=close.closest('[data-math-level]')||editor;position(close.querySelector('svg'),close,visibleBounds(level,close));}
   for(const group of groups){const inside=group.querySelector(':scope > [data-math-group-content]'),bounds=visibleBounds(inside);for(const fence of group.querySelectorAll(':scope > [data-math-fence]'))position(fence.querySelector('svg'),fence,bounds);}
  }
 }
 function layoutPowers(editor){
  const structures='.index-fraction,.editing-fraction,.index-root,.editing-radical';
  for(const wrapper of [...editor.querySelectorAll('.index-powered,.editing-powered')].reverse()){
   wrapper.style.paddingTop='0px';wrapper.style.paddingBottom='0px';
   const [base,power]=wrapper.children;
   power.style.transform='translateY(-.6em)';
   if(power.querySelector(structures)){
    const b=base.getBoundingClientRect(),e=power.getBoundingClientRect();
    const lift=Math.max(0,e.bottom-(b.top+b.height*.55));
    power.style.transform=`translateY(calc(-.6em - ${lift}px))`;
   }
   const box=wrapper.getBoundingClientRect();
   if(!box.height)continue;
   const ink=wrapper.querySelectorAll('.index-base,.editing-base,.index-power,.editing-power,.index-ink,.math-token-ink,[data-math-group],'+structures);
   const boxes=[box,...[...ink].map(node=>node.getBoundingClientRect()).filter(r=>r.width&&r.height)];
   wrapper.style.paddingTop=Math.max(0,Math.ceil(box.top-Math.min(...boxes.map(r=>r.top))+2))+'px';
   wrapper.style.paddingBottom=Math.max(0,Math.ceil(Math.max(...boxes.map(r=>r.bottom))-box.bottom+2))+'px';
  }
  layout(editor);
 }
 function keepAnswerVisible(field,keyboard,active){
  if(keyboard.hidden||!field?.getClientRects().length)return;
  const top=(window.visualViewport?.offsetTop||0)+12;
  const bottom=keyboard.getBoundingClientRect().top-14;
  if(bottom<=top)return;
  let rect=field.getBoundingClientRect();
  // A deeply nested expression can be taller than the room above the keyboard.
  if(rect.height>bottom-top&&active?.getClientRects().length)rect=active.getBoundingClientRect();
  if(rect.bottom>bottom)window.scrollBy({top:rect.bottom-bottom,behavior:'instant'});
  else if(rect.top<top)window.scrollBy({top:rect.top-top,behavior:'instant'});
 }
 function boundaryAt(editor,x,y){
  const options=[];
  for(const node of editor.querySelectorAll('[data-after-caret]')){
   const r=node.getBoundingClientRect();
   if(y<r.top||y>r.bottom)continue;
   const room=Math.max(8,parseFloat(getComputedStyle(node).fontSize)*.35);
   if(node.dataset.beforeCaret&&x>=r.left-room&&x<=r.left+.5){
    options.push({id:node.dataset.beforeCaret,atEnd:true,distance:Math.abs(x-r.left),area:r.width*r.height});
   }
   if(node.dataset.afterCaret&&x>=r.right-.5&&x<=r.right+room){
    options.push({id:node.dataset.afterCaret,atEnd:false,distance:Math.abs(x-r.right),area:r.width*r.height});
   }
  }
  options.sort((a,b)=>a.distance-b.distance||a.area-b.area);return options[0]||null;
 }
 function reconcile(nodes,adapter,focus){
  // Rebuild fences in their final left-to-right order. Fractions, roots and
  // exponents are separate scopes, so a local ')' cannot close an outer fence.
  const stream=[],originalFocus=focus?.id,caretKey=adapter.caretKey;
  function textParts(node){
   const value=node.value,position=focus?.id===node.id?(focus[caretKey]??value.length):null;
   let start=0,first=true;
   const part=end=>{
    const text=first?node:adapter.newText('');first=false;text.value=value.slice(start,end);
    if(originalFocus===node.id&&position!==null&&position>=start&&position<=end){focus.id=text.id;focus[caretKey]=position-start;}
    stream.push(text);
   };
   for(let i=0;i<value.length;i++)if(value[i]==='('||value[i]===')'){
    part(i);stream.push({fence:value[i]});start=i+1;
   }
   part(value.length);
  }
  function flatten(list){
   for(const node of list){
    if(node.kind==='group'){
     const closed=node.closed;stream.push({fence:'(',group:node});flatten(node.inside);
     if(closed)stream.push({fence:')'});
    }else if(node.kind==='text')textParts(node);
    else{
     for(const slot of adapter.slots(node))if(Array.isArray(node[slot]))node[slot]=reconcile(node[slot],adapter,focus);
     stream.push(node);
    }
   }
  }
  flatten(nodes);
  const out=[],stack=[];let target=out;
  for(const item of stream){
   if(item.fence==='('){
    const group=item.group||adapter.newGroup();group.inside=[];group.closed=false;
    target.push(group);stack.push({group,parent:target});target=group.inside;
   }else if(item.fence===')'){
    if(stack.length){const entry=stack.pop();entry.group.closed=true;target=entry.parent;}
    else target.push(adapter.newText(')'));
   }else target.push(item);
  }
  return out;
 }
 global.MathBracketLayout={install,layout,layoutPowers,keepAnswerVisible,visibleBounds,alignBracketCaret,boundaryAt,svg,reconcile};
})(window);
