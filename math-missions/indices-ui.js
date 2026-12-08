/* Isolated Indices editor adapted from the supplied standalone HTML. */
window.createTownIndices=function(mount){const root=mount.attachShadow({mode:'open'}),core=window.AlgebraTownIndices;root.innerHTML="<style>\n:host{font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#253d35;background:#f2f5f1}*{box-sizing:border-box}:host{margin:0;padding:clamp(12px,3vw,36px)}main{max-width:1060px;margin:auto}.hero{background:#e5f0e8;padding:25px clamp(18px,3vw,36px);border-radius:18px;margin-bottom:18px;border:1px solid #caddce}.eyebrow{color:#21674d;text-transform:uppercase;letter-spacing:.14em;font-size:11px;font-weight:800}h1{font:600 clamp(31px,5vw,48px) Georgia,serif;margin:4px 0 6px}h2{font:600 25px Georgia,serif;margin:0 0 10px}p{line-height:1.5}button,input{font:inherit}button{border:1px solid #cbdad0;color:#285342;background:white;border-radius:9px;padding:10px 13px;cursor:pointer;font-weight:650}button:hover{background:#eaf4ed}button:focus-visible,input:focus-visible{outline:3px solid #a382c4;outline-offset:2px}.primary{background:#216b51;color:white;border-color:#216b51}.primary:hover{background:#18563f}.nav{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}.nav button.active,.slots button.active{color:white;background:#216b51;border-color:#216b51}.card{background:white;border:1px solid #dbe5dc;border-radius:16px;padding:clamp(18px,3vw,30px);box-shadow:0 6px 22px #23452b09}.meta{color:#557165;font-size:13px;font-weight:700}.problem{font:500 clamp(28px,5vw,42px)/1.45 Georgia,serif;word-break:break-word;overflow-wrap:anywhere;color:#1a4031;margin:22px 0}.rule{font:500 20px/1.5 Georgia,serif;color:#315543;background:#f1f6f1;border-left:4px solid #83ad8f;padding:10px 15px;border-radius:5px}.answer{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:20px}.answer input{flex:1 1 300px;padding:13px;border:1px solid #bdcfc1;border-radius:9px;font-size:19px;min-width:0}.tip{font-size:13px;color:#576d60}.feedback{min-height:2em;font-weight:650}.feedback.good{color:#137047}.feedback.bad{color:#a54434}.actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}.custom-box{margin-top:16px;background:#fff;border:1px solid #dbe5dc;border-radius:15px;padding:20px}.slots{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:8px 14px;margin:16px 0}.checks label{display:flex;align-items:center;gap:10px;border:1px solid #dbe5dc;border-radius:9px;padding:10px;background:#f9fbf9;cursor:pointer}.checks input{accent-color:#216b51;width:18px;height:18px}small{color:#5e7166}.frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1;font-size:.85em;margin:0 .12em}.frac>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .13em .07em}.frac>span:last-child{padding:.06em .13em 0}sup{font-size:.62em;vertical-align:super}footer{margin:22px 0;color:#728475;text-align:center;font-size:12px}@media(max-width:560px){.problem{font-size:27px}.checks{grid-template-columns:1fr}}\n:host.math-keyboard-open{padding-bottom:max(340px,calc(310px + env(safe-area-inset-bottom)))}.math-keyboard[hidden]{display:none}.math-keyboard{position:fixed;z-index:50;bottom:0;left:0;right:0;background:#eaf0eb;border-top:1px solid #b9ccbe;box-shadow:0 -10px 32px #193b2633;padding:10px max(12px,env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}.math-keyboard-inner{max-width:820px;margin:auto}.math-keyboard-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;font-size:13px}.math-keyboard-head button{padding:6px 9px;font-size:12px}.math-keyboard-head-actions{display:flex;gap:6px}.math-keyboard-grid{display:grid;gap:5px}.math-keyboard-row{display:flex;justify-content:center;gap:5px}.math-keyboard-row button{flex:1 1 0;max-width:72px;min-width:0;min-height:46px;padding:5px 2px;background:#fff;box-shadow:0 2px 0 #c7d4c9;font-size:18px;touch-action:manipulation}.math-keyboard-row button:active{background:#cde6d5;transform:translateY(1px)}.math-keyboard-row .math-keyboard-wide{flex:1.45 1 0;max-width:104px;font-size:14px}.math-keyboard-row .math-keyboard-check{background:#216b51;border-color:#216b51;color:white}.math-keyboard-row .math-keyboard-check:active{background:#18563f}.math-keyboard-frac{display:inline-flex;flex-direction:column;line-height:.8;font-size:13px;vertical-align:middle;min-width:24px}.math-keyboard-frac span:first-child{border-bottom:1px solid currentColor;padding-bottom:2px}.math-keyboard-frac span:last-child{padding-top:3px}@media(max-width:480px){.math-keyboard-row button{min-height:44px;font-size:16px}.math-keyboard-row .math-keyboard-wide{font-size:12px}}\n\n.math-line{overflow-x:auto;scrollbar-width:thin}.problem math{font-size:1.14em}.rule math{font-size:1.05em}math{font-family:Cambria,STIX Two Math,Times New Roman,serif;white-space:nowrap}#worked-answer{min-height:1.5em;color:#216b51;font-size:21px}#worked-answer math{font-size:1.18em}.answer input[readonly]{caret-color:#216b51}#previous:disabled{opacity:.45;cursor:default}\n\n/* Calculator-style layout: notation, number pad, editing controls. */\n.math-keyboard{background:#e8ebec;border-top-color:#bec7c9;max-height:82vh;overflow-y:auto;padding:10px max(12px,env(safe-area-inset-right)) calc(11px + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}\n.math-keyboard-inner{max-width:1350px}\n.math-keyboard-head{color:#314746;margin-bottom:10px}\n.math-keyboard-grid{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,4fr) minmax(0,2fr);gap:clamp(9px,2vw,30px);align-items:start}\n.math-keyboard-panel{display:grid;gap:6px;min-width:0}\n.math-keyboard-panel--math,.math-keyboard-panel--numbers{grid-template-columns:repeat(4,minmax(0,1fr))}\n.math-keyboard-panel--actions{grid-template-columns:repeat(2,minmax(0,1fr))}\n.math-keyboard-panel button{min-width:0;min-height:58px;padding:5px 2px;border-radius:5px;border:1px solid #c7ced0;background:#fff;color:#263630;font:500 clamp(20px,2.6vw,31px) Georgia,serif;box-shadow:0 2px 0 #bec5c6;touch-action:manipulation}\n.math-keyboard-panel button:active{background:#d6e4dc;transform:translateY(1px)}\n.math-keyboard-panel--numbers button:not(.math-operator),.math-keyboard-panel--actions button:not(.math-keyboard-check){background:#d3d6d7}\n.math-keyboard-panel--actions button{font-family:system-ui,sans-serif;font-weight:650}\n.math-keyboard-panel button.math-keyboard-check{background:#246dcb;border-color:#246dcb;color:#fff;font:700 20px system-ui,sans-serif}\n.math-keyboard-panel button.math-keyboard-check:active{background:#1c55a0}\n.math-keyboard-panel button.math-keyboard-done{font:650 15px system-ui,sans-serif;background:#fff}\n.math-keyboard-panel .math-keyboard-frac{font-size:20px;line-height:.65}\n@media(max-width:850px){.math-keyboard-grid{gap:9px}.math-keyboard-panel button{min-height:53px;font-size:24px}}\n@media(max-width:650px){.math-keyboard-grid{grid-template-columns:1fr 1fr;gap:8px}.math-keyboard-panel button{min-height:44px;font-size:20px}.math-keyboard-panel--actions{grid-column:1/-1;grid-template-columns:repeat(6,minmax(0,1fr))}.math-keyboard-panel--actions button{grid-column:span 1!important}.math-keyboard-panel--actions button.math-keyboard-check{grid-column:span 2!important}.math-keyboard-panel--actions button.math-keyboard-done{grid-column:span 1!important}.math-keyboard-panel--actions button{min-height:42px}}\n\n.answer .math-response{flex:1 1 300px;min-width:0;min-height:56px;display:flex;align-items:center;gap:0;overflow-x:auto;padding:9px 12px;border:1px solid #bdcfc1;border-radius:9px;background:#fff;color:#1a4031;font:normal 27px/1.35 Cambria,\"STIX Two Math\",\"Times New Roman\",serif;white-space:nowrap;cursor:text}\n.answer .math-response[hidden]{display:none!important}\n.answer .math-response:focus-within{outline:3px solid #a382c4;outline-offset:2px}\n.answer input[hidden]{display:none!important}\n.math-response .index-cell{display:inline-flex;position:relative;align-items:center;vertical-align:middle;min-width:8px;min-height:1.2em}\n.answer .math-response .index-cell input{display:inline-block;flex:none;box-sizing:content-box;min-width:8px;max-width:none;width:8px;height:1.2em;padding:0;margin:0;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;font-style:italic;line-height:1.2;outline:none;box-shadow:none;text-align:left;caret-color:transparent}\n.answer .math-response .index-cell input:focus{outline:none}\n.math-response .index-cell input::placeholder{color:transparent}\n.math-response .index-cell.is-active:focus-within .index-caret{display:block;position:absolute;left:var(--caret-left,2px);top:10%;height:80%;width:2px;pointer-events:none;background:#246dcb;animation:index-caret-blink 1s steps(1,end) infinite}\n@keyframes index-caret-blink{0%,49%{opacity:1}50%,100%{opacity:0}}\n.math-response .index-fraction{display:inline-flex;flex-direction:column;align-items:stretch;text-align:center;vertical-align:middle;margin:0 .12em;min-width:1.5em;font-size:.85em;line-height:1}\n.math-response .index-slot{display:inline-flex;align-items:center;justify-content:center;min-height:1.18em}\n.math-response .index-numerator{border-bottom:1.7px solid currentColor;padding:0 .12em .08em}\n.math-response .index-denominator{padding:.08em .12em 0}\n.math-response .index-root{display:inline-flex;align-items:flex-start;position:relative;vertical-align:middle;margin:0 .12em 0 .08em;padding-top:.15em}\n.math-response .index-root-sign{font-size:1.25em;line-height:1;align-self:end;margin-right:-.02em}\n.math-response .index-radicand{border-top:1.7px solid currentColor;padding:.02em .1em 0;min-height:1.25em}\n.math-response .index-root-degree{font-size:.55em;align-self:start;margin-right:-.1em;margin-top:-.13em}\n.math-response .index-power{display:inline-flex;align-self:flex-start;vertical-align:super;margin-left:.01em}\n.math-response .index-power sup{font-size:.62em;line-height:1;vertical-align:super}\n.math-response .index-power .index-cell{min-height:1.05em}\n.math-keyboard-panel button .key-power{font:italic .85em Cambria,\"STIX Two Math\",serif}\n.math-keyboard-panel button .key-power sup{font-size:.65em}\n.math-keyboard-panel button .key-root{display:inline-flex;align-items:flex-start;white-space:nowrap;font:normal .9em Cambria,\"STIX Two Math\",serif}\n.math-keyboard-panel button .key-root-sign{font-size:1.22em;line-height:1}\n.math-keyboard-panel button .key-root-inside{border-top:1.5px solid currentColor;font-size:.7em;min-width:1em;line-height:1.25;padding:.05em .1em 0}\n.math-keyboard-panel button .key-root-degree{font-size:.48em;line-height:1;margin-right:-.1em}\n.math-keyboard-panel button.math-variable math{font:italic 1.05em Cambria,\"STIX Two Math\",\"Times New Roman\",serif}\n:host.math-keyboard-open .problem,.indices-page.math-keyboard-open .problem{margin:12px 0}\n.math-response .index-cell input{color:transparent!important;font-style:normal!important;position:relative;z-index:1}\n.math-response .index-ink{position:absolute;left:0;top:50%;transform:translateY(-50%);white-space:pre;pointer-events:none;line-height:1.2}\n.math-response .index-ink .index-letter{font-style:italic}\n.math-response .index-ink .index-number,.math-response .index-ink .index-symbol{font-style:normal}\n.math-response .index-root-sign{width:.79em;height:1.36em;display:inline-flex;align-self:flex-end;flex:none;margin-right:-1px}\n.math-response .index-root-sign svg{width:100%;height:100%;overflow:visible}\n.math-response .index-root-sign path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.math-response .index-radicand{border-top:2px solid currentColor;padding:.02em .12em 0;min-height:1.25em}\n.math-keyboard-panel button .key-root-sign{width:.72em;height:1.25em;display:inline-flex;align-self:flex-end;margin-right:-1px}\n.math-keyboard-panel button .key-root-sign svg{width:100%;height:100%}\n.math-keyboard-panel button .key-root-sign path{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}\n.math-keyboard-panel button .key-root-inside{border-top:2px solid currentColor}\n.math-keyboard-grid{grid-template-columns:minmax(0,4fr) minmax(0,3fr) minmax(0,1fr) minmax(0,2fr)}\n.math-keyboard-panel--numbers{grid-template-columns:repeat(3,minmax(0,1fr))}\n.math-keyboard-panel--operators{grid-template-columns:1fr;gap:5px}\n.math-keyboard-panel--operators button{height:46px;min-height:46px;padding:2px;font-size:27px}\n.math-keyboard-panel--numbers button{background:#d3d6d7}\n.indices-working{margin:12px 0 0;padding:0;list-style:none}\n.indices-working li{display:flex;align-items:center;gap:12px;padding:10px 2px;border-bottom:1px solid #dbe5dc;color:#315543}\n.indices-working .worked-expression{font:normal 25px Cambria,\"STIX Two Math\",\"Times New Roman\",serif;overflow-x:auto}\n.indices-working .index-ink{position:static;transform:none}\n.indices-rows{margin:16px 0;container-type:inline-size}\n.indices-row{display:grid;grid-template-columns:4.1rem minmax(0,.85fr) 1.15rem minmax(0,1.3fr) auto;grid-template-areas:\"step left equal right action\";align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid #e0e9e1;min-width:0}\n.indices-step{grid-area:step;font-size:13px;color:#4d6658;white-space:nowrap}\n.indices-left{grid-area:left;min-width:0;overflow-x:auto;font:normal clamp(17px,2.6vw,24px) Cambria,\"STIX Two Math\",\"Times New Roman\",serif;white-space:nowrap}\n.indices-equal{grid-area:equal;font:normal 22px Georgia,serif;text-align:center;color:#668675}\n.indices-right{grid-area:right;min-width:0}\n.indices-action{grid-area:action;justify-self:end;white-space:nowrap}\n.indices-rows .answer{margin:0;display:block;min-width:0}\n.indices-rows .answer{position:relative}\n.indices-rows .answer .math-response{min-height:75px;width:100%;flex:none;font-size:24px;padding:27px 10px 8px}\n.indices-rows .answer #response:not([hidden]){min-height:75px;padding-top:27px}\n.indices-rows .indices-paste{position:absolute;z-index:2;top:4px;right:8px;min-height:25px;padding:4px 5px;border:0;background:transparent;box-shadow:none;color:#216b51;font:600 10px/1.25 system-ui,sans-serif;white-space:nowrap}\n.indices-rows .indices-paste:hover,.indices-rows .indices-paste:focus-visible{background:#eaf4ed;text-decoration:underline}\n.indices-rows .answer input:not(.index-cell input){width:100%}\n.indices-row .worked-expression{display:inline-flex;align-items:center;min-height:44px;font:normal 24px Cambria,\"STIX Two Math\",\"Times New Roman\",serif;white-space:nowrap;overflow-x:auto;max-width:100%}\n.indices-row .checked-mark{color:#216b51;font-size:12px;margin-left:8px}\n.indices-row .worked-expression .index-ink{position:static;transform:none}\n.indices-row[hidden]{display:none}\n.indices-left{overflow-y:hidden;scrollbar-width:none}\n.math-response .index-power{align-self:center;vertical-align:baseline;transform:translateY(-.35em);margin-left:0}\n.math-response .index-fraction .index-power{transform:translateY(-.4em)}\n.math-response .index-root-degree{position:relative;z-index:1;min-width:0;min-height:0;margin:0 -.3em 0 -.12em;transform:translate(.16em,-.14em);line-height:1}\n.math-response .index-root-degree .index-cell{min-height:1em}\n.math-keyboard-panel button:disabled{opacity:.45;cursor:default;box-shadow:none}\n@container (max-width:620px){.indices-row{grid-template-columns:3.6rem minmax(0,1fr) auto;grid-template-areas:\"step left left\" \". equal right\" \". . action\"}.indices-equal{align-self:start;padding-top:10px}.indices-action{min-height:40px}.indices-row .worked-expression{min-height:44px}}\n@media(max-width:650px){.math-keyboard-grid{grid-template-columns:1fr 1fr 1fr}.math-keyboard-panel--math{grid-column:span 2}.math-keyboard-panel--operators{grid-column:span 1}.math-keyboard-panel--numbers{grid-column:span 2}.math-keyboard-panel--actions{grid-column:1/-1}}\n@media(max-width:850px){.math-keyboard-panel--operators button{height:42px;min-height:42px;font-size:23px}}\n@media(max-width:650px){.math-keyboard-panel--operators{gap:3px}.math-keyboard-panel--operators button{height:36px;min-height:36px;font-size:20px}}\n.math-keyboard-panel--math{grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch}\n.math-keyboard-letter-group,.math-keyboard-notation-group{display:grid;gap:6px;min-width:0}\n.math-keyboard-letter-group{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}\n.math-keyboard-notation-group{grid-template-columns:repeat(2,minmax(0,1fr))}\n@media(max-width:650px){.math-keyboard-panel--math{grid-column:1/-1}.math-keyboard-panel--numbers{grid-column:1/span 2}.math-keyboard-panel--operators{grid-column:3;grid-row:2}}\n\n\n:host{display:block;min-width:0;background:var(--bg,#f6f7f2);color:#263b37}main{max-width:none}.hero{padding:14px 18px;margin-bottom:12px}h1{font:750 24px system-ui}#level-nav{display:none}.card{padding:18px}.problem{font-size:27px;margin:14px 0}.math-keyboard{z-index:10000;background:var(--town-paper,#fffdf0)}.math-keyboard-panel button.math-keyboard-check{background:#20584d;border-color:#20584d}.math-keyboard-panel--numbers button,.math-keyboard-panel--actions button:not(.math-keyboard-check){background:#edf0d6}.math-keyboard-panel button{min-height:43px;font-size:25px}.math-keyboard-panel--operators button{height:35px;min-height:35px}.mission-pager{display:grid;gap:6px;width:max-content;max-width:100%;margin:12px 0 0 auto}.mission-pager button{width:100%;min-height:38px;padding:8px 11px;font-size:12px;line-height:1.25}.question-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.index-cell input[hidden]{display:none}.index-cell.is-collapsed{width:0;min-width:0}.index-cell.is-collapsed input{width:0!important;min-width:0!important}.math-response .index-cell:empty{min-width:0}@media(max-width:650px){.math-keyboard{max-height:55vh}.math-keyboard-panel button{min-height:36px;font-size:20px}.math-keyboard-grid{gap:5px}.math-keyboard-panel--actions{grid-template-columns:repeat(4,1fr)}.math-keyboard-panel--actions button{grid-column:auto!important}.math-keyboard-panel--actions .math-keyboard-check{grid-column:span 2!important}.math-keyboard-panel--operators button{height:30px;min-height:30px}.indices-row{grid-template-areas:\"step left left\" \"equal right action\";grid-template-columns:3rem minmax(0,1fr) auto}}\n\n.math-response .index-root{align-items:stretch}.math-response .index-root-sign{position:relative;align-self:stretch;height:auto;min-height:1.36em}.math-response .index-root-sign svg{position:absolute;inset:0;width:100%;height:100%}.math-line{overflow-y:hidden;padding-bottom:2px}\n\n.math-response .index-cell--continuation{min-width:.7em}\n.math-response .index-cell--continuation input{min-width:.7em!important}\n</style><main><header class=\"hero\"><span class=\"eyebrow\">Interactive mathematics</span><h1>Indices</h1><p>Learn the laws, then combine them in algebraic fractions. All letters represent positive numbers.</p></header><section class=\"card\"><div class=\"question-head\"><div class=\"meta\" id=\"subtitle\"></div><button type=\"button\" id=\"restart\">↻ Restart question</button></div><h2 id=\"heading\"></h2><p id=\"instructions\"></p><div class=\"rule math-line\" id=\"rule\"></div><div id=\"problem\" class=\"problem math-line\" aria-label=\"Question\"></div><div id=\"working-rows\" class=\"indices-rows\" aria-label=\"Working steps\"><div id=\"checked-steps\"></div><div id=\"active-step\" class=\"indices-row\"><strong id=\"step-number\" class=\"indices-step\">Step 1</strong><div id=\"line-left\" class=\"indices-left\"></div><span class=\"indices-equal\">=</span><div class=\"answer indices-right\"><button id=\"indices-paste\" class=\"indices-paste\" type=\"button\" aria-label=\"Paste above expression into this working space\">Paste above expression</button><div id=\"math-response\" class=\"math-response\" role=\"group\" aria-label=\"Next expression\" tabindex=\"0\"></div><input id=\"response\" hidden type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" inputmode=\"none\" aria-describedby=\"notation\"></div><button id=\"check\" class=\"primary indices-action\" type=\"button\">Check</button></div></div><p id=\"notation\" class=\"tip\">Tap the blank, then use the arrow keys to move between the exponent, fraction and root positions.</p><p id=\"feedback\" class=\"feedback\" role=\"status\" aria-live=\"polite\"></p><div id=\"worked-answer\" class=\"math-line\" aria-live=\"polite\"></div><div class=\"actions\"><button id=\"hint\" type=\"button\">Hint</button><button id=\"show-math-keyboard\" type=\"button\">Maths keyboard</button></div></section><div class=\"mission-pager\" id=\"pager\"><button id=\"fresh\" type=\"button\" class=\"primary\">Next question →</button><button id=\"previous\" type=\"button\">Previous question</button></div></main><div id=\"math-keyboard\" class=\"math-keyboard\" role=\"group\" aria-label=\"Maths keyboard\" hidden><div class=\"math-keyboard-inner\"><div class=\"math-keyboard-head\"><strong>Maths keyboard</strong><div class=\"math-keyboard-head-actions\"><button id=\"use-device-keyboard\" type=\"button\">Use device keyboard</button><button id=\"close-math-keyboard\" type=\"button\" aria-label=\"Close maths keyboard\">Done</button></div></div><div id=\"math-keyboard-grid\" class=\"math-keyboard-grid\"></div></div></div>";const $=id=>root.getElementById(id);const texMath=core.texMath;
const workingStyle=document.createElement('style');
workingStyle.textContent=`
 [hidden]{display:none!important}
 #checked-steps{overflow-x:auto;padding-block:.35em}
 .indices-row--checked{grid-template-columns:max-content max-content 1.2rem minmax(max-content,1fr) max-content;grid-template-areas:"step left equal right action";column-gap:12px;min-width:max-content;width:100%;padding-block:16px}
 .indices-row--checked .indices-left{min-width:max-content;padding-block:.3em;overflow:visible}
 .indices-row--checked .indices-equal{align-self:center;padding-top:0}
 .indices-row--checked .indices-right{display:flex;align-items:center;gap:8px;min-width:max-content;flex-wrap:nowrap;overflow:visible}
 .indices-row--checked .worked-expression{display:block;min-height:0;width:max-content;max-width:none;padding:.3em .15em;overflow:visible;font:normal 24px Cambria,"STIX Two Math","Times New Roman",serif}
 .indices-row--checked .worked-expression math{display:inline-block;vertical-align:middle}
 .indices-row--checked .checked-mark{margin-left:0;white-space:nowrap}
 @media(max-width:650px){.indices-row--checked{grid-template-columns:max-content max-content 1.1rem minmax(max-content,1fr) max-content;grid-template-areas:"step left equal right action";column-gap:8px}.indices-row--checked .worked-expression{font-size:22px}}
`;
workingStyle.textContent+="\n .answer .math-response{display:block;line-height:1.5}\n .math-response .index-cell{vertical-align:baseline}\n .math-response .index-slot{display:block;text-align:center;white-space:nowrap;padding-block:.12em}\n .math-response .index-group{display:inline-flex;align-items:stretch;vertical-align:middle}\n .math-response .index-group-content{display:block;padding-inline:.08em}\n .math-response .index-bracket{display:inline-block;position:relative;align-self:stretch;width:.35em;min-height:1.3em}\n .math-response .index-bracket svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n .math-response .index-bracket path{fill:none;stroke:currentColor;stroke-width:1.5;vector-effect:non-scaling-stroke}\n .math-response .index-powered{display:inline-flex;align-items:baseline;vertical-align:baseline}\n .math-response .index-base{display:inline-block;vertical-align:baseline}\n .math-response .index-powered>.index-power{display:inline-flex;align-self:auto;vertical-align:baseline;transform:translateY(-.6em);margin:0}\n .math-response .index-powered>.index-power sup{display:inline-block;font-size:.7em;line-height:normal;vertical-align:baseline}\n .math-response .index-power .index-fraction{font-size:.92em}\n .math-response .index-cell--required input{min-width:1em!important}\n .math-response .index-cell--required .index-ink:empty::before{content:'□';color:#809088;font-style:normal}\n";
root.append(workingStyle);
window.MathBracketLayout.install(root);
let mathTree=[],mathId=0,activeMathId=null,deviceKeyboard=false;
const newText=(value='')=>({kind:'text',id:'t'+(++mathId),value});
const newNode=(kind)=>({kind,id:'n'+(++mathId)});
const bracketAdapter={newText,newGroup:()=>newNode('group'),caretKey:'position',slots:node=>node.kind==='fraction'?['top','bottom']:node.kind==='root'?['inside','degree']:node.kind==='power'?['exponent']:[]};
const leaves=(nodes=mathTree)=>nodes.flatMap(node=>node.kind==='text'?[node]:node.kind==='fraction'?[...leaves(node.top),...leaves(node.bottom)]:node.kind==='group'?leaves(node.inside):node.kind==='root'?(node.degree?[...leaves(node.degree),...leaves(node.inside)]:leaves(node.inside)):node.kind==='power'&&node.exponent?leaves(node.exponent):[]);
function locate(id,nodes=mathTree,parent=null){for(let i=0;i<nodes.length;i++){const node=nodes[i];if(node.id===id)return {node,nodes,index:i,parent};for(const child of node.kind==='fraction'?['top','bottom']:node.kind==='group'?['inside']:node.kind==='root'?['degree','inside']:node.kind==='power'&&node.exponent?['exponent']:[]){if(!node[child])continue;const found=locate(id,node[child],node);if(found)return found}}return null}
const serialise=nodes=>nodes.map(node=>node.kind==='text'?node.value:node.kind==='group'?'('+serialise(node.inside)+(node.closed?')':''):node.kind==='fraction'?`((${serialise(node.top)})/(${serialise(node.bottom)}))`:node.kind==='root'?(node.degree?`root(${serialise(node.inside)},${serialise(node.degree)})`:`sqrt(${serialise(node.inside)})`):node.kind==='power'?(node.exponent?`^(${serialise(node.exponent)})`:'^2'):'').join('');
function structuralIssue(nodes=mathTree){
 for(const node of nodes){
  if(node.kind==='text')continue;
  if(node.kind==='group'&&!node.closed)return 'Close the bracket around the expression before checking.';
  if(node.kind==='fraction'&&(!serialise(node.top).trim()||!serialise(node.bottom).trim()))return 'Complete the fraction’s numerator and denominator.';
  if(node.kind==='power'&&node.exponent&&!serialise(node.exponent).trim())return 'Enter an exponent or remove the empty power.';
  if(node.kind==='root'&&(!serialise(node.inside).trim()||node.degree&&!serialise(node.degree).trim()))return 'Complete the root expression and its index.';
  for(const child of node.kind==='fraction'?[node.top,node.bottom]:node.kind==='root'?[node.degree||[],node.inside]:node.kind==='group'?[node.inside]:node.kind==='power'?[node.exponent||[]]:[]){const issue=structuralIssue(child);if(issue)return issue;}
 }
 return null;
}
const unfinished=nodes=>Boolean(structuralIssue(nodes));

function renderNodes(nodes,context='answer'){
 return nodes.map((node,nodeIndex)=>{
  if(node.kind==='text'){
   const wrap=document.createElement('span');if(!node.value&&nodes.length>1)wrap.dataset.mathEmptyGap='';wrap.className='index-cell'+(context==='answer'?' index-cell--outer':'');
   const continuation=nodeIndex===nodes.length-1&&nodes[nodeIndex-1]?.kind!=='text'&&nodeIndex>0;
   wrap.classList.toggle('index-cell--continuation',continuation);
   const input=document.createElement('input');input.type='text';input.value=node.value;input.readOnly=!deviceKeyboard;input.inputMode=deviceKeyboard?'text':'none';input.autocomplete='off';input.autocapitalize='off';input.spellcheck=false;
   input.dataset.mathId=node.id;input.setAttribute('aria-label',context==='answer'?'Answer text':context);
   if(context!=='answer'&&context!=='Inside brackets'&&!serialise(nodes).trim()&&nodeIndex===0)wrap.classList.add('index-cell--required');
   wrap.append(input);const ink=document.createElement('span');ink.className='index-ink';ink.setAttribute('aria-hidden','true');wrap.append(ink);const caret=document.createElement('span');caret.className='index-caret';wrap.append(caret);
   input.addEventListener('focus',()=>{activeMathId=node.id;syncCaret(input);if(!deviceKeyboard)keyboardVisible(true)});
   input.addEventListener('click',()=>{activeMathId=node.id;syncCaret(input);if(!deviceKeyboard)keyboardVisible(true)});
   input.addEventListener('keyup',()=>syncCaret(input));input.addEventListener('select',()=>syncCaret(input));
   input.addEventListener('input',()=>{input.value=input.value.toLowerCase();node.value=input.value;const parent=locate(node.id)?.parent;if(parent?.kind==='root')parent.undoOnBackspace=false;resizeCell(input);syncCaret(input);rawAnswer.value=serialise(mathTree);$('worked-answer').textContent=''});
   input.addEventListener('keydown',event=>handleEditorKey(event,node.id));input.addEventListener('paste',e=>{const text=e.clipboardData?.getData('text/plain');if(!text)return;e.preventDefault();try{mathTree=readTree(text.toLowerCase());activeMathId=leaves()[0].id;renderEditor(activeMathId);}catch{message('Check the pasted expression.',false);}});
   resizeCell(input);return wrap;
  }
  const outer=document.createElement('span');outer.className='index-'+node.kind;if(nodes[nodeIndex+1]?.kind==='text')outer.dataset.afterCaret=nodes[nodeIndex+1].id;
  const slot=(items,name)=>{const s=document.createElement('span');s.className='index-slot';s.dataset.mathLevel='';s.append(...renderNodes(items,name));return s};
  if(node.kind==='group'){
   outer.dataset.mathGroup=node.id;outer.dataset.mathGroupClosed=String(node.closed);
   const bracket=side=>{const b=document.createElement('span');b.className='index-bracket';b.dataset.mathFence=side;b.setAttribute('aria-hidden','true');b.innerHTML='<svg viewBox="0 0 12 40" preserveAspectRatio="none"><path d="'+(side==='left'?'M11 1 C1 10 1 30 11 39':'M1 1 C11 10 11 30 1 39')+'"/></svg>';return b;};
   const inside=slot(node.inside,'Inside brackets');inside.classList.add('index-group-content');inside.dataset.mathGroupContent='';outer.append(bracket('left'),inside);if(node.closed)outer.append(bracket('right'));
  }
  if(node.kind==='fraction'){const top=slot(node.top,'Numerator'),bottom=slot(node.bottom,'Denominator');top.classList.add('index-numerator');bottom.classList.add('index-denominator');outer.append(top,bottom)}
  if(node.kind==='root'){
   if(node.degree){const degree=slot(node.degree,'Root index');degree.classList.add('index-root-degree');outer.append(degree)}
   const sign=document.createElement('span');sign.className='index-root-sign';sign.innerHTML='<svg viewBox="0 0 28 40" preserveAspectRatio="none" aria-hidden="true"><path d="M1 22 L7 22 L13 35 L28 0"/></svg>';outer.append(sign);
   const inside=slot(node.inside,'Inside root');inside.classList.add('index-radicand');outer.append(inside);
  }
  if(node.kind==='power'){const sup=document.createElement('sup');if(node.exponent)sup.append(...renderNodes(node.exponent,'Exponent'));else {const two=document.createElement('span');two.dataset.mathStaticGlyph='';two.textContent='2';sup.append(two);}outer.append(sup)}
  return outer;
 }).flat().reduce((out,element)=>{
  if(element.classList.contains('index-power')){
   let i=out.length-1;
   while(i>=0&&out[i].classList.contains('index-cell')&&!out[i].querySelector('input').value.trim())i--;
   if(i>=0){const powered=document.createElement('span');powered.className='index-powered';const base=document.createElement('span');base.className='index-base';base.append(out[i]);powered.append(base,element);out[i]=powered;return out;}
  }
  out.push(element);return out;
 },[]);
}
function paintInk(input){const ink=input.parentElement?.querySelector('.index-ink');if(!ink)return;ink.replaceChildren(...[...input.value].map(char=>{const span=document.createElement('span');span.className=/[a-z]/i.test(char)?'index-letter':/\d/.test(char)?'index-number':'index-symbol';if(char===')'){span.dataset.mathLocalClose='';span.innerHTML=window.MathBracketLayout.svg('right');}else span.textContent=char==='*'?'×':char==='-'?'−':char;return span}))}
function resizeCell(input){const location=locate(input.dataset.mathId);input.parentElement?.toggleAttribute('data-math-empty-gap',!input.value&&location?.nodes.length>1);paintInk(input);const ink=input.parentElement?.querySelector('.index-ink');input.style.width=Math.max(8,Math.ceil(ink?.getBoundingClientRect().width||0)+2)+'px'}
function syncCaret(input){const wrap=input.parentElement;if(!wrap)return;const chars=[...wrap.querySelector('.index-ink').children];let left=1;for(let i=0;i<Math.min(input.selectionStart??input.value.length,chars.length);i++)left+=chars[i].getBoundingClientRect().width;wrap.style.setProperty('--caret-left',left+'px');$('math-response').querySelectorAll('.index-cell.is-active').forEach(el=>el.classList.remove('is-active'));wrap.classList.add('is-active');updateRootKeys()}
function focusCell(id,position){const input=$('math-response').querySelector(`[data-math-id="${id}"]`);if(!input)return;input.parentElement.classList.remove('is-collapsed');input.focus({preventScroll:true});const caret=position===undefined?input.value.length:Math.min(position,input.value.length);input.setSelectionRange(caret,caret);syncCaret(input)}
function normaliseEditorNodes(nodes,focus){
 const out=[];
 for(const node of nodes){
  if(node.kind==='fraction'){node.top=normaliseEditorNodes(node.top,focus);node.bottom=normaliseEditorNodes(node.bottom,focus);}
  if(node.kind==='root'||node.kind==='group'){node.inside=normaliseEditorNodes(node.inside,focus);if(node.degree)node.degree=normaliseEditorNodes(node.degree,focus);}
  if(node.kind==='power'&&node.exponent)node.exponent=normaliseEditorNodes(node.exponent,focus);
  if(node.kind==='text'&&out.at(-1)?.kind==='text'){
   const previous=out.at(-1),prefix=previous.value.length;
   if(focus?.id===node.id){focus.id=previous.id;focus.position=prefix+(focus.position??node.value.length);}
   previous.value+=node.value;continue;
  }
  if(node.kind!=='text'&&(!out.length||out.at(-1).kind!=='text'))out.push(newText());
  out.push(node);
 }
 if(!out.length||out.at(-1).kind!=='text')out.push(newText());
 return out;
}
function layoutPowers(){
 const editor=$('math-response');
 for(const powered of [...editor.querySelectorAll('.index-powered')].reverse()){
  powered.style.paddingTop='0px';powered.style.paddingBottom='0px';
  const exponent=powered.querySelector(':scope > .index-power'),base=powered.querySelector(':scope > .index-base');
  exponent.style.transform='translateY(-.6em)';
  if(exponent.querySelector('.index-fraction,.index-root')){
   const b=base.getBoundingClientRect(),e=exponent.getBoundingClientRect();
   const lift=Math.max(0,e.bottom-(b.top+b.height*.55));
   exponent.style.transform=`translateY(calc(-.6em - ${lift}px))`;
  }
  const box=powered.getBoundingClientRect();if(!box.height)continue;
  const children=[...powered.querySelectorAll('.index-base,.index-power,.index-ink,.index-fraction,.index-root,.index-group')].map(n=>n.getBoundingClientRect()).filter(r=>r.width&&r.height);
  const top=Math.min(box.top,...children.map(r=>r.top)),bottom=Math.max(box.bottom,...children.map(r=>r.bottom));
  powered.style.paddingTop=Math.max(0,Math.ceil(box.top-top+2))+'px';powered.style.paddingBottom=Math.max(0,Math.ceil(bottom-box.bottom+2))+'px';
 }
 window.MathBracketLayout.layout(editor);
}
function refreshEditorLayout(){requestAnimationFrame(()=>{if(!active||deviceKeyboard||$('active-step').hidden)return;$('math-response').querySelectorAll('input[data-math-id]').forEach(resizeCell);layoutPowers();const input=currentCell();if(input)syncCaret(input);});}

function renderEditor(focusId,position){const focus={id:focusId||activeMathId,position};mathTree=window.MathBracketLayout.reconcile(mathTree,bracketAdapter,focus);mathTree=normaliseEditorNodes(mathTree,focus);activeMathId=focus.id;const editor=$('math-response');editor.dataset.mathLevel='';editor.replaceChildren(...renderNodes(mathTree));editor.querySelectorAll('[data-math-id]').forEach(input=>{resizeCell(input);const at=locate(input.dataset.mathId);if(!input.value&&at.nodes.length>1&&at.index!==at.nodes.length-1){input.parentElement.classList.add('is-collapsed');}});rawAnswer.value=serialise(mathTree);if(focusId)focusCell(focus.id,focus.position);else updateRootKeys();layoutPowers();refreshEditorLayout();saveWork()}
function resetMathEditor(){mathTree=[newText()];activeMathId=mathTree[0].id;rawAnswer.value='';renderEditor()}
function currentCell(){return $('math-response').querySelector(`[data-math-id="${activeMathId}"]`)||$('math-response').querySelector('[data-math-id]')}
function moveCell(direction){const all=navigationLeaves(),index=all.findIndex(n=>n.id===activeMathId),next=all[index+direction];if(next)focusCell(next.id,direction>0?0:undefined);else if(direction>0){const last=all.at(-1);if(last)focusCell(last.id)}}
function insertText(value){if(value==='('){openGroup();return;}if(value===')'){closeGroup();return;}const input=currentCell();if(!input)return;const at=locate(input.dataset.mathId),node=at.node,start=input.selectionStart??node.value.length,end=input.selectionEnd??start;node.value=node.value.slice(0,start)+value+node.value.slice(end);if(at.parent?.kind==='root')at.parent.undoOnBackspace=false;renderEditor(node.id,start+value.length);$('worked-answer').textContent=''}
function openGroup(){
 const input=currentCell();if(!input)return;const at=locate(input.dataset.mathId),start=input.selectionStart??0,end=input.selectionEnd??start;
 const before=at.node.value.slice(0,start),after=at.node.value.slice(end),selected=at.node.value.slice(start,end),group=newNode('group');
 group.closed=Boolean(selected);group.inside=selected?[newText(selected)]:[newText(after),...at.nodes.slice(at.index+1)];
 const target=group.inside[0].id;
 at.nodes.splice(at.index,selected?1:at.nodes.length-at.index,newText(before),group,newText(selected?after:''));
 renderEditor(target,0);
}
function closeGroup(){
 const input=currentCell();if(!input)return;const at=locate(input.dataset.mathId),parent=at.parent;
 if(parent?.kind!=='group'){insertLiteral(')');return;}
 const holder=locate(parent.id);parent.closed=true;
 if(at.nodes===parent.inside){
  const position=input.selectionStart??at.node.value.length,after=at.node.value.slice(position),tail=[newText(after),...at.nodes.slice(at.index+1)];
  at.node.value=at.node.value.slice(0,position);at.nodes.splice(at.index+1);
  holder.nodes.splice(holder.index+1,0,...tail);
 }
 if(holder.nodes[holder.index+1]?.kind!=='text')holder.nodes.splice(holder.index+1,0,newText());
 renderEditor(holder.nodes[holder.index+1].id,0);
}
function insertLiteral(value){const input=currentCell();if(!input)return;const at=locate(input.dataset.mathId),start=input.selectionStart??at.node.value.length,end=input.selectionEnd??start;at.node.value=at.node.value.slice(0,start)+value+at.node.value.slice(end);renderEditor(at.node.id,start+value.length);}
function hasRootOperand(){const input=currentCell();if(!input)return false;const at=locate(input.dataset.mathId),start=input.selectionStart??0,end=input.selectionEnd??start;const prefix=at.nodes.slice(0,at.index).map(node=>serialise([node])).join('')+at.node.value.slice(0,end);return /[a-z0-9)]$/i.test(prefix)}
function updateRootKeys(){const enabled=true;$('math-keyboard-grid').querySelectorAll('button[data-root-key]').forEach(button=>button.disabled=!enabled)}
function splitAtLastOperator(parts){let depth=0;
 for(let i=parts.length-1;i>=0;i--){const part=parts[i];if(part.kind!=='text')continue;
  for(let j=part.value.length-1;j>=0;j--){const char=part.value[j];if(char===')'){depth++;continue}if(char==='('){depth--;continue}
   if(depth!==0||!'+−-×÷*/±'.includes(char))continue;
   const preceding=serialise(parts.slice(0,i))+part.value.slice(0,j);
   if(char!=='±'&&!/[a-z0-9)]$/i.test(preceding))continue;
   const left=part.value.slice(0,j+1),right=part.value.slice(j+1);
   return {outside:[...parts.slice(0,i),newText(left)],term:[...(right?[newText(right)]:[]),...parts.slice(i+1)]};
  }
 }
 return {outside:[],term:parts};
}
function insertStructure(kind){const input=currentCell();if(!input)return;const at=locate(input.dataset.mathId),start=input.selectionStart??at.node.value.length,end=input.selectionEnd??start,selected=at.node.value.slice(start,end),before=at.node.value.slice(0,start),after=at.node.value.slice(end);
 
 if(['power','square'].includes(kind)&&!selected){
  let previous=at.nodes[at.index-1];
  if(!/[a-z0-9)]$/i.test(before.trim())&&!(!before.trim()&&previous&&['fraction','root','group'].includes(previous.kind))){message('Enter a base before adding a power.',false);return;}
 }
 const node=newNode(kind);let target=null;
 const takePrefix=!selected&&['fraction','root','nth-root'].includes(kind);
 const prefix=takePrefix?[...at.nodes.slice(0,at.index).filter(part=>part.kind!=='text'||part.value),...(before?[newText(before)]:[])]:[];
 const split=takePrefix?splitAtLastOperator(prefix):{outside:[],term:prefix};
 const carried=takePrefix?split.term:[newText(selected)];
 if(kind==='fraction'){node.top=carried.length?carried:[newText()];node.bottom=[newText()];target=(serialise(node.top)?node.bottom:node.top)[0].id}
 if(kind==='root'){node.inside=carried.length?carried:[newText()];if(node.inside.at(-1).kind!=='text')node.inside.push(newText());node.degree=null;node.undoOnBackspace=true;target=node.inside.at(-1).id}
 if(kind==='nth-root'){node.kind='root';node.inside=carried.length?carried:[newText()];node.degree=[newText()];node.undoOnBackspace=true;target=node.degree[0].id}
 if(kind==='power'){node.exponent=[newText()];target=node.exponent[0].id}
 if(kind==='square'){node.kind='power';node.exponent=null;target=null}
 const afterNode=newText(after);
 if(takePrefix)at.nodes.splice(0,at.index+1,...(split.outside.length?split.outside:[newText()]),node,afterNode);
 else at.nodes.splice(at.index,1,newText(['power','square'].includes(kind)?before+selected:before),node,afterNode);
 renderEditor(target||afterNode.id,target?undefined:0);$('worked-answer').textContent='';saveWork();
}
function unwrapStructure(structure){
 const holder=locate(structure.id),nodes=holder.nodes,index=holder.index;
 const restored=structure.kind==='fraction'?structure.top:['root','group'].includes(structure.kind)?structure.inside:[];
 const hasRight=nodes[index+1]?.kind==='text',right=hasRight?nodes[index+1]:newText(),rightLength=right.value.length;
 nodes.splice(index,1,...restored,...(hasRight?[]:[right]));
 for(let i=nodes.length-2;i>=0;i--)if(nodes[i].kind==='text'&&nodes[i+1].kind==='text'){
  nodes[i+1].value=nodes[i].value+nodes[i+1].value;nodes.splice(i,1);
 }
 renderEditor(right.id,right.value.length-rightLength);
 $('worked-answer').textContent='';saveWork();
}
function erase(){const input=currentCell();if(!input)return;const at=locate(input.dataset.mathId),a=input.selectionStart??0,b=input.selectionEnd??a;
 if(at.parent?.kind==='root'&&at.parent.undoOnBackspace&&a===b&&((at.parent.degree?.[0]===at.node&&a===0)||(at.parent.inside.at(-1)===at.node&&a===at.node.value.length))){unwrapStructure(at.parent);return}
 if(a!==b||a>0){at.node.value=at.node.value.slice(0,a===b?a-1:a)+at.node.value.slice(b);if(at.parent?.kind==='root')at.parent.undoOnBackspace=false;renderEditor(at.node.id,a===b?a-1:a);return}
 const previous=at.nodes[at.index-1];if(previous&&previous.kind!=='text'){
  const suffix=at.node,holder=locate(previous.id);holder.nodes.splice(holder.index,1);renderEditor(suffix.id,0);saveWork();return;
 }
 if(at.parent&&at.index===0&&!serialise([at.node])){unwrapStructure(at.parent);return}
 moveCell(-1);
}
function handleEditorKey(event,id){const input=event.currentTarget;if(event.key==='Enter'){event.preventDefault();$('check').click();return}
 if(event.key==='ArrowRight'&&input.selectionStart===input.value.length){const all=navigationLeaves();if(all.at(-1).id!==id){event.preventDefault();moveCell(1)}}
 if(event.key==='ArrowLeft'&&input.selectionStart===0){const all=navigationLeaves();if(all[0].id!==id){event.preventDefault();moveCell(-1)}}
 if(event.key==='Backspace'&&(input.readOnly||input.selectionStart===0)){event.preventDefault();erase()}
}
function editorKey(action){if(action==='left'||action==='right'){
 const input=currentCell();if(!input)return;const pos=action==='left'?input.selectionStart:input.selectionEnd;
 if(action==='left'&&pos>0)focusCell(input.dataset.mathId,pos-1);else if(action==='right'&&pos<input.value.length)focusCell(input.dataset.mathId,pos+1);else moveCell(action==='left'?-1:1);return}
 if(action==='delete'){erase();return}
 if(action==='check'){$('check').click();return}
 if(['fraction','sqrt','root','power','square'].includes(action)){insertStructure(action==='sqrt'?'root':action==='root'?'nth-root':action);return}
 insertText(action);
}
function editorValue(){return deviceKeyboard?rawAnswer.value:serialise(mathTree)}

