(()=>{
 const q=document.getElementById('catalog-query'), count=document.getElementById('catalog-count'), results=document.getElementById('catalog-results');
 const total=count.textContent, norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 let pending;
 async function search(){
  const terms=norm(q.value).trim().split(/\s+/).filter(Boolean);
  results.replaceChildren(); results.hidden=true;
  if(!terms.length){count.textContent=total;return;}
  count.textContent='Buscando…';
  try{
   pending ||= fetch(new URL('buscador.json',document.baseURI)).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>data.map(x=>({...x,search:norm(x.title+' '+x.text)})));
   const data=await pending;
   if(terms.join(' ')!==norm(q.value).trim().split(/\s+/).filter(Boolean).join(' '))return;
   const matches=data.filter(x=>terms.every(t=>x.search.includes(t)));
   results.replaceChildren();
   for(const x of matches){const item=document.createElement('article'),a=document.createElement('a');item.className='catalog-item';a.href=x.url;a.textContent=x.title||'Sin título';item.append(a);results.append(item);}
   results.hidden=!matches.length;count.textContent=matches.length+' ficha(s) encontrada(s)';
  }catch{pending=null;if(q.value.trim())count.textContent='No se pudo cargar el índice de búsqueda';}
 }
 q.addEventListener('input',search);search();
})();
