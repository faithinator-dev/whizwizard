(() => {
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 document.querySelectorAll('input[type="checkbox"].ww-toggle').forEach(input=>input.setAttribute('role','switch'));
 if(!reduceMotion&&matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.btn-primary,.btn-secondary,[data-magnetic]').forEach(el=>{
   el.classList.add('ww-magnetic');
   el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;el.style.transform='translate('+clamp(dx*.10,-7,7)+'px,'+clamp(dy*.10,-6,6)+'px)'});
   el.addEventListener('pointerleave',()=>el.style.transform='');
  });
 }
 document.querySelectorAll('.filter-buttons,[data-glide-group]').forEach(group=>{
  const items=[...group.querySelectorAll('.filter-btn,[data-glide-item]')];if(items.length<2)return;
  group.classList.add('ww-pill-group');const glide=document.createElement('span');glide.className='ww-glide';group.prepend(glide);
  const move=target=>{const a=group.getBoundingClientRect(),b=target.getBoundingClientRect();glide.style.width=b.width+'px';glide.style.transform='translate('+ (b.left-a.left)+'px,'+(b.top-a.top)+'px)'};
  const active=items.find(x=>x.classList.contains('active'))||items[0];requestAnimationFrame(()=>move(active));
  items.forEach(item=>item.addEventListener('click',()=>requestAnimationFrame(()=>move(item))));
  new ResizeObserver(()=>move(items.find(x=>x.classList.contains('active'))||active)).observe(group);
 });
 document.querySelectorAll('input[type="search"],input[placeholder*="Search"],input[placeholder*="search"]').forEach(input=>{
  if(input.closest('.ww-search-wrap'))return;const wrap=document.createElement('label');wrap.className='ww-search-wrap';wrap.setAttribute('aria-label','Search');input.parentNode.insertBefore(wrap,input);wrap.append(input);
  const icon=document.createElement('span');icon.textContent='⌕';icon.setAttribute('aria-hidden','true');icon.style.cssText='flex:0 0 42px;text-align:center;font-size:25px;cursor:text';wrap.prepend(icon);
  icon.addEventListener('click',()=>{wrap.classList.add('is-open');input.focus()});input.addEventListener('focus',()=>wrap.classList.add('is-open'));input.addEventListener('blur',()=>{if(!input.value)wrap.classList.remove('is-open')});
 });
 if(!reduceMotion&&matchMedia('(pointer:fine)').matches)document.querySelectorAll('.quiz-card,.stat-card,[data-velocity-tilt]').forEach(card=>{
  card.classList.add('ww-tilt');let last=0;card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,now=performance.now(),v=clamp((now-last)/16,.5,2);last=now;card.style.transform='perspective(900px) rotateX('+(-y*4*v)+'deg) rotateY('+(x*5*v)+'deg) translateY(-2px)'});
  card.addEventListener('pointerleave',()=>card.style.transform='');
 });
 document.querySelectorAll('[data-liquid-heart]').forEach(button=>{button.classList.add('ww-liquid-heart');button.setAttribute('aria-pressed','false');if(!button.textContent.trim())button.textContent='♡';button.addEventListener('click',()=>{const liked=button.classList.toggle('is-liked');button.setAttribute('aria-pressed',String(liked));button.textContent=liked?'♥':'♡'})});
 document.querySelectorAll('[data-hold-confirm]').forEach(button=>{
  button.classList.add('ww-hold-confirm');let timer=0,complete=false;const fill=document.createElement('span');fill.className='ww-hold-progress';button.prepend(fill);
  const end=()=>{cancelAnimationFrame(timer);fill.style.width='0';button.classList.remove('is-holding')};
  button.addEventListener('pointerdown',e=>{if(button.disabled)return;e.preventDefault();complete=false;const start=performance.now();button.classList.add('is-holding');const tick=()=>{const p=clamp((performance.now()-start)/850,0,1);fill.style.width=(p*100)+'%';if(p>=1){complete=true;button.classList.remove('is-holding');button.dataset.holdComplete='true';button.click();button.dataset.holdComplete='false';complete=false;return}timer=requestAnimationFrame(tick)};timer=requestAnimationFrame(tick)});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>button.addEventListener(ev,end));
  let keyTimer=0;
  button.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();const start=performance.now();button.classList.add('is-holding');const tick=()=>{const p=clamp((performance.now()-start)/850,0,1);fill.style.width=(p*100)+'%';if(p>=1){button.dataset.holdComplete='true';button.click();button.dataset.holdComplete='false';button.classList.remove('is-holding');fill.style.width='0';return}keyTimer=requestAnimationFrame(tick)};keyTimer=requestAnimationFrame(tick)}});
  button.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){cancelAnimationFrame(keyTimer);if(button.dataset.holdComplete!=='true'){fill.style.width='0';button.classList.remove('is-holding')}}});

  button.addEventListener('click',e=>{if(button.dataset.holdComplete==='true')return;if(!complete){e.preventDefault();e.stopImmediatePropagation()}},{capture:true});
 });
 document.querySelectorAll('[data-progress-button],form button[type="submit"]').forEach(button=>{button.classList.add('ww-progress-button');const fill=document.createElement('span');fill.className='ww-progress-fill';button.prepend(fill);button.addEventListener('click',()=>{button.setAttribute('aria-busy','true');fill.style.width='82%';const reset=()=>{button.removeAttribute('aria-busy');fill.style.width='0'};button.addEventListener('ww:complete',reset,{once:true});button.addEventListener('ww:error',reset,{once:true})})});
 document.querySelectorAll('.loading-state').forEach(region=>{region.setAttribute('aria-busy','true');const skeleton=document.createElement('div');skeleton.className='ww-loading-skeletons';skeleton.innerHTML='<span class="ww-skeleton"></span><span class="ww-skeleton"></span><span class="ww-skeleton"></span>';region.append(skeleton);const observer=new MutationObserver(()=>{if(!region.querySelector('.loading-spinner,.loading-dots')){region.removeAttribute('aria-busy');observer.disconnect()}});observer.observe(region,{childList:true,subtree:true})});
 document.querySelectorAll('#hamburger,[aria-haspopup="menu"],[data-origin-menu]').forEach(trigger=>trigger.addEventListener('click',()=>{const id=trigger.getAttribute('aria-controls')||(trigger.id==='hamburger'?'nav-menu':null);const menu=(id&&document.getElementById(id))||trigger.nextElementSibling;if(!menu)return;const r=trigger.getBoundingClientRect(),m=menu.getBoundingClientRect();menu.style.setProperty('--ww-origin-x',clamp(r.left+r.width/2-m.left,0,m.width)+'px');menu.style.setProperty('--ww-origin-y',clamp(r.top+r.height/2-m.top,0,m.height)+'px');menu.classList.add('ww-menu-origin')}));
 document.querySelectorAll('button,.btn,.filter-btn,.option-btn').forEach(el=>el.classList.add('ww-squash'));
})();