(function(){var m={'tara':'183,135,26','compoundly':'0,115,63','food-by-mood':'234,88,12','health-policy-ka-sach':'15,118,110','resume-to-website':'37,99,235','ask-noor':'4,120,87','red-flag-detector':'200,20,50'};var k=(location.pathname.split('/')[1]||'');if(m[k])document.documentElement.style.setProperty('--lgc',m[k])})();
/* Shared theme file for iamatifayub.github.io and every app. Read CLAUDE.md first.
   JOBS (each one small and separate):
   1 Switch   light/dark switch. Light is the default on a first visit; a dark choice lasts while the tab stays open.
              It only sets html[data-theme=light|dark]. Every page writes its own colours for both modes (named colours at the
              top of its styles). Nothing here recolours a page.
   2 Pills    any group of 2+ buttons/tabs/links with exactly one chosen gets one sliding Pearl-drop pill: 28px tall, the word plus
              at most 10px each side, centred on the text. Mark the chosen option with aria-pressed/aria-selected/class "on"
   3 Text     live pages: headings and labels bright, sentences soft (white / 85% white in dark, black / #332950 in light).
              A page that writes its own text colours opts out with data-own-text on <html>
   4 Caps     live pages: short labels, headings, buttons and tags get Every Word Capitalised
   5 Boxes    rounded boxes with an almost invisible fill get a faint tint (.th-box)
   6 Glass    pills: a light streak sweeps across the pill as it slides. Cards: a page lists which cards tilt like glass in
              data-tilt on <html> (a CSS selector); on a laptop they tilt up to 6 degrees toward the mouse with light moving inside.
              Nothing is added inside the cards. Off on phones and for people who ask for less motion
   Pages with data-native-light (Red Flag Detector, the apps list) were designed light-first; they keep their own light look of
   the shared parts in their own styles.
   SPEED: full scans only when new elements appear; text-only edits recheck just the touched element; the class watcher reacts
   only to a real chosen/not-chosen change on an option */
