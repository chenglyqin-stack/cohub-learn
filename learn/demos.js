/* coHub Learn: short looping demos (like a GIF) for lesson slides.
   In content.js give a slide "demo": "<name>". Each demo is plain HTML; parts with data-s="n"
   appear at step n, then the loop starts again. Only the demo on the visible slide runs.
   No real account, email or file of the user is shown: names are made up for the demo. */
(function(){
const css = `
.dmw{container-type:inline-size}
.demo{width:100%;aspect-ratio:4/3;border-radius:14px;overflow:hidden;position:relative;background:#FFFFFF;border:1px solid #E6E0D8;box-shadow:0 10px 26px #241B1714;font:400 3.1cqi/1.45 "Outfit","Kantumruy Pro",sans-serif;color:#241B17;text-align:left}
.demo *{box-sizing:border-box}
.demo [data-s]{opacity:0;transform:translateY(1.6cqi);transition:opacity .45s,transform .45s}
.demo [data-s].on{opacity:1;transform:none}
.demo .bar{height:9cqi;display:flex;align-items:center;gap:1.4cqi;padding:0 3cqi;background:#F3EFEA;border-bottom:1px solid #E6E0D8}
.demo .bar i{width:2.2cqi;height:2.2cqi;border-radius:50%;background:#E0634F}.demo .bar i+i{background:#D67A34}.demo .bar i+i+i{background:#3FA39B}
.demo .url{margin-left:2cqi;flex:1;height:5.4cqi;border-radius:3cqi;background:#FFFFFF;font:500 2.6cqi/5.4cqi "JetBrains Mono",monospace;padding:0 2.4cqi;color:#6B5F57}
.demo .body{position:absolute;inset:9cqi 0 0 0;padding:3cqi 4cqi;display:flex;flex-direction:column;gap:2.2cqi}
.demo .me{align-self:flex-end;max-width:80%;background:#F3EFEA;border-radius:3cqi;padding:1.8cqi 2.6cqi}
.demo .ai{align-self:flex-start;max-width:86%;display:flex;gap:2cqi;align-items:flex-start}
.demo .ai b.av{flex:none;width:5.6cqi;height:5.6cqi;border-radius:50%;background:#D67A34;display:grid;place-items:center;color:#fff;font-size:2.6cqi}
.demo .chip{display:inline-flex;align-items:center;gap:1.2cqi;border:1px solid #E6E0D8;background:#fff;border-radius:2cqi;padding:1cqi 2cqi;font:500 2.6cqi/1.3 "JetBrains Mono",monospace;margin:0 1cqi 1cqi 0}
.demo .chip em{font-style:normal;width:3.6cqi;height:3.6cqi;border-radius:1cqi;background:#1E7A74;color:#fff;display:grid;place-items:center;font-size:1.9cqi}
.demo .chip.o em{background:#D67A34}
.demo .mono{font:500 2.7cqi/1.5 "JetBrains Mono",monospace}
.demo .pg{height:2cqi;border-radius:1cqi;background:#E6E0D8;overflow:hidden;margin-top:1.2cqi;width:40cqi}.demo .pg i{display:block;height:100%;width:0;background:#1E7A74;transition:width 2.2s linear}.demo .pg.on i{width:100%}
.demo .res{display:flex;gap:2.4cqi;align-items:center;border:1px solid #E6E0D8;border-radius:2.4cqi;padding:1.6cqi;background:#FBFAF7}
.demo .thumb{width:11cqi;aspect-ratio:9/16;border-radius:1.6cqi;background:linear-gradient(160deg,#11514D,#1E7A74 60%,#D67A34);display:grid;place-items:center;flex:none}
.demo .thumb:after{content:"";border-left:2.6cqi solid #fff;border-top:1.6cqi solid transparent;border-bottom:1.6cqi solid transparent;margin-left:.6cqi}
.demo .btn{display:inline-block;background:#1E7A74;color:#fff;border-radius:2cqi;padding:.8cqi 2.4cqi;font-weight:600;font-size:2.6cqi;margin-top:1cqi}
.demo .dots span{display:inline-block;width:1.6cqi;height:1.6cqi;border-radius:50%;background:#B9AFA6;margin-right:.8cqi;animation:dmb 1s infinite}.demo .dots span+span{animation-delay:.2s}.demo .dots span+span+span{animation-delay:.4s}
@keyframes dmb{50%{transform:translateY(-1cqi);background:#D67A34}}
.demo .inp{position:absolute;left:4cqi;right:4cqi;bottom:3cqi;height:8cqi;border:1px solid #E6E0D8;border-radius:3cqi;display:flex;align-items:center;padding:0 2.6cqi;color:#6B5F57;background:#fff}
.demo .inp:after{content:"";margin-left:auto;width:5cqi;height:5cqi;border-radius:1.6cqi;background:#D67A34}
.demo.dark{background:#1F1A17;color:#F0E6DA;border-color:#1F1A17}
.demo.dark .bar{background:#2E2622;border-color:#3A302A}
.demo.dark .body{font:500 2.8cqi/1.6 "JetBrains Mono",monospace;gap:.9cqi}
.demo .g{color:#9FE0D9}.demo .o{color:#F0A869}.demo .m{color:#9A8E85}
.demo .cur:after{content:"";display:inline-block;width:1.4cqi;height:3cqi;background:#D67A34;vertical-align:middle;margin-left:.4cqi;animation:dmc 1s steps(1) infinite}
@keyframes dmc{50%{opacity:0}}
.demo .side{position:absolute;left:0;top:9cqi;bottom:0;width:32cqi;background:#F7F3EE;border-right:1px solid #E6E0D8;padding:3cqi 2.4cqi;display:flex;flex-direction:column;gap:1.4cqi;font:500 2.5cqi/1.3 "JetBrains Mono",monospace}
.demo .side .f{padding:1cqi 1.4cqi;border-radius:1.4cqi;transition:background .4s}
.demo .side .f.hl{background:#DCEFEC}
.demo .side .f.new{background:#FBE5D2;color:#9A5420}
.demo .side + .body{left:32cqi}
.demo .ph{position:absolute;left:50%;top:4cqi;bottom:4cqi;aspect-ratio:9/18;transform:translateX(-50%);background:#11514D;border-radius:5cqi;padding:2.4cqi 1.6cqi}
.demo .ph .scr{position:absolute;inset:3.4cqi 1.8cqi;background:#fff;border-radius:3cqi;padding:2.6cqi 2cqi;display:flex;flex-direction:column;gap:1.8cqi;overflow:hidden;font-size:2.5cqi}
.demo .toast{position:absolute;left:50%;bottom:7cqi;transform:translateX(-50%);background:#241B17;color:#fff;border-radius:3cqi;padding:1.2cqi 3cqi;font-size:2.5cqi;white-space:nowrap}
.demo .toast[data-s]{transform:translate(-50%,1.6cqi)}.demo .toast[data-s].on{transform:translate(-50%,0)}
.demo .node{position:absolute;border-radius:2.4cqi;padding:1.6cqi 2.4cqi;font-weight:600;text-align:center;background:#fff;border:1px solid #E6E0D8;box-shadow:0 4px 12px #241B170F}
.demo .node.c{background:#D67A34;color:#fff;border:0;font-size:3.4cqi}
.demo svg.ln{position:absolute;inset:0;width:100%;height:100%}
.demo svg.ln path{fill:none;stroke:#1E7A74;stroke-width:.7;stroke-dasharray:60;stroke-dashoffset:60;transition:stroke-dashoffset 1s}
.demo svg.ln path.on{stroke-dashoffset:0}
.demo .rule{padding:1.2cqi 2cqi;border-radius:1.6cqi;background:#F3EFEA;transition:background .4s,color .4s}
.demo .rule.on.hl{background:#DCEFEC;color:#11514D}
.demo .wave{display:flex;align-items:center;gap:.8cqi;height:12cqi}
.demo .wave i{flex:1;background:#1E7A74;border-radius:1cqi;animation:dmw 1.2s ease-in-out infinite}
@keyframes dmw{50%{transform:scaleY(.35)}}
.demo .srtl{display:flex;gap:2cqi;align-items:baseline;font-size:2.8cqi}.demo .srtl .t{font:500 2.4cqi/1 "JetBrains Mono",monospace;color:#D67A34;flex:none}
.demo .strike{position:relative;color:#B9AFA6}.demo .strike:after{content:"";position:absolute;left:0;right:0;top:55%;height:.5cqi;background:#E0634F;transform:scaleX(0);transform-origin:left;transition:transform .5s}
.demo .strike.on:after{transform:scaleX(1)}
.demo .strike[data-s]{opacity:1;transform:none}.demo .strike.on{color:#B9AFA6}.demo .strike:not(.on){color:inherit}
.demo .tl{position:relative;height:9cqi;border-radius:2cqi;background:#F3EFEA;overflow:hidden}
.demo .tl .seg{position:absolute;left:0;top:0;bottom:0;width:17%;background:#D67A34;border-radius:2cqi}
.demo .tl .seg[data-s]{transform:scaleX(0);transform-origin:left;opacity:1}.demo .tl .seg.on{transform:scaleX(1)}
.demo .row{display:flex;align-items:center;gap:2cqi;font-size:2.8cqi}
.demo .row .nm{width:20cqi;flex:none}.demo .row .sc{flex:1;height:2.6cqi;border-radius:1.3cqi;background:#F3EFEA;overflow:hidden}.demo .row .sc i{display:block;height:100%;width:0;background:#1E7A74;transition:width .8s}
.demo .row.on .sc i{width:var(--w)}.demo .row.low .sc i{background:#D67A34}
.demo .row .v{width:6cqi;text-align:right;font-weight:600}
.demo.cl{--u:1cqi;background:#1F1A17;color:#F0E6DA;border-color:#1F1A17;font:400 calc(var(--u)*3)/1.45 "Outfit","Kantumruy Pro",sans-serif}
.dmw.v .demo.cl{--u:1.5cqi;aspect-ratio:auto;height:100%;border:0;border-radius:0;box-shadow:none}
.dmw.v{height:100%}
.demo.cl .hd{height:calc(var(--u)*9);display:flex;align-items:center;gap:calc(var(--u)*1.6);padding:0 calc(var(--u)*4);font:600 calc(var(--u)*3.4)/1 "JetBrains Mono",monospace;border-bottom:1px solid #3A302A}
.demo.cl .hd small{font:400 calc(var(--u)*2.4)/1 "JetBrains Mono",monospace;color:#9A8E85;margin-left:auto}
.demo.cl .cb{position:absolute;left:0;right:0;top:calc(var(--u)*9);bottom:calc(var(--u)*22);padding:calc(var(--u)*3) calc(var(--u)*3.4);display:flex;flex-direction:column;justify-content:flex-end;gap:calc(var(--u)*2);overflow:hidden}
.demo.cl .cme{align-self:flex-end;max-width:92%;background:#2E2622;border-radius:calc(var(--u)*3);padding:calc(var(--u)*2) calc(var(--u)*2.6)}
.demo.cl .cai{align-self:flex-start;max-width:94%;display:flex;gap:calc(var(--u)*2);align-items:flex-start}
.demo.cl .cai b.av{flex:none;width:calc(var(--u)*5.4);height:calc(var(--u)*5.4);border-radius:50%;background:#D67A34;display:grid;place-items:center;color:#fff;font-size:calc(var(--u)*2.6)}
.demo.cl .fc{display:inline-flex;align-items:center;gap:calc(var(--u)*1.2);border:1px solid #3A302A;background:#26201C;border-radius:calc(var(--u)*1.8);padding:calc(var(--u)*.9) calc(var(--u)*1.8);font:500 calc(var(--u)*2.4)/1.3 "JetBrains Mono",monospace;margin:0 calc(var(--u)*1) calc(var(--u)*1) 0}
.demo.cl .fc em{font-style:normal;padding:0 calc(var(--u)*.8);border-radius:calc(var(--u)*.8);background:#1E7A74;color:#fff;font-size:calc(var(--u)*1.9)}
.demo.cl .fc.o em{background:#D67A34}
.dmw.v .demo.cl .hd .nm{visibility:hidden}
.demo.cl .pre{white-space:pre-wrap;word-break:break-all;font:500 calc(var(--u)*2.5)/1.5 "JetBrains Mono",monospace}
.demo.cl .ok{color:#9FE0D9}.demo.cl .m{color:#9A8E85}
.demo.cl .pg2{height:calc(var(--u)*1.6);border-radius:9px;background:#3A302A;overflow:hidden;margin-top:calc(var(--u)*1.2);width:calc(var(--u)*40);max-width:100%}.demo.cl .pg2 i{display:block;height:100%;width:0;background:#3FA39B;transition:width 2.4s linear}.demo.cl .pg2.on i{width:100%}
.demo.cl .rs{display:flex;gap:calc(var(--u)*2);align-items:center;border:1px solid #3A302A;border-radius:calc(var(--u)*2.2);padding:calc(var(--u)*1.4);background:#26201C}
.demo.cl .rs .th{width:calc(var(--u)*8);aspect-ratio:9/16;border-radius:calc(var(--u)*1.2);background:linear-gradient(160deg,#0E2A33,#1E7A74 60%,#9FE0D9);flex:none}
.demo.cl .ib{position:absolute;left:calc(var(--u)*3);right:calc(var(--u)*3);bottom:calc(var(--u)*3);min-height:calc(var(--u)*16);border:1px solid #3A302A;border-radius:calc(var(--u)*3);background:#2A231F;padding:calc(var(--u)*1.8) calc(var(--u)*9) calc(var(--u)*1.8) calc(var(--u)*2.4)}
.demo.cl .ib .hint{color:#7D7068;font-size:calc(var(--u)*2.6)}
.demo.cl .ib:after{content:"↑";position:absolute;right:calc(var(--u)*2);bottom:calc(var(--u)*2);width:calc(var(--u)*5.4);height:calc(var(--u)*5.4);border-radius:50%;background:#1E7A74;color:#fff;display:grid;place-items:center;font:600 calc(var(--u)*3)/1 "Outfit",sans-serif;transition:transform .3s,background .3s}
.demo.cl .ib.go:after{background:#D67A34;transform:scale(1.25)}
.demo.cl .lb2{position:absolute;right:calc(var(--u)*3);top:calc(var(--u)*11);z-index:2;background:#D67A34;color:#fff;border-radius:calc(var(--u)*2);padding:calc(var(--u)*1) calc(var(--u)*2.2);font-weight:600;font-size:calc(var(--u)*2.6)}
.demo .tg{display:inline-block;margin-left:2cqi;border-radius:1.4cqi;padding:.2cqi 1.6cqi;font:600 2.2cqi/1.6 "Kantumruy Pro",sans-serif;background:#FBE5D2;color:#9A5420;vertical-align:middle}
.demo .tg[data-s]{display:inline-block}
.demo .tl2{display:flex;gap:.6cqi;height:7cqi;margin-top:1cqi}
.demo .tl2 i{flex:var(--f);border-radius:1.2cqi;background:#1E7A74;transition:flex .8s,opacity .8s,background .5s;display:grid;place-items:center;color:#fff;font:500 2cqi/1 "JetBrains Mono",monospace;font-style:normal;overflow:hidden}
.demo .tl2 i.cut{background:#E0634F}
.demo .tl2 i.cut.gone{flex:.0001;opacity:0}
.demo .lbl{position:absolute;left:4cqi;bottom:3cqi;z-index:2;background:#11514D;color:#fff;border-radius:2cqi;padding:1cqi 2.4cqi;font-weight:600;font-size:2.7cqi}
.demo.cl .lb2.bt{top:auto;bottom:calc(var(--u)*2.4)}
.demo.cl .qc{border:1px solid #3A302A;background:#26201C;border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*1.8) calc(var(--u)*2.2);display:flex;flex-direction:column;gap:calc(var(--u)*1.1);width:100%}
.demo.cl .qc b.q{font:600 calc(var(--u)*2.5)/1.4 "Kantumruy Pro",sans-serif;color:#F0E6DA}
.demo.cl .qc .op{display:flex;flex-wrap:wrap;gap:calc(var(--u)*1)}
.demo.cl .qc .op span{border:1px solid #3A302A;border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.5) calc(var(--u)*1.4);font:500 calc(var(--u)*2.2)/1.45 "Kantumruy Pro","Outfit",sans-serif;color:#CFC3B8;transition:background .4s,color .4s,border-color .4s}
.demo.cl .qc .op span.pk{background:#1E7A74;border-color:#1E7A74;color:#fff}
`;
const s = (n, h, cls = "", tag = "div") => `<${tag} data-s="${n}" class="${cls}">${h}</${tag}>`;
const bar = url => `<div class="bar"><i></i><i></i><i></i><span class="url">${url}</span></div>`;
const chip = (t, o) => `<span class="chip${o?" o":""}"><em>${o?"SRT":"▶"}</em>${t}</span>`;
const ai = h => `<div class="ai"><b class="av">✱</b><div>${h}</div></div>`;
const result = name => `<div class="res"><div class="thumb"></div><div><b>${name}</b><div class="m" style="font-size:2.5cqi">MP4 · 1080×1920</div><span class="btn">Download</span></div></div>`;

const D = {
 /* claude.ai on the web: attach, prompt, code runs, video comes back */
 web: { n: 6, h: `<div class="demo">${bar("claude.ai")}<div class="body">
   ${s(1, chip("my-broll.mp4") + chip("my-broll.srt", 1), "me")}
   ${s(2, `<span class="mono" data-type="/cohub-editing-skill style Dark Split 50/50"></span>`, "me")}
   ${s(3, ai(`Reading SKILL.md <span class="dots"><span></span><span></span><span></span></span>`))}
   ${s(4, ai(`Running code · cut · captions · sound<div class="pg" data-s="4"><i></i></div>`))}
   ${s(5, ai(result("my-broll-edited.mp4")))}
  </div></div>` },
 /* phone or tablet app */
 phone: { n: 5, h: `<div class="demo" style="background:#DCEFEC"><div class="ph"><div class="scr">
   ${s(1, `<div class="chip" style="font-size:2.2cqi"><em>▶</em>video.mp4</div>`, "me", "div")}
   ${s(2, `<span style="font-size:2.2cqi">Make a 10-second sample in style Dark Split 50/50</span>`, "me")}
   ${s(3, `<span class="dots"><span></span><span></span><span></span></span>`, "")}
   ${s(4, `<div class="thumb" style="width:16cqi"></div>`, "")}
  </div></div>${s(5, "Saved to Photos", "toast")}</div>` },
 /* desktop app working in a folder */
 desktop: { n: 5, h: `<div class="demo">${bar("Claude · Desktop")}
   <div class="side"><b style="font-family:Outfit">my-videos</b><div class="f" data-f="1">▶ broll.mp4</div><div class="f" data-f="1">≡ broll.srt</div>${s(4, "▶ broll-edited.mp4", "f new")}</div>
   <div class="body">
   ${s(1, "Edit the video in this folder with my coHub skill", "me")}
   ${s(2, ai(`Reading 2 files in my-videos <span class="dots"><span></span><span></span><span></span></span>`))}
   ${s(3, ai(`Editing on this computer<div class="pg" data-s="3"><i></i></div>`))}
   ${s(4, ai(`Saved <b>broll-edited.mp4</b> in the folder`))}
  </div></div>`, on: (el, k) => el.querySelectorAll("[data-f]").forEach(f => f.classList.toggle("hl", k >= 2 && k < 4)) },
 /* Claude Code in a terminal */
 terminal: { n: 6, h: `<div class="demo dark">${bar("Terminal")}<div class="body">
   ${s(1, `<span class="g">~/videos $</span> <span data-type="claude"></span>`)}
   ${s(2, `<span class="o">&gt;</span> <span data-type="/cohub-editing-skill style Dark Split 50/50 *.mp4"></span>`)}
   ${s(3, `<span class="m">● Read SKILL.md · styles/dark-split.json</span>`)}
   ${s(4, `<span class="m">● 3 videos · cut silence · captions · sound</span>`)}
   ${s(5, `<span class="g">✓ out/broll-1.mp4</span><br><span class="g">✓ out/broll-2.mp4</span><br><span class="g">✓ out/broll-3.mp4</span>`)}
   ${s(6, `<span class="g">~/videos $</span> <span class="cur"></span>`)}
  </div></div>` },
 /* what a skill is: a folder of rules the AI reads every time */
 skill: { n: 5, h: `<div class="demo"><div class="body" style="inset:0;padding:4cqi 5cqi">
   ${s(1, `<div class="res" style="background:#11514D;color:#fff;border:0"><span style="font-size:6cqi">▤</span><div><b>cohub-editing-skill</b><div class="mono" style="font-size:2.3cqi;color:#9FE0D9">SKILL.md · styles/ · fonts/</div></div></div>`)}
   ${s(2, `<b>Claude reads the rules every time</b>`)}
   ${s(2, "Cut silence longer than 0.4 s", "rule")}
   ${s(3, "Captions sit under the chin, never on the face", "rule")}
   ${s(3, "One effect per line, not more", "rule")}
   ${s(4, `<div style="display:flex;gap:3cqi;align-items:center">${'<div class="thumb"></div>'.repeat(3)}<b style="color:#1E7A74">same style, every video</b></div>`)}
  </div></div>`, on: (el, k) => el.querySelectorAll(".rule").forEach(r => r.classList.toggle("hl", k >= 3)) },
 /* without a skill: explain again and again */
 noskill: { n: 6, h: `<div class="demo">${bar("chat")}<div class="body">
   ${s(1, "Edit my video, make it nice", "me")}
   ${s(2, ai("Done. I trimmed the start."))}
   ${s(3, "No, add captions and effects like my page", "me")}
   ${s(4, ai("Here it is, with 24 effects."))}
   ${s(5, "Too many! Fewer effects, bigger captions…", "me")}
  </div>${s(6, "Still explaining · day 1, day 2…", "lbl")}</div>` },
 /* MCP connects Claude to other apps; a plugin bundles them */
 mcp: { n: 5, h: `<div class="demo" style="background:#FBFAF7"><svg class="ln" viewBox="0 0 100 75" preserveAspectRatio="none">
   <path data-s="1" d="M50 30 L17 12"/><path data-s="2" d="M50 30 L83 12"/><path data-s="3" d="M50 30 L50 52"/></svg>
   <div class="node c" style="left:36%;width:28%;top:32%">Claude</div>
   <div data-s="1" class="node" style="left:5%;width:24%;top:9%">Files</div>
   <div data-s="2" class="node" style="right:5%;width:24%;top:9%">Design</div>
   <div data-s="3" class="node" style="left:38%;width:24%;top:64%">Notes</div>
   ${s(4, "MCP = a cable to another app", "lbl")}
   ${s(5, `Plugin = Skill + MCP in one`, "lbl")}
  </div>`, on: (el, k) => { const l = el.querySelectorAll(".lbl"); l[0].style.display = k >= 5 ? "none" : ""; } },
 /* no Gemini key: own .SRT (or Claude cuts by itself) + Skill */
 nokey: { n: 5, h: `<div class="demo" style="background:#FBFAF7">
   <div data-s="3" style="position:absolute;left:26.5%;top:28%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74">→</div><div data-s="4" style="position:absolute;left:66.5%;top:28%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74">→</div>
   <div data-s="1" class="node" style="left:4%;width:22%;top:14%">Video<br><small style="font-weight:400">your voice</small></div>
   <div data-s="2" class="node" style="left:4%;width:22%;top:42%">.SRT<br><small style="font-weight:400">your own · CapCut</small></div>
   <div data-s="3" class="node c" style="left:35%;width:30%;top:26%">Claude<br><small style="font-weight:400">Code or Cowork + Skill</small></div>
   <div data-s="4" class="node" style="left:75%;width:21%;top:27%;background:#11514D;color:#fff;border:0">MP4<br><small style="font-weight:400">edited</small></div>
   ${s(3, "No key needed", "lbl")}
   ${s(5, "No .SRT? Claude cuts by itself (not 100%)", "lbl")}
  </div>`, on: (el, k) => { const l = el.querySelectorAll(".lbl"); l[0].style.display = k >= 5 ? "none" : ""; } },
 /* Gemini listens (voice -> .SRT with the student's key), Claude Code + Skill cuts */
 gemini: { n: 6, h: `<div class="demo" style="background:#FBFAF7">
   <div data-s="2" style="position:absolute;left:29.5%;top:16%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74;transform:rotate(0deg)">→</div><div data-s="3" style="position:absolute;left:65%;top:16%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74;transform:rotate(0deg)">→</div><div data-s="4" style="position:absolute;left:20%;top:37%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74;transform:rotate(0deg)">↘</div><div data-s="4" style="position:absolute;left:70%;top:37%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74;transform:rotate(0deg)">↙</div><div data-s="5" style="position:absolute;left:67.5%;top:56%;font:700 8cqi/1 Outfit,sans-serif;color:#1E7A74;transform:rotate(0deg)">→</div>
   <div data-s="1" class="node" style="left:4%;width:21%;top:11%">Video<br><small style="font-weight:400">your voice</small></div>
   <div data-s="2" class="node c" style="left:39%;width:22%;top:9%;background:#1E7A74">Gemini<br><small style="font-weight:400">listens</small></div>
   <div data-s="2" class="node" style="left:36%;width:28%;top:29%;font-size:2.4cqi;background:#FDF1E7;border-color:#F0C9A6">KEY · saved on your PC</div>
   <div data-s="3" class="node" style="left:75%;width:21%;top:11%">.SRT<br><small style="font-weight:400">words + times</small></div>
   <div data-s="4" class="node c" style="left:33%;width:34%;top:50%">Claude Code<br><small style="font-weight:400">+ coHub Skill · cuts</small></div>
   <div data-s="5" class="node" style="left:75%;width:21%;top:52%;background:#11514D;color:#fff;border:0">MP4<br><small style="font-weight:400">edited</small></div>
   ${s(2, "Gemini listens: voice → .SRT", "lbl")}
   ${s(4, "Claude cuts: video + .SRT + Skill", "lbl")}
   ${s(6, "Key = free pass · on your PC, never in chat", "lbl")}
  </div>`, on: (el, k) => { const l = el.querySelectorAll(".lbl"); l[0].style.display = k >= 4 ? "none" : ""; l[1].style.display = k >= 6 ? "none" : ""; } },
 /* voice to .SRT, then clean it */
 srt: { n: 5, h: `<div class="demo"><div class="body" style="inset:0;padding:4cqi 5cqi">
   <div class="wave">${Array.from({length:22},(_,k)=>`<i style="height:${30+((k*37)%60)}%;animation-delay:${(k%5)*.12}s"></i>`).join("")}</div>
   ${s(1, `<span class="t">00:00:01</span><span>សួស្តី ថ្ងៃនេះយើងរៀន AI</span>`, "srtl")}
   ${s(2, `<span class="t">00:00:03</span><span class="strike" data-s="4">អឺ... អា...</span>`, "srtl")}
   ${s(3, `<span class="t">00:00:04</span><span>កាត់តវីដេអូជាមួយ Claude</span>`, "srtl")}
   ${s(5, "clean .srt ✓", "lbl")}
  </div></div>` },
 /* a 10-second sample from a longer video */
 sample10: { n: 4, h: `<div class="demo"><div class="body" style="inset:0;padding:5cqi">
   <b>my-broll.mp4 · 60 s</b>
   <div class="tl"><div class="seg" data-s="1"></div></div>
   <div class="mono m" style="display:flex;justify-content:space-between;font-size:2.3cqi"><span>0:00</span><span>0:10</span><span>0:30</span><span>1:00</span></div>
   ${s(2, ai(`Editing 0:00–0:10 only<div class="pg" data-s="2"><i></i></div>`))}
   ${s(3, ai(result("sample-10s.mp4")))}
  </div>${s(4, "Fast: try 2–3 styles", "lbl")}</div>` },
 /* AI scores its own edit on 5 points */
 review: { n: 6, h: `<div class="demo"><div class="body" style="inset:0;padding:5cqi;gap:2.6cqi">
   <b>Score 1–5</b>
   ${[["Trim",100],["Effect",80],["SFX",100],["BGM",60],["Caption",100]].map(([t,w],k)=>`<div class="row${w<80?" low":""}" data-s="${k+1}"><span class="nm">${t}</span><span class="sc"><i style="--w:${w}%"></i></span><span class="v">${w/20}</span></div>`).join("")}
  </div>${s(6, "BGM 3/5 → fix at 0:12, then ask me", "lbl")}</div>` },
 /* 2D animation: script → character → voice → scene */
 anim: { n: 5, h: `<div class="demo" style="background:#FBFAF7"><div class="body" style="inset:0;padding:4cqi 5cqi">
   ${s(1, `<div class="res"><b class="mono" style="color:#D67A34">01</b><span>Hook · 0–3 s · "តើ AI ធ្វើវីដេអូបានទេ?"</span></div>`)}
   ${s(2, `<div style="display:flex;gap:2cqi">${[0,1,2].map(()=>`<div style="width:12cqi;height:15cqi;border-radius:2cqi;background:#DCEFEC;display:grid;place-items:center;font-size:7cqi">☺</div>`).join("")}<b style="align-self:center">same character</b></div>`)}
   ${s(3, `<div class="wave" style="height:8cqi">${Array.from({length:18},(_,k)=>`<i style="height:${30+((k*41)%60)}%;background:#D67A34;animation-delay:${(k%4)*.15}s"></i>`).join("")}</div>`)}
   ${s(4, `<div style="display:flex;gap:2cqi">${[0,1,2,3].map(k=>`<div class="thumb" style="width:9cqi;aspect-ratio:16/9;${k?"":""}"></div>`).join("")}</div>`)}
  </div>${s(5, "Script → character → voice → scenes", "lbl")}</div>` },

 /* new student flow: send the video, the Skill asks ONE question card (SRT source, style, brand kit), then works */
 ask: { n: 6, h: `<div class="demo cl"><div class="hd"><span class="nm">✱ Claude</span><small>cohub-editing-skill</small></div>
   <div class="cb" style="bottom:calc(var(--u)*10);gap:calc(var(--u)*1.4)">
    ${s(1, `<span class="fc"><em>MP4</em>my-video.mp4</span> /cohub-editing-skill`, "cme")}
    ${s(2, `<b class="av">✱</b><div class="qc">
      <b class="q">១. .SRT</b><div class="op"><span class="o1">① Gemini Key</span><span>② .SRT របស់ខ្ញុំ</span><span>③ Claude កាត់ខ្លួនឯង</span></div>
      <b class="q">២. ស្ទីល</b><div class="op"><span>ជ្រើសខ្លួនឯង</span><span class="o2">Claude ណែនាំ</span></div>
      <b class="q">៣. Brand Kit</b><div class="op"><span class="o3">ប្រើ</span><span>មិនប្រើ</span></div></div>`, "cai")}
    ${s(4, `① Gemini · Claude ណែនាំ · ប្រើ Brand Kit`, "cme")}
    ${s(5, `<b class="av">✱</b><div>.SRT ✓ · ស្ទីល <b>Dark Glass HUD</b> · Brand Kit <span class="ok">✓</span></div>`, "cai")}
   </div>
   ${s(6, "សួរតែម្តង", "lb2 bt")}
  </div>`, on: (el, k) => { el.querySelectorAll(".qc .o1,.qc .o2,.qc .o3").forEach(x => x.classList.toggle("pk", k >= 3)); } },
 /* the real "send to Claude" step: attach the video and .SRT, type the Skill prompt, send, Claude works */
 send: { n: 8, h: `<div class="demo cl"><div class="hd"><span class="nm">✱ Claude</span><small>cohub-editing-skill</small></div>
   <div class="cb">
    ${s(3, `<div>${'<span class="fc"><em>MP4</em>broll-video.mp4</span><span class="fc o"><em>SRT</em>broll.srt</span>'}</div><div class="pre">/cohub-editing-skill style Dark Glass HUD

Video: [D:\\videos\\broll-video.mp4]
SRT: [D:\\videos\\broll.srt]</div>`, "cme")}
    ${s(4, `<b class="av">✱</b><div>Skill <b>cohub-editing-skill</b> · style <b>Dark Glass HUD</b> <span class="ok">✓</span></div>`, "cai")}
    ${s(5, `<b class="av">✱</b><div>Reading <b>broll.srt</b> → cut list: silence, «អឺ...», repeats</div>`, "cai")}
    ${s(6, `<b class="av">✱</b><div>Trim · Khmer captions · HUD motion · SFX · BGM<div class="pg2" data-s="6"><i></i></div></div>`, "cai")}
    ${s(7, `<b class="av">✱</b><div class="rs"><div class="th"></div><div><b>broll-dark-glass-hud.mp4</b><div class="m">MP4 · 1080×1920 · 9:16</div></div></div>`, "cai")}
   </div>
   <div class="ib"><div class="ic">${s(1, '<span class="fc"><em>MP4</em>broll-video.mp4</span><span class="fc o"><em>SRT</em>broll.srt</span>')}<div class="pre" data-s="2"><span data-type="/cohub-editing-skill style Dark Glass HUD

Video: [D:\\videos\\broll-video.mp4]
SRT: [D:\\videos\\broll.srt]"></span></div></div><span class="hint">Reply to Claude...</span></div>
   ${s(8, "≈ ៤–៥ នាទី", "lb2")}
  </div>`, on: (el, k) => { const ic = el.querySelector(".ic"), hint = el.querySelector(".hint"), ib = el.querySelector(".ib");
    ic.style.display = k >= 3 ? "none" : ""; hint.style.display = (k >= 1 && k < 3) ? "none" : ""; ib.classList.toggle("go", k === 2); } },
 /* why .SRT first: captions with times let AI find mistakes, repeats and pauses, then cut them */
 srtcut: { n: 5, h: `<div class="demo"><div class="body" style="inset:0;padding:4cqi 5cqi;gap:1.8cqi">
   <b class="mono" style="font-size:2.6cqi;color:#6B5F57">broll.srt · 12 s</b>
   ${s(1, `<span class="t">00:00:01</span><span>សួស្តី ថ្ងៃនេះយើងរៀន AI</span>`, "srtl")}
   ${s(1, `<span class="t">00:00:03</span><span class="strike" data-s="3">អឺ... អា...</span>${s(2, "ស្ងាត់", "tg", "span")}`, "srtl")}
   ${s(1, `<span class="t">00:00:05</span><span class="strike" data-s="3">AI ប្រើបានតែ...</span>${s(2, "និយាយខុស", "tg", "span")}`, "srtl")}
   ${s(1, `<span class="t">00:00:07</span><span>AI ប្រើបានលើទូរស័ព្ទដៃ</span>`, "srtl")}
   ${s(1, `<span class="t">00:00:09</span><span class="strike" data-s="3">AI ប្រើបានលើទូរស័ព្ទដៃ</span>${s(2, "ដដែល", "tg", "span")}`, "srtl")}
   ${s(4, `<div class="tl2"><i style="--f:2">1</i><i class="cut" style="--f:2"></i><i class="cut" style="--f:2"></i><i style="--f:2">4</i><i class="cut" style="--f:2"></i></div>`)}
  </div>${s(5, "AI កាត់តាមម៉ោង · 12 s → 5 s", "lbl")}</div>`, on: (el, k) => { el.querySelectorAll(".tl2 .cut").forEach(x => x.classList.toggle("gone", k >= 5)); } }
};

/* engine */
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
window.DEMO_SHOW = (el, k) => show(el, k);
window.DEMO = (name, v) => D[name] ? `<div class="dmw${v ? " v" : ""}" data-demo="${name}">${D[name].h}</div>` : "";
function show(el, k){
  el.querySelectorAll("[data-s]").forEach(x => x.classList.toggle("on", +x.dataset.s <= k));
  el.querySelectorAll("[data-type]").forEach(x => {
    const vis = x.closest("[data-s]"), full = x.dataset.type;
    if (!vis || !vis.classList.contains("on")) { x.textContent = ""; return; }
    if (x.textContent === full || x._t) return;
    let i = 0; x._t = setInterval(() => { x.textContent = full.slice(0, ++i); if (i >= full.length) { clearInterval(x._t); x._t = 0; } }, 38);
  });
  const d = D[el.dataset.demo]; if (d && d.on) d.on(el, k);
}
let tick = 0;
setInterval(() => {
  /* a video with sound that is no longer on screen (slide changed, page changed) goes quiet */
  document.querySelectorAll("[data-snd][aria-pressed=true]").forEach(b => { const v = b.parentNode.querySelector("video"); if (v && v.offsetParent === null) { v.muted = true; b.setAttribute("aria-pressed","false"); b.textContent = "បើកសំឡេង"; } });
  if (window.DEMO_PAUSE) return;
  tick++;
  document.querySelectorAll(".dmw").forEach(el => {
    const vis = el.offsetParent !== null && (!el.closest(".sl") || el.closest(".sl").classList.contains("on"));
    if (!vis) { el._k = 0; return; }
    const d = D[el.dataset.demo]; el._k = (el._k || 0) + 1;
    if (el._k > d.n + 2) el._k = 0;   /* hold the last step a moment, then loop */
    show(el, Math.min(el._k, d.n));
  });
}, 1300);
})();
