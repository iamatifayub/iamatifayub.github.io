/* Shared light/dark theme switch for iamatifayub.github.io and every app.
   One choice (localStorage "theme") is shared across the whole site. */
/* RULEBOOK (read before changing anything; see CLAUDE.md "Theme And Pill Rules")
   1 Theme      light is the default on load; pages are written once, dark. Light mode (html.th-inv) is built by the LIGHT ENGINE:
                each colour gets the value the old flip showed, with no page filter, so true colours (reds, logos, images) never distort.
                Mark a part to keep its true colour with class th-keep. Apps with data-native-light draw their own light look
   2 Pills      any group of 2+ buttons/tabs/links with exactly one selected gets ONE sliding pill (.lg-th) per group:
                28px tall, word width + 10px each side, centred on the text, never past the group edge; 2-line options get a taller pill
                both modes: Pearl drop white glass + near-black text (crisp rim, top-left shine, bottom glow)
   3 Text       dark mode on live pages: light neutral text -> white (bright) or 85% white (soft); brand colours (red, gold, green) kept; h1-h4 bold
   4 Caps       live pages: short labels, headings, buttons, tags get Every Word Capitalised
   5 Boxes      near-invisible rounded bordered boxes get a faint tint (.th-box)
   6 Speed      never rescan the whole page on every tiny change: full scans run only when elements are added; text-only edits recheck just
                the touched element; class watcher reacts only to a real selected/unselected change on an option
   New app: use real <button>/<a>/role=tab options and mark the chosen one (aria-pressed/aria-selected/class on) - the pill appears by itself */
