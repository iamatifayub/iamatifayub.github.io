/* Shared light/dark theme switch for iamatifayub.github.io and every app.
   One choice (localStorage "theme") is shared across the whole site. */
(function(){
  var KEY='theme',root=document.documentElement;
  function get(){try{return localStorage.getItem(KEY)||'dark'}catch(e){return 'dark'}}
  function save(m){try{localStorage.setItem(KEY,m)}catch(e){}}

  var css=[
  '.ts{display:inline-flex;align-items:center;gap:8px;padding:5px 10px;border-radius:99px;border:1px solid rgba(167,123,255,.5);background:rgba(25,8,58,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:700 12px/1 "Ubuntu Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#a593cf;cursor:pointer;white-space:nowrap}',
  '.ts .ts-l{transition:color .2s}',
  '.ts .ts-l.on{color:#fff}',
  '.ts .ts-t{position:relative;width:34px;height:18px;border-radius:99px;background:rgba(167,123,255,.35);flex:none}',
  '.ts .ts-k{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .25s}',
  '.ts[aria-checked=true] .ts-k{transform:translateX(16px)}',
  '.ts-float{position:fixed;right:16px;bottom:16px;z-index:9999;box-shadow:0 6px 20px rgba(0,0,0,.35)}',
  /* light look for dark-only pages: a lighter twin of the dark design */
  'html.th-inv{filter:invert(1) hue-rotate(180deg);background:#0b011b}',
  'html.th-inv img,html.th-inv video,html.th-inv picture,html.th-inv .ts,html.th-inv [data-noinvert],html.th-inv .flag,html.th-inv .lg,html.th-inv .ski,html.th-inv .crest.k,html.th-inv iframe,html.th-inv [data-noinvert]{filter:invert(1) hue-rotate(180deg)}',
  /* content previews (like a resume or website preview) keep their real colours */
  'html.th-inv [data-noinvert] img,html.th-inv [data-noinvert] video{filter:none}',
  /* contrast for boxes and pills that would otherwise blend into the page */
  '.th-box{background-color:var(--th-tint)!important}',
  ':root{--th-tint:rgba(196,170,255,.085)}',
  ':root.th-lightbase{--th-tint:rgba(124,77,255,.07)}'
  ].join('\n');
  var st=document.createElement('style');st.textContent=css;(document.head||root).appendChild(st);

  /* how does this page switch? */
  var usesScheme=false;
  function detect(){
    var txt='';for(var i=0;i<document.styleSheets.length;i++){try{var r=document.styleSheets[i].cssRules;for(var j=0;j<r.length;j++)txt+=r[j].cssText}catch(e){}}
    usesScheme=/light-dark\(/.test(txt);
    if(!usesScheme){
      var c=getComputedStyle(document.body).backgroundColor,m=(c.match(/[\d.]+/g)||[]).map(Number);
      if(m.length>3&&m[3]===0){c=getComputedStyle(root).backgroundColor;m=(c.match(/[\d.]+/g)||[]).map(Number)}
      var L=m.length?0.299*m[0]+0.587*m[1]+0.114*m[2]:255;
      root.setAttribute('data-base',L<128?'dark':'light');
    }
  }

  var btns=[];
  function apply(m){
    if(usesScheme){root.style.setProperty('color-scheme','dark','important');root.setAttribute('data-base','dark')}
    var base=root.getAttribute('data-base')||'dark';root.classList.toggle('th-inv',m!==base);root.classList.toggle('th-lightbase',base==='light');
    root.setAttribute('data-theme',m);
    btns.forEach(function(b){b.setAttribute('aria-checked',m==='light');b.querySelector('.ts-d').classList.toggle('on',m==='dark');b.querySelector('.ts-li').classList.toggle('on',m==='light');b.setAttribute('aria-label','Theme: '+(m==='light'?'Light':'Dark')+'. Click to switch')});
  }
  function make(){
    var b=document.createElement('button');b.type='button';b.className='ts';b.setAttribute('role','switch');
    b.innerHTML='<span class="ts-l ts-d">☾ Dark</span><span class="ts-t"><span class="ts-k"></span></span><span class="ts-l ts-li">☀ Light</span>';
    b.addEventListener('click',function(){var m=root.getAttribute('data-theme')==='light'?'dark':'light';save(m);apply(m);tint()});
    btns.push(b);return b;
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

  function init(){
    detect();
    var slot=document.getElementById('themeSlot');
    if(slot)slot.appendChild(make());else{var f=make();f.classList.add('ts-float');document.body.appendChild(f)}
    apply(get());tint();
    try{new MutationObserver(function(){tint()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
