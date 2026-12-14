/* coHub Learn: vector illustrations for lesson slides (brand colours, no text).
   In content.js give a slide "ic": "<name>". Slides with a list or text get a side picture;
   slides with cards, steps, compare or code get a small one beside the heading. */
(function(){
const T="#1E7A74",TD="#11514D",TS="#DCEFEC",O="#D67A34",OS="#FBE5D2",B="#5A3E2E",W="#FFFFFF",I="#241B17",G="#E6E0D8",S="#9FD3CC";
const bg = `<circle cx="160" cy="124" r="104" fill="${TS}"/><circle cx="262" cy="42" r="14" fill="${OS}"/><circle cx="48" cy="200" r="9" fill="${OS}"/>`;
const svg = b => `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${bg}${b}</svg>`;
const lines = (x,y,w,n,gap,c) => Array.from({length:n},(_,k)=>`<rect x="${x}" y="${y+k*gap}" width="${k%2?w*.7:w}" height="7" rx="3.5" fill="${c||G}"/>`).join("");
const play = (cx,cy,r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${O}"/><path d="M${cx-r*.3} ${cy-r*.42}L${cx+r*.5} ${cy}L${cx-r*.3} ${cy+r*.42}Z" fill="${W}"/>`;
const check = (cx,cy,r,c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c||T}"/><path d="M${cx-r*.45} ${cy}l${r*.32} ${r*.34}l${r*.6} -${r*.66}" fill="none" stroke="${W}" stroke-width="${r*.28}" stroke-linecap="round" stroke-linejoin="round"/>`;
const phone = (x,y,w,h,inner) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.16}" fill="${TD}"/><rect x="${x+6}" y="${y+12}" width="${w-12}" height="${h-24}" rx="${w*.08}" fill="${W}"/>${inner||""}`;
const win = (x,y,w,h,dark) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${dark?I:W}" stroke="${dark?I:G}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${dark?"#3A302A":"#F3EFEA"}"/><rect x="${x}" y="${y+12}" width="${w}" height="12" fill="${dark?"#3A302A":"#F3EFEA"}"/><circle cx="${x+16}" cy="${y+12}" r="4" fill="#E0634F"/><circle cx="${x+29}" cy="${y+12}" r="4" fill="${O}"/><circle cx="${x+42}" cy="${y+12}" r="4" fill="#3FA39B"/>`;
const doc = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${W}" stroke="${G}" stroke-width="2"/>`;
const spark = (x,y,s,c) => `<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${c||O}"/>`;

window.ILL = {
 /* AI chat: three assistants answer */
 ai: svg(`${win(58,48,204,150)}<rect x="74" y="86" width="112" height="26" rx="13" fill="${TS}"/><rect x="134" y="122" width="112" height="26" rx="13" fill="${OS}"/><rect x="74" y="158" width="92" height="26" rx="13" fill="${TS}"/>${spark(250,72,14)}${spark(76,210,9,T)}`),
 /* subtitle file with time codes */
 srt: svg(`${doc(92,40,136,170)}<rect x="92" y="40" width="136" height="34" rx="10" fill="${T}"/><text x="0" y="0"></text><rect x="108" y="52" width="46" height="10" rx="5" fill="${W}"/>${[0,1,2].map(k=>`<rect x="108" y="${88+k*38}" width="36" height="8" rx="4" fill="${O}"/><rect x="108" y="${100+k*38}" width="${k%2?70:100}" height="8" rx="4" fill="${G}"/>`).join("")}<rect x="196" y="150" width="58" height="58" rx="14" fill="${OS}"/><path d="M212 172h26M212 186h18" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`),
 /* cleaning text: lines and a sparkle wand */
 clean: svg(`${doc(70,52,150,140)}${lines(88,74,110,5,22)}<path d="M116 118h70" stroke="#E0634F" stroke-width="5" stroke-linecap="round"/><path d="M232 70L176 168" stroke="${B}" stroke-width="10" stroke-linecap="round"/><path d="M168 160l20 12l-12 22l-24 -8z" fill="${O}"/>${spark(244,152,14,T)}${spark(266,112,9)}`),
 /* many styles: three phones */
 styles: svg(`${phone(62,64,62,124,`<rect x="68" y="76" width="50" height="62" rx="5" fill="${S}"/>`)}${phone(129,40,62,150,`<rect x="135" y="52" width="50" height="70" rx="5" fill="${O}"/><rect x="141" y="132" width="38" height="7" rx="3.5" fill="${G}"/>`)}${phone(196,64,62,124,`<rect x="202" y="76" width="50" height="62" rx="5" fill="${TD}"/>`)}${play(160,87,13)}`),
 /* pick the right one: target */
 target: svg(`<circle cx="150" cy="128" r="74" fill="${W}"/><circle cx="150" cy="128" r="54" fill="${OS}"/><circle cx="150" cy="128" r="34" fill="${W}"/><circle cx="150" cy="128" r="15" fill="${O}"/><path d="M150 128L246 52" stroke="${TD}" stroke-width="7" stroke-linecap="round"/><path d="M236 46l22 -6l-6 22z" fill="${TD}"/>`),
 /* website: browser with chat */
 web: svg(`${win(44,44,232,160)}<rect x="60" y="78" width="200" height="12" rx="6" fill="${TS}"/><rect x="60" y="102" width="120" height="24" rx="12" fill="${TS}"/><rect x="140" y="134" width="120" height="24" rx="12" fill="${OS}"/><rect x="60" y="170" width="200" height="22" rx="11" fill="#F3EFEA"/>${check(246,181,8,O)}`),
 /* phone and tablet */
 phone: svg(`<rect x="60" y="56" width="150" height="130" rx="16" fill="${TD}"/><rect x="70" y="66" width="130" height="110" rx="8" fill="${W}"/><rect x="82" y="80" width="80" height="18" rx="9" fill="${TS}"/><rect x="108" y="108" width="80" height="18" rx="9" fill="${OS}"/>${phone(196,82,64,124,`<rect x="206" y="104" width="44" height="14" rx="7" fill="${TS}"/><rect x="210" y="126" width="40" height="14" rx="7" fill="${OS}"/>`)}${play(118,152,12)}`),
 /* desktop app with folder */
 desktop: svg(`<rect x="48" y="48" width="224" height="140" rx="12" fill="${TD}"/><rect x="58" y="58" width="204" height="120" rx="6" fill="${W}"/><rect x="58" y="58" width="56" height="120" fill="#F3EFEA"/>${lines(66,72,40,4,18,G)}<path d="M132 92h34l8 9h50v52h-92z" fill="${O}"/><rect x="132" y="104" width="92" height="49" rx="4" fill="#E89A5C"/><path d="M118 200h84l10 14h-104z" fill="${B}"/>`),
 /* terminal */
 terminal: svg(`${win(44,48,232,150,true)}<path d="M66 96l16 12l-16 12" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="92" y="104" width="110" height="9" rx="4.5" fill="${S}"/><rect x="66" y="134" width="150" height="8" rx="4" fill="#6B5F57"/><rect x="66" y="152" width="96" height="8" rx="4" fill="#6B5F57"/><rect x="66" y="172" width="14" height="10" fill="${O}"/>`),
 /* skill: rule book with badge */
 skill: svg(`<path d="M82 52h126a12 12 0 0 1 12 12v124a12 12 0 0 1-12 12H82z" fill="${T}"/><rect x="82" y="52" width="16" height="148" fill="${TD}"/><rect x="112" y="76" width="86" height="34" rx="8" fill="${W}"/>${lines(120,86,60,2,12,TS)}${lines(112,128,90,3,16,S)}${check(222,180,24,O)}`),
 /* repeating the same explanation: loop */
 loop: svg(`<path d="M106 94a60 60 0 1 1 -8 62" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M84 150l14 22l18 -18z" fill="${O}"/><rect x="118" y="96" width="84" height="26" rx="13" fill="${W}"/><rect x="118" y="132" width="64" height="26" rx="13" fill="${W}"/>${lines(130,105,56,1,0,G)}${lines(130,141,38,1,0,G)}`),
 /* too many effects: tangled */
 messy: svg(`${phone(122,44,76,152)}${spark(160,96,22)}${spark(138,138,12,T)}${spark(184,150,15,"#E0634F")}${spark(106,72,12)}${spark(224,92,14,T)}${spark(226,172,10)}${spark(92,170,12,"#E0634F")}<path d="M134 176q14 -14 28 0t28 0" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round"/>`),
 /* plugin / connector */
 plug: svg(`<rect x="70" y="96" width="70" height="52" rx="14" fill="${T}"/><path d="M140 110h22M140 134h22" stroke="${TD}" stroke-width="9" stroke-linecap="round"/><rect x="180" y="96" width="70" height="52" rx="14" fill="${O}"/><path d="M180 110h-8M180 134h-8" stroke="${B}" stroke-width="9" stroke-linecap="round"/><path d="M70 122H40M250 122h30" stroke="${B}" stroke-width="7" stroke-linecap="round"/>${spark(166,78,12)}`),
 /* safety: shield with lock */
 shield: svg(`<path d="M160 40l72 26v52c0 44-32 74-72 88c-40-14-72-44-72-88V66z" fill="${T}"/><path d="M160 58l54 20v40c0 34-24 57-54 69z" fill="${TD}"/><rect x="134" y="112" width="52" height="42" rx="8" fill="${W}"/><path d="M144 112v-12a16 16 0 0 1 32 0v12" fill="none" stroke="${W}" stroke-width="8"/><circle cx="160" cy="130" r="6" fill="${O}"/>`),
 /* timer: quick */
 timer: svg(`<circle cx="160" cy="134" r="72" fill="${W}" stroke="${TD}" stroke-width="10"/><rect x="148" y="42" width="24" height="18" rx="5" fill="${TD}"/><path d="M160 134V90" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M160 134l30 18" stroke="${TD}" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="134" r="8" fill="${TD}"/><path d="M160 76a58 58 0 0 1 50 30" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round" opacity=".35"/>`),
 /* practice pack: zip with video and srt */
 folder: svg(`<path d="M58 74h70l14 16h120v104H58z" fill="${O}"/><rect x="88" y="62" width="70" height="92" rx="8" fill="${W}" transform="rotate(-8 123 108)"/>${play(122,104,14)}<rect x="164" y="60" width="70" height="92" rx="8" fill="${W}" transform="rotate(7 199 106)"/>${lines(178,80,40,3,14,S)}<rect x="58" y="112" width="204" height="82" rx="6" fill="#E89A5C"/><rect x="146" y="112" width="28" height="40" fill="${B}" opacity=".4"/>`),
 /* send: paper plane */
 send: svg(`<path d="M58 122L262 48L214 196L160 150z" fill="${W}" stroke="${TD}" stroke-width="6" stroke-linejoin="round"/><path d="M160 150L262 48L136 138z" fill="${S}"/><path d="M160 150l-8 46l30 -28" fill="${T}"/><path d="M44 182q30 -6 52 -30" fill="none" stroke="${O}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>`),
 /* review: clipboard with checks */
 checklist: svg(`<rect x="94" y="46" width="132" height="166" rx="14" fill="${W}" stroke="${G}" stroke-width="2"/><rect x="130" y="36" width="60" height="22" rx="8" fill="${TD}"/>${[0,1,2,3].map(k=>`${check(120,84+k*34,10,k===3?O:T)}<rect x="140" y="${80+k*34}" width="${k%2?54:68}" height="8" rx="4" fill="${G}"/>`).join("")}`),
 /* finish and post */
 upload: svg(`${phone(116,40,88,164,`<rect x="128" y="58" width="64" height="88" rx="6" fill="${S}"/>`)}<circle cx="232" cy="88" r="30" fill="${O}"/><path d="M232 102V74M220 86l12 -12l12 12" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="128" y="156" width="64" height="9" rx="4.5" fill="${G}"/><rect x="128" y="172" width="44" height="9" rx="4.5" fill="${G}"/>`),
 /* remember: light bulb */
 idea: svg(`<path d="M160 44a58 58 0 0 1 34 105c-8 6-10 14-10 22h-48c0-8-2-16-10-22a58 58 0 0 1 34-105z" fill="${O}"/><path d="M144 172h32M146 188h28" stroke="${TD}" stroke-width="9" stroke-linecap="round"/><path d="M148 138l12-30l12 30" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 86l-16 -8M236 86l16 -8M160 24v-10M96 136H78M224 136h18" stroke="${T}" stroke-width="6" stroke-linecap="round"/>`),
 /* script: storyboard */
 script: svg(`${[0,1,2,3].map(k=>{const x=56+(k%2)*108,y=46+Math.floor(k/2)*82;return `<rect x="${x}" y="${y}" width="96" height="58" rx="8" fill="${k===1?OS:W}" stroke="${G}" stroke-width="2"/><circle cx="${x+30}" cy="${y+26}" r="11" fill="${k===1?O:S}"/><rect x="${x+48}" y="${y+18}" width="36" height="7" rx="3.5" fill="${G}"/><rect x="${x}" y="${y+64}" width="${k%2?60:80}" height="7" rx="3.5" fill="${TD}" opacity=".5"/>`;}).join("")}`),
 /* AI voice: microphone and wave */
 voice: svg(`<rect x="132" y="44" width="56" height="96" rx="28" fill="${T}"/><path d="M114 112a46 46 0 0 0 92 0" fill="none" stroke="${TD}" stroke-width="9" stroke-linecap="round"/><path d="M160 158v28M136 192h48" stroke="${TD}" stroke-width="9" stroke-linecap="round"/>${[[56,22],[74,44],[92,30],[228,30],[246,50],[264,24]].map(([x,h])=>`<rect x="${x}" y="${116-h/2}" width="10" height="${h}" rx="5" fill="${O}"/>`).join("")}`),
 /* 2D character sheet */
 character: svg(`${[0,1,2].map(k=>{const x=86+k*74;return `<circle cx="${x}" cy="92" r="24" fill="#F2C9A5"/><path d="M${x-24} 88q24 -34 48 0q-6 -22 -24 -22q-18 0 -24 22z" fill="${B}"/><rect x="${x-22}" y="120" width="44" height="62" rx="16" fill="${k===1?O:T}"/><circle cx="${x-8}" cy="94" r="3" fill="${I}"/><circle cx="${x+8}" cy="94" r="3" fill="${I}"/>`;}).join("")}<path d="M60 200h200" stroke="${G}" stroke-width="5" stroke-linecap="round"/>`),
 /* numbers to watch: chart */
 chart: svg(`<rect x="58" y="44" width="204" height="160" rx="14" fill="${W}" stroke="${G}" stroke-width="2"/>${[[84,60],[118,90],[152,72],[186,116],[220,134]].map(([x,h],k)=>`<rect x="${x}" y="${184-h}" width="22" height="${h}" rx="6" fill="${k===4?O:T}"/>`).join("")}<path d="M84 128l40 -26l34 14l34 -38l40 -18" fill="none" stroke="${TD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
 /* 7-day plan: calendar */
 calendar: svg(`<rect x="66" y="50" width="188" height="154" rx="14" fill="${W}" stroke="${G}" stroke-width="2"/><rect x="66" y="50" width="188" height="36" rx="14" fill="${T}"/><rect x="66" y="72" width="188" height="14" fill="${T}"/><path d="M106 40v22M214 40v22" stroke="${TD}" stroke-width="8" stroke-linecap="round"/>${Array.from({length:7},(_,k)=>{const x=82+(k%4)*42,y=100+Math.floor(k/4)*46;return k<4||k<7?`<rect x="${x}" y="${y}" width="32" height="34" rx="7" fill="${k<3?OS:TS}"/>${k<3?check(x+16,y+17,9,O):""}`:"";}).join("")}`),
 /* honesty: handshake hearts */
 honest: svg(`<path d="M160 196c-52-34-86-64-86-100a40 40 0 0 1 86-12a40 40 0 0 1 86 12c0 36-34 66-86 100z" fill="${O}"/><path d="M118 112l26 26l56 -56" fill="none" stroke="${W}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`),
 /* next: road and arrow */
 next: svg(`<path d="M104 212L146 60h28l42 152z" fill="${TD}"/><path d="M160 76v18M160 112v22M160 152v26" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M186 58h54l20 20l-20 20h-54z" fill="${O}"/>${spark(84,84,14,T)}`),
 /* course done: flag on a hill */
 finish: svg(`<path d="M44 200q116 -90 232 0z" fill="${T}"/><path d="M160 138V48" stroke="${B}" stroke-width="7" stroke-linecap="round"/><path d="M164 50h70l-16 20l16 20h-70z" fill="${O}"/>${spark(84,88,14)}${spark(250,138,10,TD)}`),
 /* what you'll learn: open book */
 learn: svg(`<path d="M160 72c-30-18-66-20-100-12v128c34-8 70-6 100 12z" fill="${W}" stroke="${G}" stroke-width="2"/><path d="M160 72c30-18 66-20 100-12v128c-34-8-70-6-100 12z" fill="${OS}"/>${lines(76,86,64,4,20,S)}${lines(178,86,64,4,20,"#F0C9A4")}<path d="M160 72v128" stroke="${TD}" stroke-width="4"/>`),
 /* support: group */
 team: svg(`${[[110,O],[160,T],[210,TD]].map(([x,c],k)=>`<circle cx="${x}" cy="${96-(k===1?12:0)}" r="24" fill="#F2C9A5"/><path d="M${x-36} ${190}a36 44 0 0 1 72 0z" fill="${c}" transform="translate(0 ${k===1?-12:0})"/>`).join("")}<rect x="138" y="30" width="72" height="30" rx="15" fill="${W}"/>${spark(174,45,9)}`),
 /* flow: video to finished video */
 flow: svg(`${phone(52,62,62,118,`<rect x="58" y="74" width="50" height="94" rx="5" fill="${S}"/>`)}${phone(206,62,62,118,`<rect x="212" y="74" width="50" height="94" rx="5" fill="${O}"/>`)}<path d="M124 121h60" stroke="${TD}" stroke-width="8" stroke-linecap="round"/><path d="M176 107l16 14l-16 14" fill="none" stroke="${TD}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${spark(156,88,12)}`)
};
})();
