/* coHub Learn · ខ្មែរ / English switch.
   The pages are written in Khmer. In English mode every piece of text on the page is looked up in lang-en.js
   and replaced; switching back restores the original Khmer. Nothing is re-rendered, so an open slide or video stays open.
   Never touched: <pre> (Prompts), data-copy (what the copy button copies), .srtani (sample Khmer captions), [data-nolang].
   The choice is shared with setup/ (same localStorage key). ?lang=en or ?lang=km in the link also works.
   Load order: lang.js, lang-en.js, then the page's own scripts. */
window.LANG = (function(){
const KEY = "cohub-setup-lang", KH = /[\u1780-\u17FF]/, SKIP = "script,style,pre,textarea,.srtani,[data-nolang]", ATTR = ["alt","aria-label","placeholder","title"];
const D = Object.create(null);
/* Text with a number or a name inside */
const RULES = [
 [/^(\d+) មេរៀន$/, m => m[1] + (m[1] === "1" ? " lesson" : " lessons")],
 [/^(\d+) អត្ថបទ$/, m => m[1] + " articles"],
 [/^(\d+) លទ្ធផល$/, m => m[1] + (m[1] === "1" ? " result" : " results")],
 [/^(\d+) ជំហាន$/, m => m[1] + " steps"],
 [/^មេរៀនទី ([\d០-៩]+)$/, m => "Lesson " + num(m[1])],
 [/^ស្ទីលផ្សេងទៀតទាំង (\d+)$/, m => "The other " + m[1] + " styles"],
 [/^ចាប់ផ្តើម (.+) →$/, m => "Start " + en(m[1]) + " →"],
 [/^ផ្លូវរៀន (.+)៖ ចុចដើម្បីប្តូរ$/, m => "Learning path " + en(m[1]) + ": click to change"],
 [/^លទ្ធផល «([^]*)»$/, m => "Results for \"" + m[1] + "\""],
 [/^លទ្ធផល៖ ([^]+)$/, m => "Result: " + en(m[1])],
 [/^រកមិនឃើញក្នុងផ្លូវ (.+)។ សាកពាក្យផ្សេង។$/, m => "Nothing found in " + en(m[1]) + ". Try another word."],
 [/^ឧទាហរណ៍ មុន និងក្រោយប្រើពាក្យ (.+)$/, m => "Example before and after using " + m[1]],
 [/^ឧទាហរណ៍ មុន និងក្រោយដឹងរឿងនេះ$/, () => "Example before and after knowing this"],
 [/^មិនប្រើ និងប្រើគន្លឹះ៖ ([^]+)$/, m => "Without and with the tip: " + en(m[1])],
 [/^បើកគំរូពិត ([^]+)$/, m => "Open the live sample: " + en(m[1])],
 [/^Skill និង Plugin ទាំងនេះ មិនមែនជារបស់ coHub ទេ។ ចំនួនផ្កាយ \(★\) គិតត្រឹមថ្ងៃ (.+?)។ មុនដំឡើង/, m => "These Skills and Plugins are not made by coHub. Star counts (★) are from " + date(m[1]) + ". Before you install one, read its README and SKILL.md, because it may run code on your computer."],
 /* a description followed by a fixed sentence */
 [/^([^]+[។?]) (វីដេអូចលនាធ្វើថ្មីដោយ coHub មានសំឡេង AI និង SFX។|វីដេអូនេះបង្រួមទំហំ សម្រាប់មើលលើគេហទំព័រ។)$/, m => en(m[1]) + " " + en(m[2])]
];
const MON = {"មករា":"January","កុម្ភៈ":"February","មីនា":"March","មេសា":"April","ឧសភា":"May","មិថុនា":"June","កក្កដា":"July","សីហា":"August","កញ្ញា":"September","តុលា":"October","វិច្ឆិកា":"November","ធ្នូ":"December"};
const num = s => s.replace(/[០-៩]/g, c => c.charCodeAt(0) - 0x17E0);
const date = s => num(s).replace(/[\u1780-\u17FF]+/g, w => MON[w] || w);
/* one string → English (unchanged when there is no translation yet) */
function en(s){
  if (!KH.test(s)) return s;
  const a = s.match(/^\s*/)[0], z = s.slice(a.length).match(/\s*$/)[0], t = s.trim().replace(/\s+/g, " ");
  if (t in D) return a + D[t] + z;
  for (const [r, f] of RULES) { const m = t.match(r); if (m) return a + f(m) + z; }
  if (t.includes("·")) return a + t.split(/(\s*·\s*)/).map(x => KH.test(x) ? en(x) : x).join("") + z;
  return s;
}
let cur = "km"; const TX = new WeakMap(), AT = new WeakMap(), touched = new Set();
/* keep the original Khmer beside each node: {km, en} */
function text(n){
  if (cur !== "en" || !KH.test(n.data)) return; const p = n.parentElement; if (!p || p.closest(SKIP)) return;
  const e = en(n.data); if (e === n.data) return; TX.set(n, {km: n.data, en: e}); touched.add(new WeakRef(n)); n.data = e;
}
function attrs(el){
  if (cur !== "en" || el.closest(SKIP)) return;
  for (const k of ATTR) { const v = el.getAttribute(k); if (!v || !KH.test(v)) continue; const e = en(v); if (e === v) continue;
    const o = AT.get(el) || {}; o[k] = {km: v, en: e}; AT.set(el, o); touched.add(new WeakRef(el)); el.setAttribute(k, e); }
}
function walk(root){
  if (root.nodeType === 3) return text(root);
  if (root.nodeType !== 1 && root.nodeType !== 9) return;
  const w = document.createTreeWalker(root, 5); let n = root.nodeType === 1 ? root : w.nextNode();
  while (n) { n.nodeType === 3 ? text(n) : attrs(n); n = w.nextNode(); }
}
function restore(){
  touched.forEach(r => { const n = r.deref(); if (!n) return;
    if (n.nodeType === 3) { const o = TX.get(n); if (o && n.data === o.en) n.data = o.km; }
    else { const o = AT.get(n) || {}; for (const k in o) if (n.getAttribute(k) === o[k].en) n.setAttribute(k, o[k].km); } });
  touched.clear();
}
new MutationObserver(L => { if (cur !== "en") return;
  L.forEach(m => m.type === "childList" ? m.addedNodes.forEach(walk) : m.type === "attributes" ? attrs(m.target) : text(m.target)); 
  if (touched.size > 6000) touched.forEach(r => { const n = r.deref(); if (!n || !n.isConnected) touched.delete(r); });
}).observe(document.documentElement, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR});
function paint(){ document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === cur)); }
function set(l, save){
  l = l === "en" ? "en" : "km"; if (save) try { localStorage.setItem(KEY, l); } catch {}
  if (l !== cur) { cur = l; document.documentElement.lang = l; l === "en" ? walk(document.documentElement) : restore(); }
  paint();
}
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-lang]"); if (b) set(b.dataset.lang, true); });
/* first language: the link, then the saved choice, then Khmer */
let first = null; const q = new URLSearchParams(location.search).get("lang");
if (q === "en" || q === "km") { first = q; try { localStorage.setItem(KEY, q); } catch {} } else try { first = localStorage.getItem(KEY); } catch {}
return { add(o){ for (const k in o) D[k.trim().replace(/\s+/g, " ")] = o[k]; }, start(){ set(first); }, set, en, t: s => cur === "en" ? en(s) : s, get cur(){ return cur; },
  /* for search: Khmer + English of the same text */
  both: (...a) => a.flat().filter(Boolean).map(s => s + " " + en(String(s))).join(" ") };
})();
