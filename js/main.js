(function(){
'use strict';
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav-links');
if(menu&&nav){
 const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'};
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close()});
}
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.documentElement.classList.add('js');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
document.querySelectorAll('[data-filter-group]').forEach(group=>{
 const target=document.getElementById(group.dataset.filterGroup);if(!target)return;
 const buttons=group.querySelectorAll('[data-filter]'),cards=[...target.querySelectorAll('[data-category]')];
 const search=document.querySelector('[data-search-for="'+target.id+'"]'),counter=document.querySelector('[data-count-for="'+target.id+'"]'),empty=document.querySelector('[data-empty-for="'+target.id+'"]');
 let current='all';
 function apply(){let count=0;const q=(search?.value||'').trim().toLowerCase();cards.forEach(card=>{const matches=(current==='all'||card.dataset.category===current)&&(!q||(card.textContent+' '+card.dataset.category).toLowerCase().includes(q));card.hidden=!matches;if(matches){count++;card.classList.add('visible')}});if(counter)counter.textContent=count+' of '+cards.length+' shown';if(empty)empty.hidden=count>0;}
 buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed','false'));btn.setAttribute('aria-pressed','true');current=btn.dataset.filter;apply()}));
 search?.addEventListener('input',apply);apply();
});
const topButton=document.querySelector('.backtop');if(topButton){function toggle(){topButton.hidden=scrollY<600}window.addEventListener('scroll',toggle,{passive:true});toggle();topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))}
const form=document.getElementById('contact-form'),status=document.getElementById('form-status');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=String(d.get('subject')).trim(),body='Hello Bharath,\n\n'+String(d.get('message')).trim()+'\n\nFrom: '+String(d.get('name')).trim()+'\nEmail: '+String(d.get('email')).trim();const url='mailto:bharathchandralakdaram@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);status.textContent='Your email draft is ready. Send it from your email app.';window.location.href=url;});}
const copy=document.querySelector('[data-copy-email]');if(copy){copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('bharathchandralakdaram@gmail.com');copy.textContent='Email copied';setTimeout(()=>copy.textContent='Copy email',2200)}catch{copy.textContent='Select the email above to copy';}})}
})();