function editableFromMathML(node){
 const children=[...node.children];
 if(node.localName==='mrow'&&children[0]?.localName==='mo'&&children[0].textContent==='('&&children.at(-1)?.localName==='mo'&&children.at(-1).textContent===')'){
  const group=newNode('group');group.closed=true;group.inside=children.slice(1,-1).flatMap(editableFromMathML);return [group];
 }
 const parts=()=>{const out=[];for(const child of children)for(const item of editableFromMathML(child)){if(item.kind==='text'&&out.at(-1)?.kind==='text')out.at(-1).value+=item.value;else out.push(item)}return out};
 if(['math','mrow'].includes(node.localName))return parts();
 if(['mi','mn','mo'].includes(node.localName))return [newText(node.textContent.replaceAll('−','-'))];
 if(node.localName==='mfrac'){const fraction=newNode('fraction');fraction.top=editableFromMathML(children[0]);fraction.bottom=editableFromMathML(children[1]);return [fraction]}
 if(node.localName==='msup'){const power=newNode('power');power.exponent=editableFromMathML(children[1]);return [...editableFromMathML(children[0]),power]}
 if(['msqrt','mroot'].includes(node.localName)){const root=newNode('root');root.inside=editableFromMathML(children[0]);root.degree=node.localName==='mroot'?editableFromMathML(children[1]):null;return [root]}
 return [newText(node.textContent)];
}
function pasteIndexExpression(){
 const above=checkedSteps.at(-1);
 if(deviceKeyboard){rawAnswer.value=above?.value||current.ascii;rawAnswer.focus({preventScroll:true});saveWork();rawAnswer.setSelectionRange(rawAnswer.value.length,rawAnswer.value.length);return}
 if(above?.tree)mathTree=structuredClone(above.tree);
 else if(above)mathTree=readTree(above.value);
 else {const holder=document.createElement('div');holder.innerHTML=texMath(current.tex);mathTree=editableFromMathML(holder.firstElementChild)}
 if(mathTree.at(-1)?.kind!=='text')mathTree.push(newText());
 activeMathId=leaves().at(-1)?.id;renderEditor();$('worked-answer').textContent='';focusCell(activeMathId);
}
const mathNS='http://www.w3.org/1998/Math/MathML';
function mathElement(tag,children=[],text){const node=document.createElementNS(mathNS,tag);if(text!==undefined)node.textContent=text;node.append(...children);return node;}
function treeMath(nodes){
 const row=items=>mathElement('mrow',items),fence=value=>{const node=mathElement('mo',[],value);node.setAttribute('fence','true');node.setAttribute('stretchy','true');node.setAttribute('symmetric','true');return node;};
 const out=[];
 for(const node of nodes){
  if(node.kind==='text'){
   for(const token of node.value.match(/\d+|[a-z]|\s+|[^\da-z\s]/gi)||[]){
    if(/^\s+$/.test(token)){out.push(mathElement('mspace'));out.at(-1).setAttribute('width','.12em');}
    else out.push(mathElement(/^\d+$/.test(token)?'mn':/^[a-z]$/i.test(token)?'mi':'mo',[],({'*':'×','-':'−','/':'÷'}[token]||token)));
   }
  }else if(node.kind==='fraction')out.push(mathElement('mfrac',[treeMath(node.top),treeMath(node.bottom)]));
  else if(node.kind==='root')out.push(mathElement(node.degree?'mroot':'msqrt',node.degree?[treeMath(node.inside),treeMath(node.degree)]:[treeMath(node.inside)]));
  else if(node.kind==='group')out.push(row([fence('('),treeMath(node.inside),...(node.closed?[fence(')')]:[])]));
  else if(node.kind==='power'){
   let index=out.length-1;while(index>=0&&out[index].localName==='mspace')index--;
   const base=index>=0?out[index]:mathElement('mi',[],'□');
   const power=mathElement('msup',[base,node.exponent?treeMath(node.exponent):mathElement('mn',[],'2')]);
   if(index>=0)out[index]=power;else out.push(power);
  }
 }
 return row(out);
}
function workingMath(tree){return mathElement('math',[treeMath(tree)]);}

