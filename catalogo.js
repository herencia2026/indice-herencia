(()=>{
 const q=document.getElementById('catalog-query'),count=document.getElementById('catalog-count'),hint=document.getElementById('catalog-hint');
 const groups=[...document.querySelectorAll('.catalog-group')],items=[...document.querySelectorAll('.catalog-item')],links=[...document.querySelectorAll('.catalog-letters a')];
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const texts=items.map(x=>norm(x.dataset.search));
 let selected='';
 function filter(){
  const terms=norm(q.value).trim().split(/\s+/).filter(Boolean),active=terms.length>0||!!selected;let n=0;
  items.forEach((x,i)=>{x.hidden=!active||(selected&&x.closest('.catalog-group').id!==selected)||!terms.every(t=>texts[i].includes(t));if(!x.hidden)n++;});
  groups.forEach(g=>g.hidden=!g.querySelector('.catalog-item:not([hidden])'));
  links.forEach(a=>{if(a.hash.slice(1)===selected)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
  count.textContent=active?n+' ficha(s) encontrada(s) de '+items.length:items.length+' fichas';hint.hidden=active;
 }
 links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();selected=decodeURIComponent(a.hash.slice(1));q.value='';filter();document.getElementById(selected)?.scrollIntoView();}));
 q.addEventListener('input',()=>{selected='';filter();});
 const initial=decodeURIComponent(location.hash.slice(1));if(groups.some(g=>g.id===initial))selected=initial;
 filter();
})();