(function(){
  var KEY='theme',root=document.documentElement,NATIVE=root.hasAttribute('data-native-light');
  /* 1 SWITCH: light is the default on every new visit; a dark choice lasts only while this tab stays open */
  try{localStorage.removeItem(KEY)}catch(e){}
  function get(){try{return sessionStorage.getItem(KEY)||'light'}catch(e){return 'light'}}
  function save(m){try{sessionStorage.setItem(KEY,m)}catch(e){}}
  /* set the theme before the first paint so nothing flashes */
  try{root.setAttribute('data-theme',get());if(NATIVE)root.classList.toggle('th-lightbase',get()==='light')}catch(e){}

  var css=[
  /* the switch */
  '.ts{position:relative;display:inline-flex;align-items:center;justify-content:space-between;width:58px;height:28px;padding:0 8px;box-sizing:border-box;border-radius:99px;cursor:pointer;font:15px/1 system-ui,sans-serif;flex:none;vertical-align:middle;transition:background .25s,border-color .25s}',
  '.ts em{font-style:normal;position:absolute;z-index:1;top:50%;width:22px;height:22px;margin-top:-11px;display:grid;place-items:center;line-height:0;pointer-events:none}.ts em svg{display:block}.ts .ts-m{left:3px}.ts .ts-s{left:31px}html[data-theme=light] .ts .ts-s{color:#5a3d00}html[data-theme=light] .ts .ts-m{color:#5b4b8a}html:not([data-theme=light]) .ts .ts-m{color:#fff}html:not([data-theme=light]) .ts .ts-s{color:rgba(255,255,255,.75)}',
  '.ts .ts-k{position:absolute;top:50%;left:3px;width:22px;height:22px;border-radius:50%;transform:translateY(-50%);transition:transform .25s,background .25s}',
  '.ts[aria-checked=true] .ts-k{transform:translate(28px,-50%)}',
  'button.ts{width:58px!important;height:28px!important;min-height:0!important;min-width:0!important;padding:0 8px!important;margin:0!important;border-radius:99px!important;line-height:1!important;font:15px/1 system-ui,sans-serif!important;box-shadow:none;flex:none!important;transform:none!important}',
  '.ts[aria-checked=false]{background:#1d0b44;border:1px solid #5b3fb5;color:#fff}.ts[aria-checked=false] .ts-k{background:#7c4dff}',
  '.ts[aria-checked=true]{background:#fff;border:1px solid #cdbdf0;color:#2b1060}.ts[aria-checked=true] .ts-k{background:#ffd76a}',
  'html:not([data-theme=light]) .ts{background:rgba(var(--lgc,124,77,255),.16)!important;border:1px solid rgba(var(--lgc,124,77,255),.55)!important;color:#fff!important}html:not([data-theme=light]) .ts .ts-k{background:rgb(var(--lgc,124,77,255))!important;transform:translate(0,-50%)!important}html[data-theme=light] .ts{background:#fff!important;border:1px solid rgba(var(--lgc,124,77,255),.4)!important;color:#2b1060!important}html[data-theme=light] .ts .ts-k{background:#ffd76a!important;transform:translate(28px,-50%)!important}',
   '.ts-float{position:fixed;right:16px;bottom:16px;z-index:9999;box-shadow:0 6px 20px rgba(0,0,0,.35)}',
  '.ts-right{display:inline-flex;align-items:center;gap:12px}.ts-slot{display:inline-flex;align-items:center;margin-left:12px}.ts-slot{margin-left:auto!important}',
  'html.th-nt *,html.th-nt *::before,html.th-nt *::after{transition:none!important}',
  /* 5 BOXES: faint tint for boxes that would blend into the page */
  ':root{--th-tint:rgba(196,170,255,.085)}html[data-theme=light]{--th-tint:rgba(88,62,147,.085)}.th-box{background-color:var(--th-tint)!important}',
  /* 2 PILLS: the option group (glass tray) */
  '.lg-grp{position:relative!important;padding:5px!important;gap:4px!important;border-radius:26px!important;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03))!important;border:1px solid rgba(255,255,255,.16)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(0,0,0,.28),inset 0 0 18px rgba(255,255,255,.04),0 10px 28px rgba(8,0,30,.28)!important;-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%)}',
  'html[data-theme=light] .lg-grp{background:linear-gradient(180deg,rgba(0,0,0,.10),rgba(0,0,0,.03))!important;border-color:rgba(0,0,0,.16)!important;box-shadow:inset 0 1px 0 rgba(0,0,0,.28),inset 0 -1px 0 rgba(255,255,255,.28),inset 0 0 18px rgba(0,0,0,.04),0 10px 28px rgba(255,247,255,.28)!important;-webkit-backdrop-filter:invert(1) hue-rotate(180deg) blur(22px) saturate(170%) invert(1) hue-rotate(180deg);backdrop-filter:invert(1) hue-rotate(180deg) blur(22px) saturate(170%) invert(1) hue-rotate(180deg)}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b){position:relative;z-index:1;font-weight:700!important;background:transparent!important;border-color:transparent!important;box-shadow:none!important;border-radius:999px!important;transition:color .3s,background-color .2s,transform .15s}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(255,255,255,.07)!important}html[data-theme=light] .lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(0,0,0,.07)!important}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):active{transform:scale(.97)}',
  '.lg-grp.lg-multi{border-radius:22px!important}.lg-grp.lg-fit{width:fit-content!important;max-width:100%}',
  '@media (max-width:560px){.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b){min-height:36px}}',
  /* unchosen options stay readable on whatever card the group sits on */
  '.lg-txt-l>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#fff!important}.lg-txt-d>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#1a1030!important}',
  'html[data-theme=light] .lg-txt-l>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#000!important}html[data-theme=light] .lg-txt-d>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#f0e6ff!important}',
  /* 2 PILLS: the sliding pill, Pearl-drop white glass with near-black text */
  '.lg-th{position:absolute;z-index:0;pointer-events:none;border-radius:999px;opacity:0;box-sizing:border-box;transition:left .5s cubic-bezier(.3,1.35,.45,1),top .5s cubic-bezier(.3,1.35,.45,1),width .5s cubic-bezier(.3,1.35,.45,1),height .5s cubic-bezier(.3,1.35,.45,1),opacity .2s}',
  '.lg-th.lg-ok{opacity:1}.lg-th.lg-now{transition:none}@media (prefers-reduced-motion:reduce){.lg-th{transition:none}}',
  '.lg-th::before,.lg-th::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none}',
  'html body .lg-th.lg-th{background:linear-gradient(180deg,rgba(255,255,255,.86),rgba(255,255,255,.72) 45%,rgba(255,255,255,.74) 80%,rgba(255,255,255,.88))!important;border:1px solid rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(6px) saturate(140%) brightness(1.12)!important;backdrop-filter:blur(6px) saturate(140%) brightness(1.12)!important;box-shadow:inset 0 1.5px 0 -0.5px rgba(255,255,255,.95),inset 0 0 0 1.5px rgba(var(--lgc,30,8,80),.28),inset 0 -9px 10px -7px rgba(255,255,255,.85),inset 7px 0 9px -7px rgba(255,255,255,.55),inset -5px 0 7px -5px rgba(255,255,255,.35),0 0 0 .5px rgba(255,255,255,.55),0 0 16px rgba(var(--lgc,210,200,255),.35),0 8px 16px -8px rgba(0,0,0,.7)!important}',
  'html[data-theme=light] body .lg-th.lg-th{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.82) 45%,rgba(255,255,255,.84) 80%,rgba(255,255,255,.95))!important;-webkit-backdrop-filter:blur(6px) saturate(150%)!important;backdrop-filter:blur(6px) saturate(150%)!important;box-shadow:inset 0 1.5px 0 -0.5px #fff,inset 0 0 0 1.5px rgba(var(--lgc,70,35,140),.22),inset 0 -9px 10px -7px rgba(255,255,255,.95),inset 7px 0 9px -7px rgba(255,255,255,.7),0 0 0 .5px rgba(var(--lgc,90,50,170),.35),0 7px 16px -7px rgba(var(--lgc,60,20,130),.55),0 1px 2px rgba(var(--lgc,40,10,90),.25)!important}',
  'html body .lg-th.lg-th::before{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.98) 0%,rgba(255,255,255,.55) 40%,rgba(255,255,255,0) 100%) 12% 16%/34% 38% no-repeat!important}',
  'html body .lg-th.lg-th::after{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.7) 0%,rgba(255,255,255,.25) 50%,rgba(255,255,255,0) 100%) 72% 118%/62% 70% no-repeat!important}',
  'html body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b),html body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b) *{color:#0d0718!important;-webkit-text-fill-color:#0d0718!important;text-shadow:0 1px 0 rgba(255,255,255,.5)!important}',
  'html[data-theme=light] body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b),html[data-theme=light] body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b) *{color:#000!important;-webkit-text-fill-color:#000!important;text-shadow:none!important}',
  /* 6 GLASS: pill light streak, card tilt and light */
  '.lg-th{overflow:hidden}.lg-th>.gx-sheen{position:absolute;inset:-2px;border-radius:inherit;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.9) 48%,rgba(255,255,255,.25) 54%,transparent 64%);background-size:260% 100%;background-position:120% 0;opacity:0}.lg-th.gx-move>.gx-sheen{animation:gxSheen .7s cubic-bezier(.3,1,.4,1)}@keyframes gxSheen{0%{background-position:120% 0;opacity:0}20%{opacity:1}100%{background-position:-40% 0;opacity:0}}@media (prefers-reduced-motion:reduce){.lg-th.gx-move>.gx-sheen{animation:none}}',
  ':where(html:not([data-own-text])) :where(.pill,.chip,.tag){background-image:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.05) 55%,rgba(255,255,255,0))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -1px 0 rgba(0,0,0,.18);-webkit-backdrop-filter:blur(8px) saturate(160%);backdrop-filter:blur(8px) saturate(160%)}html[data-theme=light]:not([data-own-text]) :where(.pill,.chip,.tag){background-image:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.15) 60%,rgba(255,255,255,0))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(0,0,0,.08),0 2px 6px -3px rgba(40,20,90,.25)}',
  'html body .gx-on.gx-on{background-image:radial-gradient(260px circle at var(--gx-x,50%) var(--gx-y,50%),rgba(255,255,255,.26),rgba(255,255,255,.07) 40%,transparent 70%),var(--gx-bg,none)!important}html[data-theme=light] body .gx-on.gx-on{background-image:radial-gradient(240px circle at var(--gx-x,50%) var(--gx-y,50%),rgba(255,255,255,.75),rgba(255,255,255,.22) 45%,transparent 72%),var(--gx-bg,none)!important}',
  /* app layout helpers shared by the live apps */
  '.lg-grp>:has(>.xs){gap:0!important}#groups button small,#blist button small{text-transform:capitalize!important}.lg-grp>*>.xs{white-space:pre}@media(max-width:600px){.lg-grp>*>.xs{display:none!important}}html.th-app .lg-grp.lg-multi{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(108px,1fr))}html.th-app .lg-grp.lg-multi>:not(.lg-th):not(#lg_a):not(#lg_b){white-space:normal;text-align:center;justify-content:center;min-width:0}@media(max-width:520px){.two,.three{row-gap:0!important}}.seo-faq>summary{padding-left:var(--faq-pad,0)}',
  'html.th-app input[type=checkbox]{-webkit-appearance:none;appearance:none;flex:none;width:20px!important;height:20px!important;min-width:20px;margin:0;border-radius:6px;border:2px solid color-mix(in srgb,currentColor 55%,transparent);background:transparent!important;display:inline-grid;place-content:center;cursor:pointer;vertical-align:middle}html.th-app input[type=checkbox]:checked{background:rgb(var(--lgc,124,77,255))!important;border-color:rgb(var(--lgc,124,77,255))}html.th-app input[type=checkbox]:checked::after{content:"";width:10px;height:6px;border-left:2.5px solid #fff;border-bottom:2.5px solid #fff;transform:translateY(-1px) rotate(-45deg)}html.th-app input[type=checkbox]:focus-visible{outline:2px solid #b18cff;outline-offset:2px}',
  'html[data-theme=light].th-app input[type=checkbox]:checked{background:rgb(var(--lgc,124,77,255))!important;border-color:rgb(var(--lgc,124,77,255))}',
  'input[type=checkbox],input[type=radio]{accent-color:rgb(var(--lgc,124,77,255))}',
  'input[type=date],input[type=time],input[type=datetime-local],input[type=month]{max-width:100%;min-width:0;box-sizing:border-box}',
  '@supports (-webkit-touch-callout:none){input[type=date],input[type=time],input[type=datetime-local],input[type=month]{-webkit-appearance:none;appearance:none;display:block;width:100%;text-align:left;min-height:44px}}',
  'html.th-app h1.th-h1{font-size:clamp(36px,4.4vw,64px)!important;line-height:1.05!important;letter-spacing:-.02em;margin-bottom:0!important}html.th-app .th-lede{font-size:clamp(16px,1.35vw,19px)!important;line-height:1.55!important;font-weight:300!important;margin-top:12px!important;margin-bottom:0!important}html.th-app a.th-back{font-size:16px!important;font-weight:500!important}html.th-app h2.th-h2{font-size:clamp(24px,2.4vw,34px)!important;line-height:1.15!important;font-weight:700!important;color:#fff!important;-webkit-text-fill-color:#fff}html.th-app[data-theme=light] h2.th-h2{color:#000!important;-webkit-text-fill-color:currentColor}html.th-app h2.th-h2c{font-size:clamp(20px,1.6vw,22px)!important;line-height:1.2!important;font-weight:700!important}',
  /* 4 CAPS */
  '.th-cap,html.th-live select{text-transform:capitalize;font-weight:700!important}.th-cap.th-up{text-transform:uppercase}.th-cap small{text-transform:none;font-weight:400!important}h1.th-cap,h2.th-cap{font-weight:inherit!important}',
  /* 3 TEXT: bright and soft text, both modes */
  'html.th-live.th-live[data-theme=dark] .tw-w{color:#fff!important}html.th-live.th-live[data-theme=dark] .tw-s{color:rgba(255,255,255,.85)!important}html.th-live[data-theme=light] .tw-w{color:#000!important}html.th-live[data-theme=light] .tw-s{color:var(--tw-soft,rgb(51,41,79))!important}html.th-live details>summary{padding-block:9px}',
  'html.th-live.th-live[data-theme=dark] .tw-b,html.th-live.th-live[data-theme=dark] h1.tw-b,html.th-live.th-live[data-theme=dark] h2.tw-b,html.th-live.th-live[data-theme=dark] h3.tw-b,html.th-live.th-live[data-theme=dark] h4.tw-b{font-weight:700!important}html.th-live.th-live[data-theme=dark] .tw-k{-webkit-text-stroke:.45px currentColor}',
  'html.th-live.th-live[data-theme=dark]:not(.th-app) .tag,html.th-live.th-live[data-theme=dark]:not(.th-app) .tag b,html.th-live.th-live[data-theme=dark]:not(.th-app) .badge,html.th-live.th-live[data-theme=dark]:not(.th-app) .filters button{-webkit-text-stroke:.55px currentColor}html.th-live.th-live[data-theme=dark]:not(.th-app) .brand b,html.th-live.th-live[data-theme=dark]:not(.th-app) .ehead h3{-webkit-text-stroke:.45px currentColor}'
  ].join('\n');
  var st=document.createElement('style');st.textContent=css;(document.head||root).appendChild(st);

  /* read a page's dark colours for a moment (text roles and pill text are decided from the dark design).
     Light-first pages (data-native-light) are read as they are */
  function nt(fn){var had=root.classList.contains('th-nt');root.classList.add('th-nt');try{fn()}finally{if(!had){getComputedStyle(root).color;root.classList.remove('th-nt')}}}
  function darkView(fn){if(!NATIVE&&root.getAttribute('data-theme')==='light'){nt(function(){root.setAttribute('data-theme','dark');getComputedStyle(root).color;try{fn()}finally{root.setAttribute('data-theme','light')}})}else fn()}

  var btns=[];
  function apply(m){root.setAttribute('data-theme',m);if(NATIVE)root.classList.toggle('th-lightbase',m==='light');
    btns.forEach(function(b){b.setAttribute('aria-checked',m==='light');b.setAttribute('aria-label','Theme: '+(m==='light'?'Light':'Dark')+'. Click to switch')})}
  /* a page brought back by the Back button keeps its old look: match it to the choice made since */
  addEventListener('pageshow',function(e){if(e.persisted&&root.getAttribute('data-theme')!==get()){apply(get());tint();setTimeout(tw,600)}});
  function make(){
    var b=document.createElement('button');b.type='button';b.className='ts';b.setAttribute('role','switch');
    b.innerHTML='<span class="ts-k"></span><em class="ts-m"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg></em><em class="ts-s"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" /></svg></em>';
    b.addEventListener('click',function(){var m=root.getAttribute('data-theme')==='light'?'dark':'light';save(m);apply(m);tint();setTimeout(tw,600)});
    btns.push(b);return b;
  }

  /* 5 BOXES */
  function tintOne(e){if(e.classList.contains('th-box')||e.closest('.ts'))return;
    var s=getComputedStyle(e),rad=parseFloat(s.borderTopLeftRadius)||0;if(rad<8)return;
    var bw=parseFloat(s.borderTopWidth)||0,bg=(s.backgroundColor.match(/[\d.]+/g)||[]).map(Number),a=bg.length>3?bg[3]:(bg.length?1:0);
    if(s.backgroundImage!=='none')return;
    var w=e.offsetWidth,h=e.offsetHeight;if(w<24||h<14)return;
    if(bw>0&&a<0.06)e.classList.add('th-box')}
  var busy=false;
  function tint(){if(busy)return;busy=true;requestAnimationFrame(function(){var all=document.body.getElementsByTagName('*');for(var i=0;i<all.length;i++)tintOne(all[i]);busy=false})}

  /* 2 PILLS: every single-choice option group gets a glossy pill that slides to the chosen option */
  var isOn=function(c){return c.getAttribute('aria-pressed')==='true'||c.getAttribute('aria-selected')==='true'||c.getAttribute('aria-checked')==='true'||/(^|\s)(on|active|sel|selected)(\s|$)/.test(c.className)||c.getAttribute('aria-current')==='page'};
  var opt=function(c){return c.tagName==='BUTTON'||c.getAttribute('role')==='tab'||c.getAttribute('role')==='radio'||(c.tagName==='A'&&c.hasAttribute('href'))};
  var groups=[],ro=window.ResizeObserver?new ResizeObserver(function(){place()}):null;
  function rgb(c){return (c.match(/[\d.]+/g)||[]).map(Number)}
  function lum(m){return 0.299*m[0]+0.587*m[1]+0.114*m[2]}
  function fixText(g,k){
    var off=null;for(var i=0;i<k.length;i++)if(!isOn(k[i])){off=k[i];break}if(!off)return;
    var bg=null;for(var a=g;a&&a.nodeType===1;a=a.parentElement){var s=getComputedStyle(a),m=rgb(s.backgroundColor);if(m.length>=3&&(m.length<4||m[3]>.5)){bg=m;break}var gi=s.backgroundImage.match(/rgba?\([^)]*\)/);if(gi){var gm=rgb(gi[0]);if(gm.length<4||gm[3]>.5){bg=gm;break}}}
    if(!bg)bg=rgb(getComputedStyle(root).backgroundColor);if(bg.length<3)return;
    var tc=rgb(getComputedStyle(off).color);if(tc.length<3)return;
    if(Math.abs(lum(tc)-lum(bg))<110)g.classList.add(lum(bg)<140?'lg-txt-l':'lg-txt-d');
  }
  function find(){
    var all=document.body.getElementsByTagName('*');
    for(var i=0;i<all.length;i++){var e=all[i];if(e.classList.contains('lg-grp')||e.closest('.ts')||e.closest('nav,.nav,.links')||e.classList.contains('in'))continue;
      var k=[],on=0;for(var c=e.firstElementChild;c;c=c.nextElementSibling)if(opt(c)){k.push(c);if(isOn(c))on++}
      if(k.length<2||on!==1)continue;
      var txt=true;for(var j=0;j<k.length;j++)if(!k[j].textContent.trim()){txt=false;break}if(!txt)continue;
      e.classList.add('lg-grp');darkView(function(){fixText(e,k)});var t=document.createElement('span');t.className='lg-th lg-now';t.setAttribute('aria-hidden','true');e.appendChild(t);groups.push(e);if(ro)ro.observe(e)}
  }
  function place(){
    for(var i=0;i<groups.length;i++){var g=groups[i],t=g.querySelector(':scope>.lg-th'),cur=null;if(!g.isConnected)continue;if(!t){t=document.createElement('span');t.className='lg-th lg-now';t.setAttribute('aria-hidden','true');g.appendChild(t)}
      for(var c=g.firstElementChild;c;c=c.nextElementSibling){if(c===t||!opt(c))continue;var o=isOn(c);if(o)cur=c;if(o!==c.classList.contains('lg-on'))c.classList.toggle('lg-on',o)}
      if(!cur||!cur.offsetWidth){t.classList.remove('lg-ok');continue}
      if(g.classList.contains('lg-multi'))g.classList.remove('lg-multi');var mu=g.offsetHeight>cur.offsetHeight*1.7;if(mu)g.classList.add('lg-multi');
      if(!g.classList.contains('lg-fit')&&getComputedStyle(g).display.indexOf('flex')>=0&&!mu){var sum=0,n=0;for(var c2=g.firstElementChild;c2;c2=c2.nextElementSibling){if(c2!==t&&opt(c2)){sum+=c2.offsetWidth;n++}}if(sum+n*4+12<g.clientWidth*.7)g.classList.add('lg-fit')}
      var ch=cur.offsetHeight,cw=cur.offsetWidth,one=true,L=1e9,R=-1e9,T=1e9,B=-1e9;try{var rg=document.createRange();rg.selectNodeContents(cur);var rs=rg.getClientRects(),tops=[];for(var q=0;q<rs.length;q++){var rq=rs[q];if(rq.width<1||rq.height<1)continue;var tp=Math.round((rq.top+rq.bottom)/2);if(!tops.some(function(v){return Math.abs(v-tp)<6}))tops.push(tp);L=Math.min(L,rq.left);R=Math.max(R,rq.right);T=Math.min(T,rq.top);B=Math.max(B,rq.bottom)}one=tops.length<=1}catch(e){}
      var SL=28,PX=10,gr=g.getBoundingClientRect(),ox=gr.left+g.clientLeft,oy=gr.top+g.clientTop,tl,tt,pw,ph;
      if(R>L&&B>T){var cx=(L+R)/2-ox,cy=(T+B)/2-oy;ph=one?Math.min(SL,Math.max(ch,SL)):Math.min(ch,(B-T)+12);pw=Math.max((R-L)+PX*2,SL);var hm=Math.min(cx-3,g.clientWidth-3-cx);if(hm>0&&pw/2>hm)pw=Math.max(hm*2,(R-L)+8);tl=cx-pw/2;tt=cy-ph/2}else{ph=ch;pw=cw;tl=cur.offsetLeft;tt=cur.offsetTop}
      var moved=t.__cur&&t.__cur!==cur;t.__cur=cur;
      if(moved&&t.classList.contains('lg-ok')){if(!t.querySelector('.gx-sheen')){var sh=document.createElement('i');sh.className='gx-sheen';t.appendChild(sh)}t.classList.remove('gx-move');void t.offsetWidth;t.classList.add('gx-move')}
      t.style.left=tl+'px';t.style.top=tt+'px';t.style.width=pw+'px';t.style.height=ph+'px';
      if(!t.classList.contains('lg-ok')){t.classList.add('lg-ok');(function(x){requestAnimationFrame(function(){requestAnimationFrame(function(){x.classList.remove('lg-now')})})})(t)}}
  }
  var lgBusy=false;function glass(){if(lgBusy)return;lgBusy=true;requestAnimationFrame(function(){lgBusy=false;find();place()})}

  /* 4 CAPS (live pages): short labels, headings, filters, tags and buttons get Every Word Capitalised. Sentences are left alone */
  var LIVE=/^\/(|tara|compoundly|red-flag-detector|health-policy-ka-sach|resume-to-website|ask-noor|food-by-mood)\/?(index\.html)?$/.test(location.pathname);
  var CAPSEL='.tabs a,h1,h2,h3,h4,h5,h6,label,button:not(.ts),summary,option,th,legend,.lab,.c,.st,.chip,.tag,.badge,[role=tab]';
  var capBusy=false;
  if(LIVE)root.classList.add('th-live');
  function cap(){if(!LIVE||capBusy)return;capBusy=true;requestAnimationFrame(function(){capBusy=false;
    var els=document.body.querySelectorAll(CAPSEL);
    for(var i=0;i<els.length;i++){var e=els[i];if(e.hasAttribute('data-cap'))continue;e.setAttribute('data-cap','');
      if(e.closest('.ts,p,li,blockquote,.ans,[data-noinvert],iframe'))continue;
      if(e.tagName==='LABEL'&&e.querySelector('input[type=checkbox],input[type=radio]'))continue;
      var t=(e.textContent||'').trim();if(!t||/[.?!।]$/.test(t))continue;
      if(t.split(/\s+/).length>6)continue;if(/\b[a-z]+[A-Z]|\w\.(com|in|io|ai|org|net)\b/.test(t))continue;
      if(getComputedStyle(e).textTransform==='uppercase')e.classList.add('th-up');e.classList.add('th-cap')}})}

  /* 3 TEXT (live pages): light neutral text becomes bright (headings, labels) or soft (sentences); coloured text is left alone */
  var twBusy=false;
  function tw(){if(!LIVE||twBusy||root.hasAttribute('data-own-text'))return;twBusy=true;requestAnimationFrame(function(){twBusy=false;darkView(twScan)})}
  function twScan(){
    var lb=NATIVE&&root.getAttribute('data-theme')==='light';
    var all=document.body.getElementsByTagName('*'),todo=[];
    for(var i=0;i<all.length;i++){var e=all[i];if(e.__tw)continue;e.__tw=1;var tn=e.tagName;
      if(/^(SCRIPT|STYLE|NOSCRIPT|IFRAME|CANVAS|IMG|INPUT|TEXTAREA|SELECT|OPTION|svg|path)$/i.test(tn))continue;
      if(e.closest('.ts,svg,[data-noinvert]'))continue;
      var lo=e.closest('.lg-on');if(lo){if(lo===e)todo.push([e,'tw-defer']);continue}
      var s=getComputedStyle(e);
      if(/^H[1-4]$/.test(tn)&&parseInt(s.fontWeight,10)<700)todo.push([e,'tw-b']);
      var own=false;for(var c=e.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break}
      if(!own)continue;
      if(s.webkitBackgroundClip==='text'||s.backgroundClip==='text')continue;
      if(s.webkitTextFillColor&&s.webkitTextFillColor!==s.color)continue;
      var par=e.parentElement;if(par&&par.__twc&&getComputedStyle(par).color===s.color)continue;
      var m=rgb(s.color);if(m.length<3)continue;var a=m.length>3?m[3]:1;
      var mx=Math.max(m[0],m[1],m[2]),mn=Math.min(m[0],m[1],m[2]);if((mx-mn)/255>0.28){var hu=mx===m[0]?((m[1]-m[2])/(mx-mn)+6)%6:mx===m[1]?(m[2]-m[0])/(mx-mn)+2:(m[0]-m[1])/(mx-mn)+4;hu*=60;if(hu<235||hu>290)continue}
      var L=(0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255*a;if(lb)L=1-L;if(L<0.45)continue;
      e.__twc=/^H[1-4]$/.test(tn)||e.closest('h1,h2,h3,h4')?'tw-w':/^(P|LI)$/.test(tn)||e.classList.contains('th-lede')||e.classList.contains('sub')?'tw-s':L>=0.82?'tw-w':'tw-s';todo.push([e,e.__twc]);if(/^H[23]$/.test(tn))todo.push([e,'tw-k'])}
    for(var j=0;j<todo.length;j++){var it=todo[j];if(it[1]==='tw-defer'){var g=it[0].parentElement,k=null;if(g)for(var c2=g.firstElementChild;c2;c2=c2.nextElementSibling){if(c2!==it[0]&&c2.__twc){k=c2.__twc;break}}if(k){it[0].__twc=k;it[0].classList.add(k)}continue}it[0].classList.add(it[1])}}

  /* live app pages: same heading sizes, intro line and back link everywhere */
  function appLayout(){
    if(location.pathname!=='/'&&location.pathname!=='/index.html')root.classList.add('th-app');
    if(!root.classList.contains('th-app')||!/^\/(tara|compoundly|red-flag-detector|health-policy-ka-sach|resume-to-website|ask-noor|food-by-mood)\//.test(location.pathname))return;
    var mk=function(){var h=document.querySelector('h1');if(h&&!h.closest('.card,.box,[class*=result]')){h.classList.add('th-h1');var n=h.nextElementSibling;if(n&&n.tagName==='P')n.classList.add('th-lede')}
      [].forEach.call(document.querySelectorAll('a'),function(a){if(/^\s*(←\s*)?(All My Projects|More Apps By Atif)\s*$/.test(a.textContent)&&!/^\/red-flag-detector\//.test(location.pathname))a.classList.add('th-back')});
      if(!/^\/tara\//.test(location.pathname))[].forEach.call(document.querySelectorAll('main h2,section h2,body>div h2'),function(e){if(!e.closest('.card,.box,details,footer'))e.classList.add('th-h2')});
      [].forEach.call(document.querySelectorAll('h2'),function(e){if(e.classList.contains('th-h2')||e.closest('details,footer'))return;if(parseFloat(getComputedStyle(e).fontSize)>=23)e.classList.add('th-h2c')})};
    mk();
    var gap=function(){var h=document.querySelector('h1.th-h1');if(!h)return;var af=document.querySelector('.th-lede')||h,nx=af.nextElementSibling;while(nx&&!nx.offsetHeight)nx=nx.nextElementSibling;if(!nx){var q=af.parentElement;while(q&&q!==document.body&&!(q.nextElementSibling&&q.nextElementSibling.offsetHeight))q=q.parentElement;nx=q&&q!==document.body?q.nextElementSibling:null}if(!nx||nx.dataset.thg)return;var t=innerWidth<=980?20:24,g=nx.getBoundingClientRect().top-af.getBoundingClientRect().bottom;if(g<-2||g>60)return;nx.dataset.thg=1;nx.style.setProperty('margin-top',(parseFloat(getComputedStyle(nx).marginTop)+t-g)+'px','important')};
    setTimeout(gap,900);setTimeout(mk,800)}

  /* 6 GLASS: cards listed in data-tilt tilt toward the mouse (laptop only) */
  function tilt(){var SEL=root.getAttribute('data-tilt');if(!SEL||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    var cur=null,raf=0,px=0,py=0;
    function off(e){e.classList.remove('gx-on');e.style.transform='';e.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)';setTimeout(function(){if(e!==cur)e.style.transition=''},520)}
    document.addEventListener('pointermove',function(ev){var e=ev.target.closest&&ev.target.closest(SEL);
      if(e!==cur){if(cur)off(cur);cur=e;if(!e)return;var bi=getComputedStyle(e).backgroundImage;e.style.setProperty('--gx-bg',bi==='none'?'none':bi);e.style.transition='transform .1s linear';e.classList.add('gx-on')}
      if(!e)return;var r=e.getBoundingClientRect();px=(ev.clientX-r.left)/r.width;py=(ev.clientY-r.top)/r.height;
      if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!cur)return;var mx=Math.min(6,1800/Math.max(r.width,1));
        cur.style.transform='perspective(900px) rotateX('+((.5-py)*2*mx).toFixed(2)+'deg) rotateY('+((px-.5)*2*mx).toFixed(2)+'deg)';
        cur.style.setProperty('--gx-x',(px*100).toFixed(1)+'%');cur.style.setProperty('--gx-y',(py*100).toFixed(1)+'%')})},{passive:true});
    document.addEventListener('pointerleave',function(){if(cur){off(cur);cur=null}})}

  var txq=[],txBusy=false;
  function init(){
    appLayout();
    setTimeout(function(){var d=document.querySelector('.seo-faq');if(!d)return;var sm=d.querySelector('summary'),h=document.querySelector('h1');if(!sm||!h)return;var dx=h.getBoundingClientRect().left-sm.getBoundingClientRect().left;if(dx>4&&dx<60)d.style.setProperty('--faq-pad',dx+'px')},400);
    /* put the switch in the page header (or float it if the page has none) */
    var slot=document.getElementById('themeSlot');
    if(!slot){var back=document.querySelector('a[href*="#projects"],a[href="../"]');var bar=back&&back.parentElement;
      if(bar&&getComputedStyle(bar).display==='flex'){slot=document.createElement('span');slot.className='ts-slot';
        if(getComputedStyle(bar).justifyContent==='space-between'&&bar.children.length>1){var last=bar.lastElementChild,w=document.createElement('span');w.className='ts-right';bar.insertBefore(w,last);w.appendChild(last);w.appendChild(slot);slot.style.marginLeft='0'}
        else if(bar.children.length===1){bar.style.justifyContent='space-between';bar.appendChild(slot)}
        else bar.appendChild(slot)}}
    if(slot){slot.appendChild(make());
      /* if the header is too tight (small phone or large text setting), it keeps the title, back arrow and switch on one line:
         1 "All My Projects" becomes an arrow, and if still tight the page links move to their own line underneath (never hidden), 2 the title shortens, 3 only then the top line wraps */
      if(!document.getElementById('ts-fit-css')){var st=document.createElement('style');st.id='ts-fit-css';st.textContent='.ts-slot,.ts-right{flex:none!important}.ts-t1{flex-wrap:wrap!important;column-gap:8px!important;row-gap:2px!important}.ts-br{flex:0 0 100%;height:0;order:98}.ts-row2{order:99;flex:none!important;margin:0!important}nav.ts-row2{flex:1 0 100%!important;flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}nav.ts-row2::-webkit-scrollbar{display:none}.ts-t1 a[href*="#projects"]:not([class*=logo]):not([class*=brand]),.ts-t1 a[href="../"]:not([class*=logo]):not([class*=brand]){font-size:0!important;flex:none!important;padding:6px!important}.ts-t1 a[href*="#projects"]:not([class*=logo]):not([class*=brand])::before,.ts-t1 a[href="../"]:not([class*=logo]):not([class*=brand])::before{content:"\\2190";font-size:20px;line-height:1}.ts-t2>:not(.ts-slot):not(.ts-right):not(.ts-row2):not(.ts-br):not(a[href*="#projects"]):not(a[href="../"]){min-width:0!important;overflow:hidden!important;text-overflow:ellipsis;white-space:nowrap!important;flex-shrink:1!important}';document.head.appendChild(st)}
      var mv=[],br=document.createElement('span');br.className='ts-br';
      var fit=function(){if(innerWidth<200||innerHeight<100)return;var bar2=slot.closest('.ts-right')?slot.closest('.ts-right').parentElement:slot.parentElement;if(!bar2)return;
        for(var k=mv.length-1;k>=0;k--){mv[k].e.classList.remove('ts-row2');mv[k].p.insertBefore(mv[k].e,mv[k].n&&mv[k].n.parentNode===mv[k].p?mv[k].n:null)}mv=[];if(br.parentNode)br.parentNode.removeChild(br);
        bar2.classList.remove('ts-t1','ts-t2');bar2.style.flexWrap='';bar2.style.rowGap='';
        if(getComputedStyle(bar2).flexDirection.indexOf('column')===0)return; /* a header built to stack (like the homepage on phones) is left as designed */
        var row1=function(){return [].filter.call(bar2.children,function(c){return c!==br&&!c.classList.contains('ts-row2')&&c.offsetParent&&c.getBoundingClientRect().height})};
        var tight=function(){if(slot.getBoundingClientRect().right>document.documentElement.clientWidth-2||bar2.scrollWidth>bar2.clientWidth+1)return true;var ys=row1().map(function(c){var r=c.getBoundingClientRect();return (r.top+r.bottom)/2});return ys.length>1&&Math.max.apply(0,ys)-Math.min.apply(0,ys)>14};
        if(!tight())return;
        var pool=[].slice.call(bar2.children);[].forEach.call(bar2.querySelectorAll(':scope>.ts-right'),function(r){pool=pool.concat([].slice.call(r.children))});
        var links=pool.filter(function(e){if(e===bar2.firstElementChild||/logo|brand/.test(e.className)||e.classList.contains('ts-slot')||e.classList.contains('ts-right'))return false;if(getComputedStyle(e).display==='none')return false;return e.tagName==='NAV'||(e.tagName==='A'&&(e.getAttribute('href')||'').charAt(0)==='#')});
        bar2.classList.add('ts-t1');if(links.length&&tight()){bar2.appendChild(br);links.forEach(function(e){mv.push({e:e,p:e.parentNode,n:e.nextSibling});e.classList.add('ts-row2');bar2.appendChild(e)})}
        if(!tight())return;bar2.classList.add('ts-t2');if(!tight())return;bar2.style.flexWrap='wrap';bar2.style.rowGap='8px'};
      fit();addEventListener('resize',fit);addEventListener('load',fit)}
    else{var f=make();f.classList.add('ts-float');document.body.appendChild(f)}
    apply(get());tint();glass();cap();tw();tilt();addEventListener('load',glass);addEventListener('resize',glass);
    /* new elements: full rescan; text-only edits: recheck just the touched element */
    try{new MutationObserver(function(ms){var el=false,pill=false;for(var i=0;i<ms.length&&!el;i++){var mm=ms[i],n=mm.addedNodes,r=mm.removedNodes,j;for(j=0;j<n.length;j++)if(n[j].nodeType===1){el=true;break}if(!el)for(j=0;j<r.length;j++)if(r[j].nodeType===1){el=true;break}if(!el&&!pill){var tg=mm.target.nodeType===1?mm.target:mm.target.parentElement;if(tg&&tg.closest&&tg.closest('.lg-grp,button,[role=tab],[role=radio],a[href]'))pill=true}}
      if(el){tint();glass();cap();tw();return}
      for(var x=0;x<ms.length;x++){var tg=ms[x].target.nodeType===1?ms[x].target:ms[x].target.parentElement;if(tg&&tg.closest)txq.push(tg)}
      if(!txBusy&&txq.length){txBusy=true;requestAnimationFrame(function(){txBusy=false;var q=txq,seen=[];txq=[];for(var x=0;x<q.length;x++){var tg=q[x];if(seen.indexOf(tg)>=0||!tg.isConnected)continue;seen.push(tg);for(var an=tg;an&&an!==document.body;an=an.parentElement)tintOne(an)}})}
      if(pill)glass()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
    /* the pill follows a real chosen/not-chosen change only */
    try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var mm=ms[i],t=mm.target;if(mm.attributeName!=='class'){glass();return}if(t.classList.contains('lg-th')||t.classList.contains('lg-grp'))continue;if(opt(t)){var o=mm.oldValue||'',ow=/(^|\s)(on|active|sel|selected)(\s|$)/.test(o),nw=/(^|\s)(on|active|sel|selected)(\s|$)/.test(t.className);if(ow!==nw){glass();return}}}}).observe(document.body,{attributes:true,subtree:true,attributeOldValue:true,attributeFilter:['aria-pressed','aria-selected','aria-checked','class']})}catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
