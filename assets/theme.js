/* Shared light/dark theme switch for iamatifayub.github.io and every app.
   One choice (localStorage "theme") is shared across the whole site. */
(function(){
  var KEY='theme',root=document.documentElement;
  function get(){try{return localStorage.getItem(KEY)||'dark'}catch(e){return 'dark'}}
  function save(m){try{localStorage.setItem(KEY,m)}catch(e){}}

  var css=[
  '.ts{position:relative;display:inline-flex;align-items:center;justify-content:space-between;width:58px;height:28px;padding:0 8px;box-sizing:border-box;border-radius:99px;cursor:pointer;font:15px/1 system-ui,sans-serif;flex:none;vertical-align:middle;transition:background .25s,border-color .25s}',
  '.ts em{font-style:normal;position:relative;z-index:1;line-height:1}',
  '.ts .ts-k{position:absolute;top:2px;left:3px;width:22px;height:22px;border-radius:50%;transition:transform .25s,background .25s}',
  '.ts[aria-checked=true] .ts-k{transform:translateX(28px)}',
  '.ts[aria-checked=false]{background:#1d0b44;border:1px solid #5b3fb5;color:#fff}',
  '.ts[aria-checked=false] .ts-k{background:#7c4dff}',
  '.ts[aria-checked=true]{background:#fff;border:1px solid #cdbdf0;color:#2b1060}',
  '.ts[aria-checked=true] .ts-k{background:#ffd76a}',
  '.ts-float{position:fixed;right:16px;bottom:16px;z-index:9999;box-shadow:0 6px 20px rgba(0,0,0,.35)}',
  /* light look for dark-only pages: a lighter twin of the dark design */
  'html.th-inv{filter:invert(1) hue-rotate(180deg);background:#0b011b}',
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
  '.lg-grp{position:relative!important;padding:4px!important;gap:4px!important;border-radius:999px!important;background:rgba(255,255,255,.055)!important;border:1px solid rgba(220,203,255,.2)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 24px rgba(0,0,0,.18)!important;-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4)}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b){position:relative;z-index:1;background:transparent!important;border-color:transparent!important;box-shadow:none!important;border-radius:999px!important;transition:color .3s,background-color .2s}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(255,255,255,.07)!important}',
  '.lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b).lg-on{color:#fff!important}',
  '.lg-th{position:absolute;z-index:0;pointer-events:none;border-radius:999px;opacity:0;background:linear-gradient(180deg,var(--lg1,#5b37b8),var(--lg2,#34197a));border:1px solid rgba(255,255,255,.16);box-sizing:border-box;box-shadow:0 4px 14px var(--lgs,rgba(36,10,96,.55)),inset 0 1px 0 rgba(255,255,255,.28);transition:left .45s cubic-bezier(.3,1.35,.5,1),top .45s cubic-bezier(.3,1.35,.5,1),width .45s cubic-bezier(.3,1.35,.5,1),height .45s cubic-bezier(.3,1.35,.5,1),opacity .2s}',
  '.lg-th.lg-ok{opacity:1}.lg-th.lg-now{transition:none}',
  '.lg-th::after{content:"";position:absolute;left:12%;right:12%;top:1px;height:45%;border-radius:999px;background:linear-gradient(rgba(255,255,255,.2),rgba(255,255,255,0))}',
  '.lg-grp.lg-multi{border-radius:26px!important}',
  '@media (prefers-reduced-motion:reduce){.lg-th{transition:none}}',
  'html.th-inv .lg-th{filter:invert(1) hue-rotate(180deg)}',
  '.lg-txt-l>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#fff!important}.lg-txt-d>:not(.lg-th):not(#lg_a):not(#lg_b):not(.lg-on){color:#1a1030!important}',
  'html.th-inv .lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b).lg-on{color:#000!important}',
  'html[data-native-light].th-lightbase .lg-grp{background:rgba(124,77,255,.07)!important;border-color:rgba(124,77,255,.22)!important;box-shadow:inset 0 1px 0 #fff,0 6px 18px rgba(124,77,255,.1)!important}',
  'html[data-native-light].th-lightbase .lg-grp>:not(.lg-th):not(#lg_a):not(#lg_b):hover:not(.lg-on){background:rgba(124,77,255,.07)!important}'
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

  var btns=[];
  function apply(m){
    if(root.hasAttribute('data-native-light')){root.classList.remove('th-inv');root.classList.toggle('th-lightbase',m==='light');root.setAttribute('data-theme',m);btns.forEach(function(b){b.setAttribute('aria-checked',m==='light')});return}
    var base=root.getAttribute('data-base')||'dark';root.classList.toggle('th-inv',m!==base);root.classList.toggle('th-lightbase',base==='light');
    root.setAttribute('data-theme',m);
    if(root.classList.contains('th-inv'))keep();
    btns.forEach(function(b){b.setAttribute('aria-checked',m==='light');b.setAttribute('aria-label','Theme: '+(m==='light'?'Light':'Dark')+'. Click to switch')});
  }
  function make(){
    var b=document.createElement('button');b.type='button';b.className='ts';b.setAttribute('role','switch');
    b.innerHTML='<span class="ts-k"></span><em>☾</em><em>☀</em>';
    b.addEventListener('click',function(){var m=root.getAttribute('data-theme')==='light'?'dark':'light';save(m);apply(m);tint()});
    btns.push(b);return b;
  }

  function isRed(m){if(m.length<3)return false;var r=m[0]/255,g=m[1]/255,b=m[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<.25)return false;var l=(mx+mn)/2,sat=d/(1-Math.abs(2*l-1));if(sat<.5)return false;var h=mx===r?60*(((g-b)/d)%6):mx===g?60*((b-r)/d+2):60*((r-g)/d+4);if(h<0)h+=360;return h<=25||h>=335}
  /* keep brand reds (logos in text, warning colours) true in the inverted light look */
  function keep(){
    var all=document.body.getElementsByTagName('*');
    for(var i=0;i<all.length;i++){var e=all[i];if(e.classList.contains('th-keep')||e.closest('.th-keep,.ts,img,svg,canvas'))continue;
      var own=false;for(var c=e.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break}
      if(!own)continue;var s=getComputedStyle(e);if(s.webkitBackgroundClip==='text'||s.backgroundClip==='text'){var cs=s.backgroundImage.match(/rgba?\([^)]*\)/g)||[],red=cs.length>0;for(var k=0;k<cs.length;k++){if(!isRed((cs[k].match(/[\d.]+/g)||[]).map(Number))){red=false;break}}if(red)e.classList.add('th-keep');continue}var m=(s.color.match(/[\d.]+/g)||[]).map(Number);if(m.length<3)continue;
      var r=m[0]/255,g=m[1]/255,b=m[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2,sat=d===0?0:d/(1-Math.abs(2*l-1));if(sat<.5||d<.25)continue;
      var h=0;if(mx===r)h=60*(((g-b)/d)%6);else if(mx===g)h=60*((b-r)/d+2);else h=60*((r-g)/d+4);if(h<0)h+=360;
      if(h<=25||h>=335){var bg=(s.backgroundColor.match(/[\d.]+/g)||[]).map(Number);if(bg.length>3&&bg[3]===0||bg.length===0)e.classList.add('th-keep')}}
  }
  /* tint boxes/pills whose fill is almost invisible */
  var busy=false;
  function tint(){
    if(busy)return;busy=true;
    requestAnimationFrame(function(){
      var all=document.body.getElementsByTagName('*');
      for(var i=0;i<all.length;i++){var e=all[i];if(e.classList.contains('th-box')||e.closest('.ts'))continue;
        var s=getComputedStyle(e),rad=parseFloat(s.borderTopLeftRadius)||0;if(rad<8)continue;
        var bw=parseFloat(s.borderTopWidth)||0,bg=(s.backgroundColor.match(/[\d.]+/g)||[]).map(Number),a=bg.length>3?bg[3]:(bg.length?1:0);
        if(s.backgroundImage!=='none')continue;
        var w=e.offsetWidth,h=e.offsetHeight;if(w<24||h<14)continue;
        if((bw>0&&a<0.06)){e.classList.add('th-box')}}
      busy=false;
    });
  }


  /* Liquid Glass: every single-choice option group gets a glossy pill that slides to the chosen option */
  var isOn=function(c){return c.getAttribute('aria-pressed')==='true'||c.getAttribute('aria-selected')==='true'||c.getAttribute('aria-checked')==='true'||/(^|\s)(on|active|sel|selected)(\s|$)/.test(c.className)};
  var opt=function(c){return c.tagName==='BUTTON'||c.getAttribute('role')==='tab'||c.getAttribute('role')==='radio'};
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
    for(var i=0;i<all.length;i++){var e=all[i];if(e.classList.contains('lg-grp')||e.closest('.ts')||e.classList.contains('in'))continue;
      var k=[],on=0;for(var c=e.firstElementChild;c;c=c.nextElementSibling)if(opt(c)){k.push(c);if(isOn(c))on++}
      if(k.length<2||on!==1)continue;
      var txt=true;for(var j=0;j<k.length;j++)if(!k[j].textContent.trim()){txt=false;break}if(!txt)continue;
      e.classList.add('lg-grp');fixText(e,k);var t=document.createElement('span');t.className='lg-th lg-now';t.setAttribute('aria-hidden','true');e.appendChild(t);groups.push(e);if(ro)ro.observe(e)}
  }
  function place(){
    for(var i=0;i<groups.length;i++){var g=groups[i],t=g.querySelector(':scope>.lg-th'),cur=null;if(!t)continue;
      for(var c=g.firstElementChild;c;c=c.nextElementSibling){if(c===t||!opt(c))continue;var o=isOn(c);if(o)cur=c;if(o!==c.classList.contains('lg-on'))c.classList.toggle('lg-on',o)}
      if(!cur||!cur.offsetWidth){t.classList.remove('lg-ok');continue}
      var mu=g.offsetHeight>cur.offsetHeight*1.7;if(mu!==g.classList.contains('lg-multi'))g.classList.toggle('lg-multi',mu);
      t.style.left=cur.offsetLeft+'px';t.style.top=cur.offsetTop+'px';t.style.width=cur.offsetWidth+'px';t.style.height=cur.offsetHeight+'px';
      if(!t.classList.contains('lg-ok')){t.classList.add('lg-ok');(function(x){requestAnimationFrame(function(){requestAnimationFrame(function(){x.classList.remove('lg-now')})})})(t)}}
  }
  var lgBusy=false;function glass(){if(lgBusy)return;lgBusy=true;requestAnimationFrame(function(){lgBusy=false;find();place()})}
  function init(){
    detect();
    var slot=document.getElementById('themeSlot');
    if(slot)slot.appendChild(make());else{var f=make();f.classList.add('ts-float');document.body.appendChild(f)}
    apply(get());tint();glass();addEventListener('load',glass);addEventListener('resize',glass);
    try{new MutationObserver(function(){tint();glass();if(root.classList.contains('th-inv'))keep()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
    try{new MutationObserver(function(){glass()}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['aria-pressed','aria-selected','aria-checked','class']})}catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
