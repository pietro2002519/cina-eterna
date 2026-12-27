'use strict';
const csv = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSb1d9HQ1v0SBtiKRbUpKVH8UIj40UdlJkmtaR8b3obk4sCfLYPc62IIgb1-QCp2SIVKQYF1lCyDRp6/pub?gid=0&single=true&output=csv';
const page = document.body.dataset.page;
const grid = document.querySelector('#grid');
const query = new URLSearchParams(location.search);
const filters = document.querySelector('#filters');
const download = document.querySelector('#export');
const periods = {
  Shang:['1600–1046 a.C. circa','Confronta le forme dei bronzi rituali con il taglio della giada.'],
  Zhou:['1046–256 a.C. circa','Due campane con attacchi diversi raccontano il rapporto fra fusione e suono.'],
  'Stati combattenti':['475–221 a.C.','Nel territorio di Chu il legno laccato prende forme animali.'],
  Han:['206 a.C.–220 d.C.','Un orso, un cane e una montagna portano la natura negli oggetti quotidiani.'],
  Tang:['618–907','Le vetrine policrome rivestono cavalli, musicisti e guardiani.'],
  Song:['960–1279','Il colore della ceramica incontra le sfumature della pittura su seta.'],
  Yuan:['1271–1368','A Jingdezhen convivono la porcellana qingbai e il decoro blu.'],
  Ming:['1368–1644','Segui i gesti delle figure fra pittura, bronzo e porcellana.'],
  Qing:['1644–1911','Dalla giada agli smalti, cambia il modo di rappresentare la natura.']
};
let catalog = [], saved = new Set(), fallback = false;
try { saved = new Set(JSON.parse(localStorage.getItem('cina-preferiti') || '[]')); } catch {}
const clean = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const source = '<a href="https://www.clevelandart.org/open-access">Cleveland Museum of Art</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>';
const picture = o => '<img loading="lazy" src="immagini/'+o.immagine+'" alt="'+clean(o.alt)+'">';
const bookmark = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h14v18l-7-5-7 5z"/></svg>';
function saveButton(o, full=false) {
  return `<button class="${full?'':'save'}" data-id="${o.id}" aria-label="${full?(saved.has(o.id)?'Rimuovi dai preferiti':'Salva nei preferiti'):'Preferiti'} · ${clean(o.titolo)}" aria-pressed="${saved.has(o.id)}">${full?(saved.has(o.id)?'Rimuovi dai preferiti':'Salva nei preferiti'):bookmark}</button>`;
}
function card(o) {
  const h = page==='index'?'h3':'h2';
  return `<article class="card"><a href="opera.html?id=${o.id}">${picture(o)}<span class="meta">${clean(o.periodo)} · ${clean(o.materiale)}</span><${h}>${clean(o.titolo)}</${h}></a>${saveButton(o)}</article>`;
}
async function request(url) {
  const response = await fetch(url,{signal:AbortSignal.timeout(10000)});
  if (!response.ok) throw Error(response.status);
  return response;
}
async function loadData(){
  if(location.protocol==='file:'){
    await new Promise((ok,fail)=>{
      const s=document.createElement('script');
      s.src='dati/locale.js'; s.onload=ok; s.onerror=fail; document.head.append(s);
    });
    return window.archivio;
  }
  try {
    const raw=await (await request(csv)).text();
    const result=Papa.parse(raw,{header:true,skipEmptyLines:'greedy',delimiter:','});
    if(result.errors.length || !result.meta.fields.includes('inventario')) throw Error();
    return result.data;
  } catch {
    fallback=true;
    return (await request('dati/opere.json')).json();
  }
}
function setupFilters(){
  for(const name of ['periodo','materiale']){
    const values=[...new Set(catalog.map(o=>o[name]))];
    for(const v of values.sort()) filters.elements[name].add(new Option(v,v));
    if(values.includes(query.get(name))) filters.elements[name].value=query.get(name);
  }
  filters.elements.q.value=query.get('q')||'';
  filters.oninput=render;
  filters.onreset=()=>setTimeout(render,0);
  filters.onsubmit=e=>{e.preventDefault();render()};
}
function timeline(){
  return Object.entries(periods).map(([name,[years,desc]])=>{
    const works=catalog.filter(o=>o.periodo===name);
    if(!works.length) return '';
    return `<a class="epoch" href="collezione.html?periodo=${encodeURIComponent(name)}">${picture(works[0])}<div><small>${years}</small><h2>${name}</h2><p>${desc}</p></div><span>${works.length} ${works.length===1?'opera':'opere'}</span></a>`;
  }).join('');
}
async function museum(o){
  const area=document.querySelector('#museum');
  try{
    const url='https://openaccess-api.clevelandart.org/api/artworks/'+o.id+'?fields=title,measurements,accession_number,id';
    let response;
    try{
      response=await request(url);
    }catch(error){
      // Una risposta in cache può essere priva delle intestazioni CORS.
      if(!(error instanceof TypeError) && error.name!=='TimeoutError') throw error;
      response=await request(url+'&_='+Date.now());
    }
    const {data}=await response.json();
    if(String(data.id)!==String(o.id) || !data.title) throw Error();
    area.textContent=data.title+' · Inv. '+data.accession_number+' · '+(data.measurements||'Misure non disponibili');
  }catch{ area.textContent='Il museo non risponde. Riprova più tardi o visita la scheda originale.'; }
}
function detail(){
  const o=query.has('id')?catalog.find(item=>item.id===query.get('id')):catalog[0];
  if(!o) return '<h1>Opera non trovata</h1><a href="collezione.html">Sfoglia il catalogo</a>';
  document.title=o.titolo+' · Cina Eterna';
  return `<article class="detail"><div><a href="immagini/${o.immagine}">${picture(o)}Apri l’immagine intera</a></div>
  <div><p class="label">${clean(o.periodo)} · ${clean(o.materiale)}</p><h1>${clean(o.titolo)}</h1>
  <p>${clean(o.data)}</p><p>${clean(o.descrizione)}</p>${saveButton(o,true)}
  <h2>Dal museo</h2><p role="status" id="museum">Caricamento delle misure…</p>
  <p class="small">API · ${source}<br><a href="https://www.clevelandart.org/art/${o.inventario}">Scheda originale · ${o.inventario}</a></p></div></article>`;
}
function render(){
  let list=catalog;
  if(page==='index') list=catalog.slice(0,3);
  if(download){
    list=catalog.filter(o=>saved.has(o.id));
    download.hidden=!list.length;
  }
  if(filters){
    const {q,periodo,materiale}=Object.fromEntries(new FormData(filters));
    list=catalog.filter(o=>(!periodo||o.periodo===periodo)&&(!materiale||o.materiale===materiale)&&
      [o.titolo,o.materiale,o.periodo].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  }
  const empty=download?'Non hai ancora salvato opere. Usa il segnalibro nella collezione. <a href="collezione.html">Esplora</a>':'Nessuna opera trovata. Prova a cambiare i filtri.';
  const tiles=(filters?'<p role="status">'+list.length+' '+(list.length===1?'opera':'opere')+'</p>':'')+
    (list.length?'<div class="tiles">'+list.map(card).join('')+'</div>':'<p role="status">'+empty+'</p>');
  grid.innerHTML=(fallback?'<p role="alert">Dati online non disponibili. Stai consultando la copia locale.</p>':'')+
    (page==='opera'?detail():page==='dinastie'?timeline():tiles)+
    '<p class="small">Immagini e dati · '+source+'</p>';
  if(document.querySelector('#museum')) museum(query.has('id')?catalog.find(o=>o.id===query.get('id')):catalog[0]);
}
function notify(text){
  const box=document.querySelector('#notice');
  box.textContent=text;
  setTimeout(()=>box.textContent='',2600);
}
async function start(){
  const heading=page==='opera'?'<h1>Opera</h1>':'';
  grid.innerHTML=heading+'<p role="status">Caricamento delle opere…</p>';
  try{
    catalog=await loadData();
    if(!catalog.length){grid.innerHTML=heading+'<p role="status">Il catalogo è vuoto.</p>';return;}
    for(const o of catalog){
      o.id=String(o.id);
      if(!/^\d+$/.test(o.id)||!/^\w+\.jpg$/.test(o.immagine)||!/^[\w.-]+$/.test(o.inventario)||!o.titolo) throw Error();
    }
    if(filters) setupFilters();
    render();
  } catch {
    grid.innerHTML=heading+'<p role="alert">Impossibile caricare il catalogo. <a href="">Riprova</a></p>';
  }
}
if(grid){
  grid.onclick=e=>{
    const b=e.target.closest('button[data-id]');
    if(!b)return;
    const id=b.dataset.id;
    saved.has(id)?saved.delete(id):saved.add(id);
    try{localStorage.setItem('cina-preferiti',JSON.stringify([...saved]));}
    catch{notify('Salvataggio disponibile solo in questa pagina.');}
    if(download){render();(grid.querySelector('button')||grid.querySelector('a'))?.focus();return;}
    b.setAttribute('aria-pressed',saved.has(id));
    if(page==='opera'){
      b.textContent=saved.has(id)?'Rimuovi dai preferiti':'Salva nei preferiti';
      b.setAttribute('aria-label',b.textContent+' · '+catalog.find(o=>o.id===id).titolo);
    }
  };
  if(download)download.onclick=()=>{
    if(!window.Papa){notify('Libreria CSV non disponibile. Ricarica la pagina.');return;}
    const data=Papa.unparse(catalog.filter(o=>saved.has(o.id)),{escapeFormulae:true});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\uFEFF',data],{type:'text/csv;charset=utf-8'}));
    a.download='cina-eterna.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  start();
  addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
}
