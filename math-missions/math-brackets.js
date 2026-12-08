/* Cursor-local fences and visible-ink bracket sizing, shared by every mission. */
(function(global){'use strict';
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),installed=new WeakSet();
 const scope=':is(.math-response,#free-input,#simp-input,#subject-input,#expansion-input)';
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
${scope} [data-math-empty-gap]{display:inline-block!important;position:relative;width:0!important;min-width:0!important;max-width:0!important;padding:0!important;margin:0!important;height:1.2em;vertical-align:baseline}
${scope} [data-math-empty-gap]>input{position:absolute!important;left:0;top:0;width:0!important;min-width:0!important;max-width:0!important;padding:0!important;margin:0!important;border:0!important}
${scope} [data-math-empty-gap] .math-gap{min-width:0!important;width:0!important}
${scope} [data-math-empty-gap]::after{content:"";position:absolute;left:0;top:0;width:8px;height:100%;cursor:text}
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
  if(!boxes.length){const ink=container.querySelector('.index-ink,.math-token-ink')||container;return glyphBounds(ink,'5',baseline(ink));}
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
 function boundaryAt(editor,x,y){
  const options=[];
  for(const node of editor.querySelectorAll('[data-after-caret]')){
   const r=node.getBoundingClientRect(),room=Math.max(7,parseFloat(getComputedStyle(node).fontSize)*.25);
   if(x>=r.right-.4&&x<=r.right+room&&y>=r.top&&y<=r.bottom)options.push({id:node.dataset.afterCaret,distance:Math.abs(x-r.right),area:r.width*r.height});
  }
  options.sort((a,b)=>a.distance-b.distance||a.area-b.area);return options[0]?.id||null;
 }
 global.MathBracketLayout={install,layout,visibleBounds,boundaryAt,svg};
})(window);