(function(){
  var KEY='theme',root=document.documentElement;
  /* light is the default on every new visit; a dark choice lasts only while this tab stays open */
  try{localStorage.removeItem(KEY)}catch(e){}
  try{var nv=performance.getEntriesByType('navigation')[0];if(!nv||nv.type!=='navigate'||!document.referrer||new URL(document.referrer).host!==location.host)sessionStorage.removeItem(KEY)}catch(e){}
  function get(){try{return sessionStorage.getItem(KEY)||'light'}catch(e){return 'light'}}
  function save(m){try{sessionStorage.setItem(KEY,m)}catch(e){}}
  /* apply the saved/default theme before the first paint, so a light visit never flashes dark (live pages are dark-based) */
  try{var m0=get();if(root.hasAttribute('data-own-light')){root.classList.add('th-own');root.setAttribute('data-theme',m0)}else if(root.hasAttribute('data-native-light'))root.setAttribute('data-theme',m0);else if(/^\/(|tara|compoundly|red-flag-detector|health-policy-ka-sach|resume-to-website|ask-noor|food-by-mood)\/?(index\.html)?$/.test(location.pathname)){root.setAttribute('data-theme',m0);root.classList.toggle('th-inv',m0==='light')}}catch(e){}

  var css=[
  '.ts{position:relative;display:inline-flex;align-items:center;justify-content:space-between;width:58px;height:28px;padding:0 8px;box-sizing:border-box;border-radius:99px;cursor:pointer;font:15px/1 system-ui,sans-serif;flex:none;vertical-align:middle;transition:background .25s,border-color .25s}',
  '.ts em{font-style:normal;position:relative;z-index:1;line-height:1}',
  '.ts .ts-k{position:absolute;top:50%;left:3px;width:22px;height:22px;border-radius:50%;transform:translateY(-50%);transition:transform .25s,background .25s}',
  '.ts[aria-checked=true] .ts-k{transform:translate(28px,-50%)}',
  /* the apps style every button; keep the switch exactly the same size everywhere */
  'button.ts{width:58px!important;height:28px!important;min-height:0!important;min-width:0!important;padding:0 8px!important;margin:0!important;border-radius:99px!important;line-height:1!important;font:15px/1 system-ui,sans-serif!important;box-shadow:none;flex:none!important;transform:none!important}',
  '.ts[aria-checked=false]{background:#1d0b44;border:1px solid #5b3fb5;color:#fff}',
  '.ts[aria-checked=false] .ts-k{background:#7c4dff}',
  '.ts[aria-checked=true]{background:#fff;border:1px solid #cdbdf0;color:#2b1060}',
  '.ts[aria-checked=true] .ts-k{background:#ffd76a}',
  '.ts-float{position:fixed;right:16px;bottom:16px;z-index:9999;box-shadow:0 6px 20px rgba(0,0,0,.35)}',
  /* light look for dark-only pages: a lighter twin of the dark design */
  'html.th-inv{filter:invert(1) hue-rotate(180deg);background:#0b011b}',
  'html.th-nt *,html.th-nt *::before,html.th-nt *::after{transition:none!important}',
  'html.th-inv img,html.th-inv video,html.th-inv picture,html.th-inv .ts,html.th-inv [data-noinvert],html.th-inv .flag,html.th-inv .lg,html.th-inv .ski,html.th-inv .crest.k,html.th-inv iframe,html.th-inv [data-noinvert]{filter:invert(1) hue-rotate(180deg)}',
  /* content previews (like a resume or website preview) keep their real colours */
  'html.th-inv [data-noinvert] img,html.th-inv [data-noinvert] video{filter:none}',
  /* contrast for boxes and pills that would otherwise blend into the page */
  '.th-box{background-color:var(--th-tint)!important}',
  ':root{--th-tint:rgba(196,170,255,.085)}',
  ':root.th-lightbase{--th-tint:rgba(124,77,255,.07)}',
  /* brand reds keep their true colour in the light look */
  'html.th-inv .th-keep{filter:invert(1) hue-rotate(180deg)}',
  /* Liquid Glass option groups */
  '.lg-grp{position:relative!important;padding:5px!important;gap:4px!important;border-radius:26px!important;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03))!important;border:1px solid rgba(255,255,255,.16)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(0,0,0,.28),inset 0 0 18px rgba(255,255,255,.04),0 10px 28px rgba(8,0,30,.28)!important;-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%)}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b){position:relative;z-index:1;font-weight:700!important;background:transparent!important;border-color:transparent!important;box-shadow:none!important;border-radius:999px!important;transition:color .3s,background-color .2s,transform .15s}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(255,255,255,.07)!important}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):active{transform:scale(.97)}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b).lg-on{color:#fff!important;text-shadow:0 1px 2px rgba(20,0,50,.45)}',
  '.lg-th{position:absolute;z-index:0;pointer-events:none;border-radius:999px;opacity:0;box-sizing:border-box;background:linear-gradient(180deg,rgba(255,255,255,.28) 0%,rgba(255,255,255,.08) 50%,rgba(255,255,255,.14) 100%),color-mix(in srgb,var(--lg1,#7a55e0) 60%,transparent);border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(255,255,255,.25),inset 0 0 12px rgba(255,255,255,.10),0 8px 20px -6px var(--lgs,rgba(40,10,110,.6)),0 1px 2px rgba(0,0,0,.22);-webkit-backdrop-filter:blur(10px) saturate(190%) brightness(1.12);backdrop-filter:blur(10px) saturate(190%) brightness(1.12);transition:left .5s cubic-bezier(.3,1.35,.45,1),top .5s cubic-bezier(.3,1.35,.45,1),width .5s cubic-bezier(.3,1.35,.45,1),height .5s cubic-bezier(.3,1.35,.45,1),opacity .2s}',
  '.lg-th.lg-ok{opacity:1}.lg-th.lg-now{transition:none}',
  '.lg-th::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,0) 52%);pointer-events:none}',
  '.lg-th::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(120% 80% at 50% 130%,rgba(255,255,255,.24),rgba(255,255,255,0) 62%);pointer-events:none}',
  '.lg-grp.lg-multi{border-radius:22px!important}',
  '@media (max-width:560px){.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b){min-height:36px}}',
  '.lg-grp.lg-fit{width:fit-content!important;max-width:100%}',
  '@media (prefers-reduced-motion:reduce){.lg-th{transition:none}}',
  'html.th-inv .lg-th{filter:invert(1) hue-rotate(180deg)}',
  '.lg-txt-l>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#fff!important}.lg-txt-d>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#1a1030!important}',
  'html.th-inv .lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b).lg-on{color:#000!important;text-shadow:none}',
  'html[data-native-light].th-lightbase .lg-grp{background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(124,77,255,.06))!important;border-color:rgba(124,77,255,.20)!important;box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 rgba(124,77,255,.12),0 8px 22px rgba(124,77,255,.12)!important}',
  'html[data-native-light].th-lightbase .lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(124,77,255,.07)!important}',
  '.lg-grp>:has(>.xs){gap:0!important}#groups button small,#blist button small{text-transform:capitalize!important}.lg-grp>*>.xs{white-space:pre}@media(max-width:600px){.lg-grp>*>.xs{display:none!important}}html.th-app .lg-grp.lg-multi{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(108px,1fr))}html.th-app .lg-grp.lg-multi>:not(.lg-th):not(#lg_a):not(#lg_b){white-space:normal;text-align:center;justify-content:center;min-width:0}html.th-app input[type=checkbox]{-webkit-appearance:none;appearance:none;flex:none;width:20px!important;height:20px!important;min-width:20px;margin:0;border-radius:6px;border:2px solid color-mix(in srgb,currentColor 55%,transparent);background:transparent!important;display:inline-grid;place-content:center;cursor:pointer;vertical-align:middle}html.th-app input[type=checkbox]:checked{background:#7c4dff!important;border-color:#7c4dff}html.th-app input[type=checkbox]:checked::after{content:"";width:10px;height:6px;border-left:2.5px solid #fff;border-bottom:2.5px solid #fff;transform:translateY(-1px) rotate(-45deg)}html.th-app input[type=checkbox]:focus-visible{outline:2px solid #b18cff;outline-offset:2px}@media(max-width:520px){.two,.three{row-gap:0!important}}.seo-faq>summary{padding-left:var(--faq-pad,0)}',
   'html.th-app h1.th-h1{font-size:clamp(36px,4.4vw,64px)!important;line-height:1.05!important;letter-spacing:-.02em}html.th-app .th-lede{font-size:clamp(16px,1.35vw,19px)!important;line-height:1.55!important;font-weight:300!important}html.th-app a.th-back{font-size:16px!important;font-weight:500!important}html.th-app h2.th-h2{font-size:clamp(24px,2.4vw,34px)!important;line-height:1.15!important;font-weight:700!important}html.th-app h2.th-h2{color:#fff!important;-webkit-text-fill-color:#fff}html.th-app.th-lightbase h2.th-h2{color:inherit!important;-webkit-text-fill-color:currentColor}html.th-app h2.th-h2c{font-size:clamp(20px,1.6vw,22px)!important;line-height:1.2!important;font-weight:700!important}html.th-app h1.th-h1{margin-bottom:0!important}html.th-app .th-lede{margin-top:12px!important;margin-bottom:0!important}',
   '.th-cap,html.th-live select{text-transform:capitalize;font-weight:700!important}.th-cap.th-up{text-transform:uppercase}.th-cap small{text-transform:none;font-weight:400!important}h1.th-cap,h2.th-cap{font-weight:inherit!important}',
  '',
  'input[type=checkbox],input[type=radio]{accent-color:#7c4dff}',
  'input[type=date],input[type=time],input[type=datetime-local],input[type=month]{max-width:100%;min-width:0;box-sizing:border-box}',
  '@supports (-webkit-touch-callout:none){input[type=date],input[type=time],input[type=datetime-local],input[type=month]{-webkit-appearance:none;appearance:none;display:block;width:100%;text-align:left;min-height:44px}}',
  'html.th-live.th-inv .tw-w{color:#fff!important}html.th-live.th-inv .tw-s{color:rgb(214,204,242)!important}html.th-live.th-lightbase[data-theme=light] .tw-w{color:#000!important}html.th-live.th-lightbase[data-theme=light] .tw-s{color:rgb(51,41,79)!important}'+
  'html.th-live[data-theme=dark]:not(.th-inv) .tw-w{color:#fff!important}html.th-live[data-theme=dark]:not(.th-inv) .tw-s{color:rgba(255,255,255,.85)!important}html.th-live[data-theme=dark]:not(.th-inv) .tw-b,html.th-live[data-theme=dark]:not(.th-inv) h1.tw-b,html.th-live[data-theme=dark]:not(.th-inv) h2.tw-b,html.th-live[data-theme=dark]:not(.th-inv) h3.tw-b,html.th-live[data-theme=dark]:not(.th-inv) h4.tw-b{font-weight:700!important}html.th-live[data-theme=dark]:not(.th-inv) .tw-k{-webkit-text-stroke:.45px currentColor}html.th-live[data-theme=dark]:not(.th-inv):not(.th-app) .tag,html.th-live[data-theme=dark]:not(.th-inv):not(.th-app) .tag b,html.th-live[data-theme=dark]:not(.th-inv):not(.th-app) .badge,html.th-live[data-theme=dark]:not(.th-inv):not(.th-app) .filters button{-webkit-text-stroke:.55px currentColor}html.th-live[data-theme=dark]:not(.th-inv):not(.th-app) .brand b,html.th-live[data-theme=dark]:not(.th-inv):not(.th-app) .ehead h3{-webkit-text-stroke:.45px currentColor}',
  /* PILLS: Pearl drop glass (dark mode) */
  'html:not(.th-inv):not([data-theme=light]) body .lg-th.lg-th{background:linear-gradient(180deg,rgba(255,255,255,.86),rgba(252,250,255,.72) 45%,rgba(248,245,255,.74) 80%,rgba(255,255,255,.88))!important;border:1px solid rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(6px) saturate(140%) brightness(1.12)!important;backdrop-filter:blur(6px) saturate(140%) brightness(1.12)!important;box-shadow:inset 0 1.5px 0 -0.5px rgba(255,255,255,.95),inset 0 0 0 1.5px rgba(30,8,80,.28),inset 0 -9px 10px -7px rgba(255,255,255,.85),inset 7px 0 9px -7px rgba(255,255,255,.55),inset -5px 0 7px -5px rgba(255,255,255,.35),0 0 0 .5px rgba(255,255,255,.55),0 0 16px rgba(210,200,255,.35),0 8px 16px -8px rgba(0,0,0,.7)!important}html:not(.th-inv):not([data-theme=light]) body .lg-th.lg-th::before{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.98) 0%,rgba(255,255,255,.55) 40%,rgba(255,255,255,0) 100%) 12% 16%/34% 38% no-repeat!important}html:not(.th-inv):not([data-theme=light]) body .lg-th.lg-th::after{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.7) 0%,rgba(255,255,255,.25) 50%,rgba(255,255,255,0) 100%) 72% 118%/62% 70% no-repeat!important}html:not(.th-inv):not([data-theme=light]) body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b),html:not(.th-inv):not([data-theme=light]) body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b) *{color:#0d0718!important;-webkit-text-fill-color:#0d0718!important;text-shadow:0 1px 0 rgba(255,255,255,.5)!important}',
  /* PILLS: Pearl drop glass (light mode; th-inv pages re-invert the pill, so text is written white to show black) */
  'html.th-inv body .lg-th.lg-th,html.th-own[data-theme=light] body .lg-th.lg-th{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(252,250,255,.82) 45%,rgba(246,242,255,.84) 80%,rgba(255,255,255,.95))!important;border:1px solid rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(6px) saturate(150%)!important;backdrop-filter:blur(6px) saturate(150%)!important;box-shadow:inset 0 1.5px 0 -0.5px #fff,inset 0 0 0 1.5px rgba(70,35,140,.22),inset 0 -9px 10px -7px rgba(255,255,255,.95),inset 7px 0 9px -7px rgba(255,255,255,.7),0 0 0 .5px rgba(90,50,170,.35),0 7px 16px -7px rgba(60,20,130,.55),0 1px 2px rgba(40,10,90,.25)!important}html.th-inv body .lg-th.lg-th::before,html.th-own[data-theme=light] body .lg-th.lg-th::before{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.98) 0%,rgba(255,255,255,.55) 40%,rgba(255,255,255,0) 100%) 12% 16%/34% 38% no-repeat!important}html.th-inv body .lg-th.lg-th::after,html.th-own[data-theme=light] body .lg-th.lg-th::after{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.7) 0%,rgba(255,255,255,.25) 50%,rgba(255,255,255,0) 100%) 72% 118%/62% 70% no-repeat!important}html[data-native-light][data-theme=light] body .lg-th.lg-th{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(252,250,255,.82) 45%,rgba(246,242,255,.84) 80%,rgba(255,255,255,.95))!important;border:1px solid rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(6px) saturate(150%)!important;backdrop-filter:blur(6px) saturate(150%)!important;box-shadow:inset 0 1.5px 0 -0.5px #fff,inset 0 0 0 1.5px rgba(70,35,140,.22),inset 0 -9px 10px -7px rgba(255,255,255,.95),inset 7px 0 9px -7px rgba(255,255,255,.7),0 0 0 .5px rgba(90,50,170,.35),0 7px 16px -7px rgba(60,20,130,.55),0 1px 2px rgba(40,10,90,.25)!important}html[data-native-light][data-theme=light] body .lg-th.lg-th::before{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.98) 0%,rgba(255,255,255,.55) 40%,rgba(255,255,255,0) 100%) 12% 16%/34% 38% no-repeat!important}html[data-native-light][data-theme=light] body .lg-th.lg-th::after{background:radial-gradient(ellipse closest-side,rgba(255,255,255,.7) 0%,rgba(255,255,255,.25) 50%,rgba(255,255,255,0) 100%) 72% 118%/62% 70% no-repeat!important}html[data-native-light][data-theme=light] body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b),html[data-native-light][data-theme=light] body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b) *{color:#0d0718!important;-webkit-text-fill-color:#0d0718!important;text-shadow:none!important}html.th-inv body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b),html.th-inv body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b) *{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:none!important}',
  /* OWN-LIGHT pages: light look of the shared parts, written out */
  'html.th-own[data-theme=light]{--th-tint:rgba(88,62,147,.085)}html.th-own[data-theme=light].th-app input[type=checkbox]:checked{background:#b384ff!important;border-color:#b384ff}html.th-own[data-theme=light].th-app input[type=checkbox]:checked::after{border-left-color:#000;border-bottom-color:#000}',
  'html.th-own[data-theme=light] .tw-w{color:#000!important}html.th-own[data-theme=light] .tw-s{color:rgb(51,41,79)!important}html.th-app.th-own[data-theme=light] h2.th-h2{color:#000!important;-webkit-text-fill-color:#000}',
  'html.th-own[data-theme=light] .lg-grp{background:linear-gradient(180deg,rgba(0,0,0,.10),rgba(0,0,0,.03))!important;border-color:rgba(0,0,0,.16)!important;box-shadow:inset 0 1px 0 rgba(0,0,0,.28),inset 0 -1px 0 rgba(255,255,255,.28),inset 0 0 18px rgba(0,0,0,.04),0 10px 28px rgba(255,247,255,.28)!important;-webkit-backdrop-filter:invert(1) hue-rotate(180deg) blur(22px) saturate(170%) invert(1) hue-rotate(180deg);backdrop-filter:invert(1) hue-rotate(180deg) blur(22px) saturate(170%) invert(1) hue-rotate(180deg)}html.th-own[data-theme=light] .lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(0,0,0,.07)!important}',
  'html.th-own[data-theme=light] .lg-txt-l>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#000!important}html.th-own[data-theme=light] .lg-txt-d>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#f0e6ff!important}html.th-own[data-theme=light] body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b),html.th-own[data-theme=light] body .lg-grp>.lg-on.lg-on:not(.lg-th):not(#lg_a):not(#lg_b) *{color:#000!important;-webkit-text-fill-color:#000!important;text-shadow:none!important}',
  '.ts-slot{margin-left:auto!important}',
  '.ts-right{display:inline-flex;align-items:center;gap:12px}.ts-slot{display:inline-flex;align-items:center;margin-left:12px}'
  ].join('\n');
  var st=document.createElement('style');st.textContent=css;(document.head||root).appendChild(st);

  /* how does this page switch? */
  var usesScheme=false;
  function detect(){
    var txt='';for(var i=0;i<document.styleSheets.length;i++){try{var r=document.styleSheets[i].cssRules;for(var j=0;j<r.length;j++)txt+=r[j].cssText}catch(e){}}
    usesScheme=/light-dark\(/.test(txt);
    if(usesScheme)root.style.setProperty('color-scheme','dark','important');
    {
      var c=getComputedStyle(document.body).backgroundColor,m=(c.match(/[\d.]+/g)||[]).map(Number);
      if(m.length>3&&m[3]===0){c=getComputedStyle(root).backgroundColor;m=(c.match(/[\d.]+/g)||[]).map(Number)}
      var L=m.length?0.299*m[0]+0.587*m[1]+0.114*m[2]:255;
      root.setAttribute('data-base',L<128?'dark':'light');
    }
  }


  /* ---- LIGHT ENGINE: light mode without a page filter ----
     Pages are written once, dark. In light mode (html.th-inv) this builds one stylesheet that gives every colour the exact
     value the old invert+hue-rotate flip showed, so the light look stays the same. "Raw" parts keep their true colours with
     no distortion: images, logos, the theme switch, pills, .th-keep text (reds), and anything a page marks with
     filter:invert(1) hue-rotate(180deg) under html.th-inv. Until the sheet is ready the old flip is used, so nothing flashes.
     New apps need nothing extra. */
  var LMH=[[-.574,1.43,.144],[.426,.43,.144],[.426,1.43,-.856]],LMN={white:[255,255,255],black:[0,0,0]};
  function lmP(r,g,b){var v=[255-r,255-g,255-b],o=[];for(var i=0;i<3;i++){var x=LMH[i][0]*v[0]+LMH[i][1]*v[1]+LMH[i][2]*v[2];o.push(Math.max(0,Math.min(255,Math.round(x))))}return o}
  var LMRE=/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,\/]\s*([\d.]+%?))?\s*\)|\b(white|black)\b/g;
  function lmVal(v){return v.replace(LMRE,function(m,h,r,g,b,a,n){var c,al=null;
    if(h){if(h.length<5)h=h.split('').map(function(x){return x+x}).join('');c=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];if(h.length===8)al=+(parseInt(h.slice(6,8),16)/255).toFixed(3)}
    else if(n)c=LMN[n.toLowerCase()];
    else{c=[+r,+g,+b];if(a!=null)al=/%$/.test(a)?parseFloat(a)/100:+a}
    var o=lmP(c[0],c[1],c[2]);return al==null?'rgb('+o.join(',')+')':'rgba('+o.join(',')+','+al+')'})}
  var LMPROP=/color|shadow|^fill$|^stroke$|^background-image$|^--|^mask-image$|^border-image-source$|^(-webkit-)?backdrop-filter$|^filter$/;
  /* colour effects (saturate, brightness, contrast) inside a glass are run inside a flip pair, so they act exactly as they did on the flipped page */
  function lmFil(v){return 'invert(1) hue-rotate(180deg) '+v+' invert(1) hue-rotate(180deg)'}
  var LMPSE=/::?(before|after|placeholder|selection|marker|first-line|first-letter|backdrop|-webkit-[\w-]+|-moz-[\w-]+)/i;
  /* the colour part of a shorthand like '1px solid var(--line)' */
  function lmTok(v){var m=v.match(/var\((?:[^()]|\([^()]*\))*\)|#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(transparent|currentcolor|white|black)\b/i);return m?m[0]:''}
  function lmShort(p){var m=p.match(/^border-(top|right|bottom|left)-color$/);if(m)return['border-'+m[1],'border-color','border'];if(/^background-/.test(p))return['background'];if(p==='outline-color')return['outline'];if(/^text-decoration-color$/.test(p))return['text-decoration'];if(/^column-rule-color$/.test(p))return['column-rule'];if(/^-webkit-text-stroke-color$/.test(p))return['-webkit-text-stroke'];return[]}
  var lmEl=null,lmKey='',lmRaw='.th-keep',lmBusy=false;
  var lmSplit=function(t){return t.split(/,(?![^(]*\))/).map(function(x){return x.trim()}).filter(Boolean)};
  /* walk rules into a tree: {g:'@media x', k:[...]} groups, {s,d} mapped rules, {p} raw rules */
  function lmWalk(list,raw){var out=[];for(var i=0;i<list.length;i++){var r=list[i];
    if(r.cssRules&&!r.selectorText){var cond=r.conditionText||(r.media&&r.media.mediaText);if(cond==null)continue;var k=lmWalk(r.cssRules,raw);if(k.length)out.push({g:(/Supports/.test(r.constructor&&r.constructor.name)?'@supports ':'@media ')+cond,k:k});continue}
    if(!r.style||!r.selectorText)continue;var st=r.style,f=st.getPropertyValue('filter'),j,p,d='';
    if(/invert\(1\)/.test(f)&&/hue-rotate\(180deg\)/.test(f)&&/th-inv/.test(r.selectorText)&&!/^(html\.th-inv|:root\.th-inv)$/.test(r.selectorText.trim())){
      for(j=0;j<st.length;j++){p=st[j];if(LMPROP.test(p))d+=p+':'+st.getPropertyValue(p)+(st.getPropertyPriority(p)?'!important':'')+';'}
      lmSplit(r.selectorText).forEach(function(x){if(/^(html\.th-inv|:root\.th-inv|html)$/.test(x))return;var m=x.search(LMPSE);if(m<0)raw.push(x);out.push({p:(m<0?x+':not(#lm_z)':x.slice(0,m)+':not(#lm_z)'+x.slice(m))+'{filter:none!important;'+d+'}'})});continue}
    var sh={};for(j=0;j<st.length;j++){p=st[j];if(!LMPROP.test(p))continue;var v=st.getPropertyValue(p);
      /* a shorthand written with var() hides its longhands: copy that shorthand as written instead */
      if(v===''){var cands=lmShort(p);for(var q=0;q<cands.length;q++){var c=cands[q],sv=st.getPropertyValue(c);if(!sv)continue;
        /* only ever set colours: a copied border/outline shorthand would also reset widths */
        var ov=c==='border-color'||c==='background'?sv:lmTok(sv);if(ov&&!sh[p]){sh[p]=1;d+=(c==='border-color'||c==='background'?c:p)+':'+lmVal(ov)+(st.getPropertyPriority(c)?'!important':'')+';'}break}continue}
      if(/image/.test(p))v=v.replace(/\binitial\b/g,'none');if(/filter$/.test(p)){if(!/saturate|brightness|contrast|sepia|grayscale|hue-rotate/.test(v)||/invert\(/.test(v))continue;d+=p+':'+lmFil(v)+(st.getPropertyPriority(p)?'!important':'')+';';continue}d+=p+':'+lmVal(v)+(st.getPropertyPriority(p)?'!important':'')+';'}
    if(d)out.push({s:r.selectorText,d:d});
    if(/^(:root|html)(\.[\w-]+|:not\([^)]*\)|\[[^\]]*\])*$/.test(r.selectorText.trim()))for(j=0;j<st.length;j++){p=st[j];if(/^--/.test(p))lmVars[p]=st.getPropertyValue(p)}}return out}
  var lmVars={};
  function lmBuild(){var sh=document.styleSheets,tree=[],raw=['.th-keep'];lmVars={};
    for(var i=0;i<sh.length;i++){var o=sh[i].ownerNode;if(o&&o.id==='th-lm')continue;var rl;try{rl=sh[i].cssRules}catch(e){continue}if(rl)tree=tree.concat(lmWalk(rl,raw))}
    raw=raw.filter(function(x,i){return raw.indexOf(x)===i});lmRaw=raw.join(',');
    var ex=':not(:is('+lmRaw+')):not(:is('+lmRaw+') *)';
    var fix=function(sel){return lmSplit(sel).map(function(x){var m=x.search(LMPSE);return m<0?x+ex:x.slice(0,m)+ex+x.slice(m)}).join(',')};
    var ser=function(a){return a.map(function(r){return r.g?r.g+'{'+ser(r.k)+'}':r.p?r.p:fix(r.s)+'{'+r.d+'}'}).join('')};
    /* raw rules go last so their true colours win over the mapped copies */
    var rawOnly=function(a){return a.map(function(r){return r.g?(function(x){return x?r.g+'{'+x+'}':''})(rawOnly(r.k)):r.p||''}).join('')};
    var mapOnly=function(a){return a.map(function(r){return r.g?(function(x){return x?r.g+'{'+x+'}':''})(mapOnly(r.k)):r.s?fix(r.s)+'{'+r.d+'}':''}).join('')};
    /* raw parts read shared colours (var(--x)) in their true, unconverted form */
    var vs='';for(var k in lmVars)vs+=k+':'+lmVars[k]+';';
    return mapOnly(tree)+'html.th-inv.th-lm{filter:none!important}'+(vs?':is('+lmRaw+'){'+vs+'}':'')+rawOnly(tree)}
  /* colours written inside style="" and SVG fill/stroke attributes */
  function lmInline(on){var all=document.querySelectorAll('[style],svg [fill],svg [stroke],svg [stop-color]');lmBusy=true;
    for(var i=0;i<all.length;i++){var e=all[i];if(e===lmEl)continue;var rw=on&&e.closest(lmRaw);
      ['style','fill','stroke','stop-color'].forEach(function(a){if(!e.hasAttribute(a))return;var k='__lm_'+a,cur=e.getAttribute(a);
        if(e[k]==null||cur!==e[k+'m'])e[k]=cur;var w=on&&!rw?lmVal(e[k]):e[k];if(cur!==w)e.setAttribute(a,w);e[k+'m']=w})}
    lmBusy=false}
  function lm(){var on=root.classList.contains('th-inv');if(!document.head)return;
    if(on){var key=document.styleSheets.length+':'+[].map.call(document.querySelectorAll('style:not(#th-lm)'),function(x){return x.textContent.length}).join('.');
      if(key!==lmKey){lmKey=key;if(!lmEl){lmEl=document.createElement('style');lmEl.id='th-lm'}lmEl.textContent=lmBuild()}}
    if(lmEl){if(document.head.lastElementChild!==lmEl)document.head.appendChild(lmEl);lmEl.media=on?'all':'not all'}
    root.classList.toggle('th-lm',on&&!!lmEl);lmInline(on)}
  /* read true (dark) colours, e.g. to find reds, with the light sheet switched off for a moment */
  /* colour fades are paused so the switch is instant and readings are not caught mid-fade */
  function lmNT(fn){var had=root.classList.contains('th-nt');root.classList.add('th-nt');try{fn()}finally{if(!had){getComputedStyle(root).color;void document.body&&document.body.offsetHeight;root.classList.remove('th-nt')}}}
  function lmOff(fn){lmNT(function(){var was=lmEl&&lmEl.media;if(lmEl)lmEl.media='not all';var c=root.classList.contains('th-lm');root.classList.remove('th-lm');
    lmInline(false);getComputedStyle(root).color;try{fn()}finally{if(lmEl)lmEl.media=was;if(c){root.classList.add('th-lm');lmInline(true)}}})}
  function darkView(fn){if(root.classList.contains('th-own')&&root.getAttribute('data-theme')==='light'){lmNT(function(){root.setAttribute('data-theme','dark');getComputedStyle(root).color;try{fn()}finally{root.setAttribute('data-theme','light')}})}else if(root.classList.contains('th-lm'))lmOff(fn);else fn()}
  var btns=[];
  function apply(m){
    if(root.hasAttribute('data-own-light')){root.classList.remove('th-inv');root.classList.add('th-own');root.setAttribute('data-theme',m);btns.forEach(function(b){b.setAttribute('aria-checked',m==='light')});return}
    if(root.hasAttribute('data-native-light')){root.classList.remove('th-inv');root.classList.toggle('th-lightbase',m==='light');root.setAttribute('data-theme',m);btns.forEach(function(b){b.setAttribute('aria-checked',m==='light')});return}
    var base=root.getAttribute('data-base')||'dark';root.classList.toggle('th-inv',m!==base);root.classList.toggle('th-lightbase',base==='light');
    root.setAttribute('data-theme',m);
    lmNT(function(){if(root.classList.contains('th-inv'))lmOff(keep);lm()});
    btns.forEach(function(b){b.setAttribute('aria-checked',m==='light');b.setAttribute('aria-label','Theme: '+(m==='light'?'Light':'Dark')+'. Click to switch')});
  }
  function make(){
    var b=document.createElement('button');b.type='button';b.className='ts';b.setAttribute('role','switch');
    b.innerHTML='<span class="ts-k"></span><em>☾</em><em>☀</em>';
    b.addEventListener('click',function(){var m=root.getAttribute('data-theme')==='light'?'dark':'light';save(m);apply(m);tint();setTimeout(tw,600)});
    btns.push(b);return b;
  }

  function isRed(m){if(m.length<3)return false;var r=m[0]/255,g=m[1]/255,b=m[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<.25)return false;var l=(mx+mn)/2,sat=d/(1-Math.abs(2*l-1));if(sat<.5)return false;var h=mx===r?60*(((g-b)/d)%6):mx===g?60*((b-r)/d+2):60*((r-g)/d+4);if(h<0)h+=360;return h<=25||h>=335}
  /* keep brand reds (logos in text, warning colours) true in the inverted light look */
  function keep(){var all=document.body.getElementsByTagName('*');for(var i=0;i<all.length;i++)keepOne(all[i])}
  function keepOne(e){
    {if(e.classList.contains('th-keep')||e.closest('.th-keep,.ts,img,svg,canvas'))return;
      var own=false;for(var c=e.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break}
      if(!own)return;var s=getComputedStyle(e);if(s.webkitBackgroundClip==='text'||s.backgroundClip==='text'){var cs=s.backgroundImage.match(/rgba?\([^)]*\)/g)||[],red=cs.length>0;for(var k=0;k<cs.length;k++){if(!isRed((cs[k].match(/[\d.]+/g)||[]).map(Number))){red=false;break}}if(red)e.classList.add('th-keep');return}var m=(s.color.match(/[\d.]+/g)||[]).map(Number);if(m.length<3)return;
      var r=m[0]/255,g=m[1]/255,b=m[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2,sat=d===0?0:d/(1-Math.abs(2*l-1));if(sat<.5||d<.25)return;
      var h=0;if(mx===r)h=60*(((g-b)/d)%6);else if(mx===g)h=60*((b-r)/d+2);else h=60*((r-g)/d+4);if(h<0)h+=360;
      if(h<=25||h>=335){var bg=(s.backgroundColor.match(/[\d.]+/g)||[]).map(Number);if(bg.length>3&&bg[3]===0||bg.length===0)e.classList.add('th-keep')}}
  }
  /* tint boxes/pills whose fill is almost invisible */
  function tintOne(e){if(e.classList.contains('th-box')||e.closest('.ts'))return;
    var s=getComputedStyle(e),rad=parseFloat(s.borderTopLeftRadius)||0;if(rad<8)return;
    var bw=parseFloat(s.borderTopWidth)||0,bg=(s.backgroundColor.match(/[\d.]+/g)||[]).map(Number),a=bg.length>3?bg[3]:(bg.length?1:0);
    if(s.backgroundImage!=='none')return;
    var w=e.offsetWidth,h=e.offsetHeight;if(w<24||h<14)return;
    if((bw>0&&a<0.06)){e.classList.add('th-box')}}
  var busy=false;
  function tint(){
    if(busy)return;busy=true;
    requestAnimationFrame(function(){
      var all=document.body.getElementsByTagName('*');
      for(var i=0;i<all.length;i++)tintOne(all[i]);
      busy=false;
    });
  }


  /* Liquid Glass: every single-choice option group gets a glossy pill that slides to the chosen option */
  var isOn=function(c){return c.getAttribute('aria-pressed')==='true'||c.getAttribute('aria-selected')==='true'||c.getAttribute('aria-checked')==='true'||/(^|\s)(on|active|sel|selected)(\s|$)/.test(c.className)||c.getAttribute('aria-current')==='page'};
  var opt=function(c){return c.tagName==='BUTTON'||c.getAttribute('role')==='tab'||c.getAttribute('role')==='radio'||(c.tagName==='A'&&c.hasAttribute('href'))};
  var groups=[],ro=window.ResizeObserver?new ResizeObserver(function(){place()}):null;

  function rgb(c){return (c.match(/[\d.]+/g)||[]).map(Number)}
  function lum(m){return 0.299*m[0]+0.587*m[1]+0.114*m[2]}
  /* make sure unchosen options stay readable on whatever card the group sits on */
  function fixText(g,k){
    var off=null;for(var i=0;i<k.length;i++)if(!isOn(k[i])){off=k[i];break}if(!off)return;
    var bg=null;for(var a=g;a&&a.nodeType===1;a=a.parentElement){var st=getComputedStyle(a),m=rgb(st.backgroundColor);if(m.length>=3&&(m.length<4||m[3]>.5)){bg=m;break}var gi=st.backgroundImage.match(/rgba?\([^)]*\)/);if(gi){var gm=rgb(gi[0]);if(gm.length<4||gm[3]>.5){bg=gm;break}}}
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
      var app=document.documentElement.classList.contains('th-app'),had=g.classList.contains('lg-multi');if(had)g.classList.remove('lg-multi');var mu=g.offsetHeight>cur.offsetHeight*1.7;if(mu)g.classList.add('lg-multi');
      if(!g.classList.contains('lg-fit')&&getComputedStyle(g).display.indexOf('flex')>=0&&!mu){var sum=0,n=0;for(var c2=g.firstElementChild;c2;c2=c2.nextElementSibling){if(c2!==t&&opt(c2)){sum+=c2.offsetWidth;n++}}if(sum+n*4+12<g.clientWidth*.7)g.classList.add('lg-fit')}
      var ch=cur.offsetHeight,cw=cur.offsetWidth,one=true,L=1e9,R=-1e9,T=1e9,B=-1e9;try{var rg=document.createRange();rg.selectNodeContents(cur);var rs=rg.getClientRects(),tops=[];for(var q=0;q<rs.length;q++){var rq=rs[q];if(rq.width<1||rq.height<1)continue;var tp=Math.round((rq.top+rq.bottom)/2);if(!tops.some(function(v){return Math.abs(v-tp)<6}))tops.push(tp);L=Math.min(L,rq.left);R=Math.max(R,rq.right);T=Math.min(T,rq.top);B=Math.max(B,rq.bottom)}one=tops.length<=1}catch(e){}var SL=28,PX=10,gr=g.getBoundingClientRect(),ox=gr.left+g.clientLeft,oy=gr.top+g.clientTop,tl,tt,tw,th;if(R>L&&B>T){var cx=(L+R)/2-ox,cy=(T+B)/2-oy;th=one?Math.min(SL,Math.max(ch,SL)):Math.min(ch,(B-T)+12);tw=Math.max((R-L)+PX*2,SL);var hm=Math.min(cx-3,g.clientWidth-3-cx);if(hm>0&&tw/2>hm)tw=Math.max(hm*2,(R-L)+8);tl=cx-tw/2;tt=cy-th/2}else{th=ch;tw=cw;tl=cur.offsetLeft;tt=cur.offsetTop}t.style.left=tl+'px';t.style.top=tt+'px';t.style.width=tw+'px';t.style.height=th+'px';
      if(!t.classList.contains('lg-ok')){t.classList.add('lg-ok');(function(x){requestAnimationFrame(function(){requestAnimationFrame(function(){x.classList.remove('lg-now')})})})(t)}}
  }
  var lgBusy=false;function glass(){if(lgBusy)return;lgBusy=true;requestAnimationFrame(function(){lgBusy=false;find();place()})}

  /* live pages only: short labels, headings, filters, tags and buttons are bold with every word capitalised. Sentences are left alone */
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
  /* dark mode only: light neutral text -> white / almost white, headings bold */
  var twBusy=false,NATIVE=root.hasAttribute('data-native-light');
  /* one text colour per role on every live page, both modes: headings bright (white / black), paragraphs and intro lines soft
     (85% white / #332950). Coloured text (brand reds, gold, green, links) is left alone. Colours are read in their dark form */
  function tw(){if(!LIVE||twBusy||root.hasAttribute('data-own-text'))return;twBusy=true;requestAnimationFrame(function(){twBusy=false;
    darkView(twScan)})}
  function twScan(){
    var lb=root.classList.contains('th-lightbase')&&root.getAttribute('data-theme')==='light';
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
  var txq=[],txBusy=false;
  function init(){
    if(location.pathname!=='/'&&location.pathname!=='/index.html')document.documentElement.classList.add('th-app');
    if(document.documentElement.classList.contains('th-app')&&/^\/(tara|compoundly|red-flag-detector|health-policy-ka-sach|resume-to-website|ask-noor|food-by-mood)\//.test(location.pathname)){var mk=function(){var h=document.querySelector('h1');if(h&&!h.closest('.card,.box,[class*=result]')){h.classList.add('th-h1');var n=h.nextElementSibling;if(n&&n.tagName==='P')n.classList.add('th-lede')}[].forEach.call(document.querySelectorAll('a'),function(a){if(/^\s*(←\s*)?(All My Projects|More Apps By Atif)\s*$/.test(a.textContent)&&!/^\/red-flag-detector\//.test(location.pathname))a.classList.add('th-back')});if(!/^\/tara\//.test(location.pathname))[].forEach.call(document.querySelectorAll('main h2,section h2,body>div h2'),function(e){if(!e.closest('.card,.box,details,footer'))e.classList.add('th-h2')});[].forEach.call(document.querySelectorAll('h2'),function(e){if(e.classList.contains('th-h2')||e.closest('details,footer'))return;if(parseFloat(getComputedStyle(e).fontSize)>=23)e.classList.add('th-h2c')})};mk();var gap=function(){var h=document.querySelector('h1.th-h1');if(!h)return;var af=document.querySelector('.th-lede')||h,nx=af.nextElementSibling;while(nx&&!nx.offsetHeight)nx=nx.nextElementSibling;if(!nx){var q=af.parentElement;while(q&&q!==document.body&&!(q.nextElementSibling&&q.nextElementSibling.offsetHeight))q=q.parentElement;nx=q&&q!==document.body?q.nextElementSibling:null}if(!nx||nx.dataset.thg)return;var t=innerWidth<=980?20:24,g=nx.getBoundingClientRect().top-af.getBoundingClientRect().bottom;if(g<-2||g>60)return;nx.dataset.thg=1;nx.style.setProperty('margin-top',(parseFloat(getComputedStyle(nx).marginTop)+t-g)+'px','important')};setTimeout(gap,900);setTimeout(mk,800)}
    setTimeout(function(){var d=document.querySelector('.seo-faq');if(!d)return;var sm=d.querySelector('summary'),h=document.querySelector('h1');if(!sm||!h)return;var dx=h.getBoundingClientRect().left-sm.getBoundingClientRect().left;if(dx>4&&dx<60)d.style.setProperty('--faq-pad',dx+'px')},400);
    detect();
    var slot=document.getElementById('themeSlot');
    if(!slot){var back=document.querySelector('a[href*="#projects"],a[href="../"]');var bar=back&&back.parentElement;
      if(bar&&getComputedStyle(bar).display==='flex'){slot=document.createElement('span');slot.className='ts-slot';
        if(getComputedStyle(bar).justifyContent==='space-between'&&bar.children.length>1){var last=bar.lastElementChild,w=document.createElement('span');w.className='ts-right';bar.insertBefore(w,last);w.appendChild(last);w.appendChild(slot);slot.style.marginLeft='0'}
        else if(bar.children.length===1){bar.style.justifyContent='space-between';bar.appendChild(slot)}
        else bar.appendChild(slot)}}
    if(slot){slot.appendChild(make());
      /* if the header is too tight on a phone, let the switch drop to its own line instead of pushing past the screen edge */
      var fit=function(){if(innerWidth<200||innerHeight<100)return;var bar2=slot.closest('.ts-right')?slot.closest('.ts-right').parentElement:slot.parentElement;if(!bar2)return;
        if(slot.getBoundingClientRect().right>document.documentElement.clientWidth-2||bar2.scrollWidth>bar2.clientWidth+1){bar2.style.flexWrap='wrap';bar2.style.rowGap='8px'}};
      fit();addEventListener('resize',fit);addEventListener('load',fit)}
    else{var f=make();f.classList.add('ts-float');document.body.appendChild(f)}
    apply(get());tint();glass();cap();tw();addEventListener('load',glass);addEventListener('resize',glass);
    try{new MutationObserver(function(ms){var el=false,pill=false;for(var i=0;i<ms.length&&!el;i++){var mm=ms[i],n=mm.addedNodes,r=mm.removedNodes,j;for(j=0;j<n.length;j++)if(n[j].nodeType===1){el=true;break}if(!el)for(j=0;j<r.length;j++)if(r[j].nodeType===1){el=true;break}if(!el&&!pill){var tg=mm.target.nodeType===1?mm.target:mm.target.parentElement;if(tg&&tg.closest&&tg.closest('.lg-grp,button,[role=tab],[role=radio],a[href]'))pill=true}}if(el){tint();glass();cap();tw();if(root.classList.contains('th-inv')){lmOff(keep);lm()}return}for(var x=0;x<ms.length;x++){var tg=ms[x].target.nodeType===1?ms[x].target:ms[x].target.parentElement;if(tg&&tg.closest)txq.push(tg)}if(!txBusy&&txq.length){txBusy=true;requestAnimationFrame(function(){txBusy=false;var q=txq;txq=[];var inv=root.classList.contains('th-inv'),seen=[];for(var x=0;x<q.length;x++){var tg=q[x];if(seen.indexOf(tg)>=0||!tg.isConnected)continue;seen.push(tg);for(var an=tg;an&&an!==document.body;an=an.parentElement)tintOne(an);if(inv&&!root.classList.contains('th-lm')){keepOne(tg);var ds=tg.getElementsByTagName('*');for(var y=0;y<ds.length;y++)keepOne(ds[y])}}})}if(pill)glass()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
    /* colours an app writes while running (style="", SVG fill/stroke) get their light value too */
    try{var lmQ=[],lmQB=false;new MutationObserver(function(ms){if(lmBusy||!root.classList.contains('th-lm'))return;for(var i=0;i<ms.length;i++)lmQ.push(ms[i].target);if(lmQB)return;lmQB=true;requestAnimationFrame(function(){lmQB=false;var q=lmQ;lmQ=[];lmBusy=true;q.forEach(function(e){if(!e.isConnected)return;var rw=e.closest(lmRaw);['style','fill','stroke','stop-color'].forEach(function(a){if(!e.hasAttribute(a))return;var k='__lm_'+a,cur=e.getAttribute(a);if(cur===e[k+'m'])return;e[k]=cur;var w=rw?cur:lmVal(cur);if(w!==cur)e.setAttribute(a,w);e[k+'m']=w})});lmBusy=false})}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['style','fill','stroke','stop-color']})}catch(e){}
    addEventListener('load',function(){if(root.classList.contains('th-inv'))lm()});
    try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var mm=ms[i],t=mm.target;if(mm.attributeName!=='class'){glass();return}if(t.classList.contains('lg-th')||t.classList.contains('lg-grp'))continue;if(opt(t)){var o=mm.oldValue||'',ow=/(^|\s)(on|active|sel|selected)(\s|$)/.test(o),nw=/(^|\s)(on|active|sel|selected)(\s|$)/.test(t.className);if(ow!==nw){glass();return}}}}).observe(document.body,{attributes:true,subtree:true,attributeOldValue:true,attributeFilter:['aria-pressed','aria-selected','aria-checked','class']})}catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
