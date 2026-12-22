/* LOGIKA halaman. Tidak perlu diedit untuk mengganti isi. */
let lang=document.documentElement.lang==='en'?'en':'id', open={}, mode=null;
const MODES=['data','admin','officer'];
const ORDER={data:[0,1,5,2,3,4],admin:[5,1,0,2,3,4],officer:[5,2,1,0,3,4]};
const REL={data:['Pendidikan SBY','Hero Meta','Kematian Ibu Jabar','Imunisasi Bayi','DataCraft','Analisis Inventori'],admin:['Pencatatan Stok','GudangEx','Penyusutan','Siklus Akuntansi'],officer:['Stok Opname','GudangEx','NotaCore ERP','Analisis Inventori']};
const KIND={'Stok Opname':'k_real','Pencatatan Stok':'k_real','GudangEx':'k_own','Penyusutan':'k_own','Siklus Akuntansi':'k_own','NotaCore ERP':'k_own','DataCraft':'k_own','Senat Pribadi':'k_own','Pendidikan SBY':'k_pub','Hero Meta':'k_pub','Kematian Ibu Jabar':'k_pub','Imunisasi Bayi':'k_pub','Analisis Inventori':'k_pub'};
const $=q=>document.querySelector(q), root=document.documentElement;
function card(b){return `<h3>${typeof b.n==='string'?b.n:b.n[lang]}</h3>${KIND[b.s.id]?`<span class="kind">${U[lang][KIND[b.s.id]]}</span>`:''}${b.x[lang].split('\n').map(t=>`<p>${t}</p>`).join('')}${b.tg?`<p class="tags">${b.tg}</p>`:''}${b.i?`<a class="shot" href="${b.i}" target="_blank" rel="noopener"><img src="${b.i}" alt="${typeof b.n==='string'?b.n:b.n[lang]}" loading="lazy"></a>`:''}${b.u?`<a href="${b.u}"${/^https?:/.test(b.u)?' target="_blank" rel="noopener"':''}>${U[lang].open}</a>`:''}`}
function render(){
  const u=U[lang]; root.lang=lang;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=u[e.dataset.t]);
  $('#langBtn').textContent=lang==='id'?'EN':'ID';
  $('#themeBtn').textContent=root.dataset.theme==='dark'?u.light:u.dark;
  const m=mode||'data';
  $('#roleLine').textContent=u['h_'+m];
  if(typeof EXP!=='undefined')$('#expList').innerHTML=EXP.map(e=>`<li><div class="exp-when">${e.w[lang]}</div><div class="exp-role">${e.r[lang]}</div><div class="exp-org">${e.o}</div><p class="exp-d">${e.d[lang]}</p></li>`).join('');
  document.querySelectorAll('#roles button').forEach(b=>{b.textContent=u['r_'+b.dataset.role];b.setAttribute('aria-pressed',String(b.dataset.role===mode))});
  $('#shelves').innerHTML=ORDER[m].map(i=>{const sh=S[i];return `<section class="shelf"><div class="shelf-head"><h2>${sh.t[lang]}</h2><p>${sh.d[lang]}</p></div><div class="case"><div class="books">${sh.b.map((b,j)=>b.g
    ?`<button class="spine ghost" disabled title="${u.soon}" style="--h:${H[j%4]}px">${b.s[lang]}</button>`
    :`<button class="spine${REL[m].includes(b.s.id)?' rel':''}" type="button" aria-expanded="${open[i]===j}" aria-controls="d${i}" data-si="${i}" data-bj="${j}" style="--c:${C[(i+j)%5]};--h:${H[j%4]}px">${b.s[lang]}</button>`).join('')}</div><div class="plank"></div></div><div class="detail" id="d${i}" ${open[i]===undefined?'hidden':''}>${open[i]===undefined?'':card(sh.b[open[i]])}</div></section>`}).join('');
}
$('#shelves').addEventListener('click',e=>{
  const s=e.target.closest('.spine[data-si]'); if(!s)return;
  const i=+s.dataset.si,j=+s.dataset.bj;
  open[i]=open[i]===j?undefined:j; render();
  const again=$(`[data-si="${i}"][data-bj="${j}"]`); if(again)again.focus({preventScroll:true});
});
$('#langBtn').addEventListener('click',()=>{lang=lang==='id'?'en':'id';try{localStorage.setItem('lang',lang)}catch(e){};render()});
$('#themeBtn').addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('portfolioTheme',t)}catch(e){};render()});
const dlg=$('#dlg');
function openDlg(kind){
  const u=U[lang], list=(kind==='cv'?CV:SOC).filter(x=>x.h).sort((a,b)=>(b.k===mode)-(a.k===mode));
  $('#dlgT').textContent=kind==='cv'?u.cvT:u.ctT;
  $('#dlgX').setAttribute('aria-label',u.close);
  $('#dlgList').innerHTML=list.map(x=>`<li><a href="${x.h}" ${kind==='cv'?'download':'target="_blank" rel="noopener"'}>${x.l}</a></li>`).join('');
  dlg.showModal();
}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openDlg(b.dataset.open)));
$('#dlgX').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#roles').addEventListener('click',e=>{const b=e.target.closest('button[data-role]');if(b)location.hash=b.dataset.role});
function route(){const h=location.hash.slice(1);mode=MODES.includes(h)?h:null;if(mode){try{localStorage.setItem('portfolioRole',mode)}catch(e){}}$('#gate').hidden=!!mode;$('#site').hidden=!mode;render();window.scrollTo(0,0)}
addEventListener('hashchange',route);
route();