function renderWorkingRows(){const host=$('checked-steps');host.replaceChildren();checkedSteps.forEach((step,i)=>{
 const row=document.createElement('div');row.className='indices-row indices-row--checked';const label=document.createElement('strong');label.className='indices-step';label.textContent='Step '+(i+1);
 const left=document.createElement('span');left.className='indices-left';left.innerHTML=texMath(current.tex);
 const equal=document.createElement('span');equal.className='indices-equal';equal.textContent='=';
 const right=document.createElement('span');right.className='indices-right';const expression=document.createElement('span');expression.className='worked-expression';expression.replaceChildren(workingMath(step.tree||readTree(step.value)));const mark=document.createElement('small');mark.className='checked-mark';mark.textContent='✓ Checked';right.append(expression,mark);
 const edit=document.createElement('button');edit.className='indices-action';edit.type='button';edit.textContent='Edit';edit.setAttribute('aria-label','Edit step '+(i+1));edit.onclick=()=>{
  checkedSteps=checkedSteps.slice(0,i);pointerCaret=null;deviceKeyboard=false;
  $('response').hidden=true;$('math-response').hidden=false;
  // Make the row visible before measuring the restored glyphs.
  renderWorkingRows();mathTree=step.tree?structuredClone(step.tree):readTree(step.value);activeMathId=leaves()[0]?.id;
  renderEditor(activeMathId,0);refreshEditorLayout();message('Edit this line, then check it again.',false);
 };
 row.append(label,left,equal,right,edit);host.append(row)
 });$('step-number').textContent='Step '+(checkedSteps.length+1);$('line-left').innerHTML=texMath(current.tex);$('active-step').hidden=Boolean(checkedSteps.at(-1)?.final);$('notation').hidden=Boolean(checkedSteps.at(-1)?.final);refreshEditorLayout();
}
let current=null,checkedSteps=[],attempt=0,onSolved=null,onNext=null,workKey='',reported=false,busy=false,active=false,showHints=true;
const rawAnswer=$('response'),answer=$('math-response'),keyboard=$('math-keyboard');
function readTree(source){const holder=document.createElement('div');holder.innerHTML=core.asciiMath(source,true);return editableFromMathML(holder.firstElementChild);}
function saveWork(){if(!workKey||!active)return;try{sessionStorage.setItem(workKey,JSON.stringify({eq:current.ascii,tree:mathTree,steps:checkedSteps,reported,device:deviceKeyboard,raw:rawAnswer.value}));}catch{}}
function focusNext(){const entry=leaves().find(n=>n.kind==='text')||mathTree[0];if(deviceKeyboard)rawAnswer.focus({preventScroll:true});else if(entry){activeMathId=entry.id;focusCell(entry.id);keyboardVisible(true);}requestAnimationFrame(()=>{if(!active)return;const r=(deviceKeyboard?rawAnswer:answer).getBoundingClientRect(),bottom=keyboard.hidden?innerHeight:keyboard.getBoundingClientRect().top;if(r.bottom>bottom-12)window.scrollBy({top:r.bottom-bottom+12,behavior:'instant'});});}
function message(text,good){$('feedback').textContent=text;$('feedback').className='feedback '+(good?'good':'bad');}
function recordWorking(value,final){checkedSteps.push({value,tree:deviceKeyboard?readTree(value):structuredClone(mathTree),final});if(!final)resetMathEditor();renderWorkingRows();saveWork();}
$('check').onclick=()=>{
 if(!active||busy||checkedSteps.at(-1)?.final)return;
 const value=core.normaliseInput(editorValue());if(!value){message('Enter an expression first.',false);return;}attempt++;
 try{
  if(!deviceKeyboard){const issue=structuralIssue();if(issue)throw Error(issue);}
  const result=core.check(value,current);
  if(value.replace(/\s/g,'')===(checkedSteps.at(-1)?.value||current.ascii).replace(/\s/g,''))throw Error('This repeats the previous expression. Show the next simplification.');
  recordWorking(value,result.final);
  if(!result.final){message('✓ Equivalent step. '+result.issue+' Continue on the next line.',true);focusNext();return;}
  message(core.answerForm(current)==='radical'?'Correct! Your answer is in radical form.':'Correct! Your expression is fully simplified.',true);keyboardVisible(false);currentCell()?.blur();rawAnswer.blur();
  if(!reported){reported=true;saveWork();onSolved?.(result.value);}
 }catch(e){message(e.message||'Check the notation.',false);if(!deviceKeyboard){focusCell(activeMathId);keyboardVisible(true);}}
};
$('hint').onclick=()=>{if(!showHints)return;message(current.hint,false);};
$('previous').onclick=()=>{};
$('fresh').onclick=()=>{if(!busy)onNext?.();};
$('restart').onclick=()=>{if(busy)return;checkedSteps=[];resetMathEditor();renderWorkingRows();message('',false);saveWork();keyboardVisible(false);};
rawAnswer.addEventListener('input',()=>{rawAnswer.value=rawAnswer.value.toLowerCase();saveWork();});
rawAnswer.addEventListener('keydown',e=>{if(e.key==='Enter')$('check').click();});
const pasteButton=$('indices-paste');pasteButton.addEventListener('pointerdown',e=>e.preventDefault());pasteButton.onclick=pasteIndexExpression;
const touchKeyboard=true; // Read-only before focus prevents Safari's native keyboard in maths mode.
let openingAnswerTap=false,pointerHeld=false,pendingOpen=false,savedPadding='';
function keyboardVisible(visible){
 if(visible&&(!active||deviceKeyboard))return;
 if(visible&&pointerHeld&&keyboard.hidden){pendingOpen=true;return;}
 const wasVisible=!keyboard.hidden;if(visible===wasVisible)return;
 keyboard.hidden=!visible;
 if(visible){savedPadding=document.body.style.paddingBottom;document.body.style.paddingBottom='calc('+getComputedStyle(document.body).paddingBottom+' + '+(keyboard.getBoundingClientRect().height+16)+'px)';}
 else document.body.style.paddingBottom=savedPadding;
 $('show-math-keyboard').setAttribute('aria-expanded',String(visible));
 if(visible)requestAnimationFrame(()=>{if(!active||keyboard.hidden)return;const field=answer.getBoundingClientRect(),top=keyboard.getBoundingClientRect().top;if(field.bottom>top-14)window.scrollBy({top:field.bottom-top+14,behavior:'instant'});});
}
function mathKey(action){if(active&&!busy)editorKey(action);}
function renderMathKeyboard(){
 const grid=$('math-keyboard-grid');grid.replaceChildren();
 function panel(className){const el=document.createElement('div');el.className='math-keyboard-panel '+className;grid.append(el);return el}
 function key(parent,label,action,options={}){const button=document.createElement('button');button.type='button';
  if(options.span)button.style.gridColumn='span '+options.span;
  if(options.kind)button.classList.add(options.kind);
  if(options.className)button.classList.add(options.className);
  if(action==='sqrt'||action==='root')button.dataset.rootKey='true';
  button.setAttribute('aria-label',options.name||label);
  if(action==='fraction')button.innerHTML='<span class="math-keyboard-frac" aria-hidden="true"><span>□</span><span>□</span></span>';
  else if(action==='power')button.innerHTML='<span class="key-power" aria-hidden="true">a<sup>□</sup></span>';
  else if(action==='square')button.innerHTML='<span class="key-power" aria-hidden="true">a<sup>2</sup></span>';
  else if(action==='sqrt'||action==='root')button.innerHTML='<span class="key-root" aria-hidden="true">'+(action==='root'?'<span class="key-root-degree">□</span>':'')+'<span class="key-root-sign"><svg viewBox="0 0 28 40" preserveAspectRatio="none"><path d="M1 22 L7 22 L13 35 L27 2"/></svg></span><span class="key-root-inside">□</span></span>';
  else if(options.kind==='math-variable')button.innerHTML='<math aria-hidden="true"><mi>'+label+'</mi></math>';
  else button.textContent=label;
  button.addEventListener('pointerdown',event=>event.preventDefault());button.onclick=()=>action==='done'?$('close-math-keyboard').click():mathKey(action);parent.append(button)
 }
 const math=panel('math-keyboard-panel--math');
 function group(className){const el=document.createElement('div');el.className=className;math.append(el);return el}
 const wxyz=group('math-keyboard-letter-group'),abcd=group('math-keyboard-letter-group'),notation=group('math-keyboard-notation-group');
 for(const variable of 'wxyz')key(wxyz,variable,variable,{kind:'math-variable'});
 for(const variable of 'abcd')key(abcd,variable,variable,{kind:'math-variable'});
 key(notation,'(', '(');key(notation,')',')');
 key(notation,'±','±',{name:'Insert plus or minus'});key(notation,'fraction','fraction',{name:'Insert numerator and denominator'});
 key(notation,'a²','square',{name:'Insert square'});key(notation,'aᵇ','power',{name:'Insert exponent'});
 key(notation,'√','sqrt',{name:'Insert square root'});key(notation,'ⁿ√','root',{name:'Insert nth root'});
 const numbers=panel('math-keyboard-panel--numbers');
 for(const row of [['7','8','9'],['4','5','6'],['1','2','3']])for(const item of row)key(numbers,item,item);
 key(numbers,'0','0',{span:3});
 const operators=panel('math-keyboard-panel--operators');
 for(const item of ['+','−','×','÷','='])key(operators,item,item,{kind:'math-operator'});
 const actions=panel('math-keyboard-panel--actions');
 key(actions,'←','left',{name:'Move cursor left'});key(actions,'→','right',{name:'Move cursor right'});
 key(actions,'⌫','delete',{span:2,name:'Backspace'});
 key(actions,'Check','check',{span:2,className:'math-keyboard-check',name:'Check answer'});
 key(actions,'Done','done',{span:2,className:'math-keyboard-done',name:'Close maths keyboard'});
 updateRootKeys();
}
function navigationLeaves(){return leaves();}
$('show-math-keyboard').onclick=()=>{if(deviceKeyboard){try{mathTree=readTree(rawAnswer.value||'');}catch{mathTree=[newText(rawAnswer.value)];}deviceKeyboard=false;rawAnswer.hidden=true;answer.hidden=false;activeMathId=navigationLeaves()[0]?.id;renderEditor();}keyboardVisible(true);focusCell(activeMathId);};
$('close-math-keyboard').onclick=()=>{keyboardVisible(false);currentCell()?.blur();rawAnswer.blur();};
$('use-device-keyboard').onclick=()=>{rawAnswer.value=serialise(mathTree);deviceKeyboard=true;answer.hidden=true;rawAnswer.hidden=false;keyboardVisible(false);rawAnswer.readOnly=false;rawAnswer.inputMode='text';rawAnswer.focus({preventScroll:true});saveWork();};
let pointerCaret=null,pointerCaretVersion=0;
function placePointerCaret(event){
 const boundary=window.MathBracketLayout.boundaryAt(answer,event.clientX,event.clientY);
 const gap=event.target.closest('[data-math-empty-gap]');
 const explicit=boundary||gap?.querySelector('input')?.dataset.mathId;
 const slot=event.target.closest('.index-slot')||answer;
 const candidates=[...slot.querySelectorAll('input[data-math-id]')].filter(input=>!input.parentElement.classList.contains('is-collapsed'));
 const distance=input=>{
  const ink=input.parentElement.querySelector('.index-ink');
  const box=(input.value&&ink?ink:input).getBoundingClientRect();
  const dx=Math.max(box.left-event.clientX,0,event.clientX-box.right);
  const dy=Math.max(box.top-event.clientY,0,event.clientY-box.bottom);
  return dx*dx+dy*dy;
 };
 const input=(explicit&&answer.querySelector('[data-math-id="'+explicit+'"]'))||candidates.sort((a,b)=>distance(a)-distance(b))[0]||currentCell();
 if(!input)return;
 let position=0;
 for(const character of input.parentElement.querySelector('.index-ink').children){
  const box=character.getBoundingClientRect();
  if(event.clientX<box.left+box.width/2)break;
  position++;
 }
 input.readOnly=true;input.inputMode='none';
 if(explicit)position=0;
 pointerCaret={id:input.dataset.mathId,position,value:input.value,version:++pointerCaretVersion};
 focusCell(input.dataset.mathId,position);
}
// Touch browsers may reposition a readonly input's native caret after pointerdown.
// Keep the position measured from the visible glyphs through the click event.
answer.addEventListener('click',event=>{
 if(!active||deviceKeyboard||!pointerCaret)return;
 event.preventDefault();
 const picked=pointerCaret;
 const restore=()=>{if(active&&!deviceKeyboard&&picked.version===pointerCaretVersion&&locate(picked.id)?.node.value===picked.value)focusCell(picked.id,picked.position);};
 restore();requestAnimationFrame(restore);
},true);
root.addEventListener('pointerdown',event=>{
 if(!active)return;
 if(event.target.closest('button')){event.preventDefault();return;}
 if(!deviceKeyboard&&answer.contains(event.target)){
  pointerHeld=true;event.preventDefault();
  placePointerCaret(event);
 }
},true);
const releasePointer=()=>{pointerHeld=false;if(pendingOpen){pendingOpen=false;requestAnimationFrame(()=>keyboardVisible(true));}};
document.addEventListener('pointerup',releasePointer,true);document.addEventListener('pointercancel',releasePointer,true);
root.addEventListener('keydown',event=>{
 const input=event.target;if(!active||deviceKeyboard||!input.matches('input[data-math-id]')||event.ctrlKey||event.metaKey||event.altKey)return;
 if(event.key.length===1){event.preventDefault();if(event.key==='^')editorKey('power');else insertText(event.key.toLowerCase());}
},true);
answer.addEventListener('click',()=>{
 if(!deviceKeyboard&&active){
  if(root.activeElement!==currentCell())focusCell(activeMathId);
  keyboardVisible(true);
 }
});
answer.addEventListener('keydown',event=>{if(event.target===answer&&(event.key==='Enter'||event.key===' ')){event.preventDefault();focusCell(activeMathId);keyboardVisible(true);}});
const outsideClick=event=>{if(!active)return;if(!event.composedPath().includes(mount))keyboardVisible(false);};document.addEventListener('click',outsideClick);
return {
 open(q,position,total,hints,next,solved,key,serverSolved=false){
  this.deactivate();active=true;mount.hidden=false;
  const savedKey=key||'';let saved=null;try{saved=JSON.parse(sessionStorage.getItem(savedKey));}catch{}
  current={...q,ascii:q.eq,expected:core.parse(q.eq)};workKey='';onSolved=solved;onNext=next;showHints=hints;reported=false;busy=false;attempt=0;checkedSteps=[];deviceKeyboard=false;rawAnswer.hidden=true;answer.hidden=false;
  resetMathEditor();
  try{const old=saved;if(old&&old.eq===q.eq){mathTree=old.tree;checkedSteps=(old.steps||[]).map(step=>({...step,final:core.check(step.value,current).final}));reported=!!old.reported&&Boolean(checkedSteps.at(-1)?.final);mathId=Math.max(mathId,...leaves().map(n=>Number(n.id.slice(1))||0))+100;activeMathId=navigationLeaves()[0]?.id;renderEditor();if(old.device){deviceKeyboard=true;rawAnswer.value=old.raw||'';rawAnswer.hidden=false;answer.hidden=true;rawAnswer.inputMode='text';rawAnswer.readOnly=false;}}}catch{}
  workKey=savedKey;
  root.querySelector('.hero').hidden=true;$('subtitle').textContent='Question '+position+' of '+total;$('heading').textContent=core.instruction(q);$('instructions').hidden=true;$('rule').hidden=true;$('problem').innerHTML=texMath(q.tex);
  $('hint').hidden=!hints;$('worked-answer').textContent='';message(checkedSteps.at(-1)?.final?'Correct! This question is complete.':'',true);renderWorkingRows();renderMathKeyboard();$('fresh').hidden=position>=total;$('fresh').disabled=position>=total;
  // Recover a locally completed answer if a connection failure interrupted its save.
  if(onSolved&&checkedSteps.at(-1)?.final&&!serverSolved){const value=core.signature(core.parse(checkedSteps.at(-1).value)),save=onSolved,key=workKey;queueMicrotask(()=>{if(active&&workKey===key)save(value);});}
 },
 deactivate(){if(active)saveWork();active=false;pendingOpen=false;keyboardVisible(false);currentCell()?.blur();rawAnswer.blur();},
 setBusy(value,last){busy=value;$('check').disabled=value;$('restart').disabled=value;$('fresh').disabled=value||last;root.querySelectorAll('.indices-action').forEach(b=>b.disabled=value);},
 placePrevious(button){$('previous').hidden=true;$('pager').append(button);},
 focusQuestion(){$('heading').tabIndex=-1;$('heading').focus({preventScroll:true});},
 reset(){this.deactivate();},
};

};
