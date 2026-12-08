'use strict';
/* ===== Moje garáž – PWA s přihlášením přes Supabase ===== */
const KINDS=[['Auto','car'],['Sekačka','leaf'],['Pila','hammer'],['Nářadí','tools'],['Kolo','bike'],['Jiné','gear']];
const ic=(n,s=22)=>{const P={
car:'<path d="M5 11l1.5-4.5A2 2 0 0 1 8.400 5h7.200a2 2 0 0 1 1.900 1.500L19 11h1a1 1 0 0 1 1 1v5h-2v1.500a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V17H8v1.500a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V17H3v-5a1 1 0 0 1 1-1z" fill="currentColor"/>',
leaf:'<path d="M20 4C9 4 4 9 4 15c0 1.700.600 3.200 1.600 4.400C6.500 14 10 11 15 9c-4 3-6.500 6-7.500 10.400 1.500.9 2.900 1.400 4.500 1.400 6 0 8-6 8-16.800z" fill="currentColor"/>',
hammer:'<path d="M14 3l7 7-3 3-2-2-8.500 8.500a2 2 0 0 1-3-3L12 8 10 6z" fill="currentColor"/>',
tools:'<path d="M21 6.500a5 5 0 0 1-6.600 4.700L7 18.600a2 2 0 0 1-2.800-2.800l7.400-7.400A5 5 0 0 1 17.500 2.500l-3 3L17 8z" fill="currentColor"/>',
bike:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="16" r="3.500"/><circle cx="18" cy="16" r="3.500"/><path d="M6 16l4-8h5l3 8M10 8H8M9 13h6"/></g>',
gear:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.500"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/></g>',
home:'<path d="M12 3L3 11h2.500v9h5v-6h3v6h5v-9H21z" fill="currentColor"/>',
bell:'<path d="M12 22a2.200 2.200 0 0 0 2.200-2.200H9.800A2.200 2.200 0 0 0 12 22zm7-6.500V11a7 7 0 0 0-5-6.700V3.500a2 2 0 0 0-4 0v.8A7 7 0 0 0 5 11v4.500L3 17.500V19h18v-1.500z" fill="currentColor"/>',
bellx:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 9a6 6 0 0 0-9-5M6 9c0 7-3 8-3 8h14M3 3l18 18"/></g>',
photos:'<path d="M8 3h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 7v12a2 2 0 0 0 2 2h12v-2H5V7zm6 8h9l-3-4-2.500 3-1.500-2z" fill="currentColor"/>',
cog:'<path d="M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm9 4.500v-2l-2.200-.5a7 7 0 0 0-.7-1.600l1.200-1.900-1.400-1.400-1.900 1.200a7 7 0 0 0-1.600-.7L14 3h-2l-.5 2.100a7 7 0 0 0-1.600.7L8 4.600 6.600 6l1.200 1.900a7 7 0 0 0-.7 1.600L5 10v2l2.100.5c.1.600.4 1.100.7 1.600L6.600 16 8 17.400l1.900-1.200c.5.300 1 .6 1.600.7L12 19h2l.5-2.100c.6-.1 1.100-.4 1.600-.7l1.900 1.200 1.400-1.400-1.200-1.900c.3-.5.600-1 .7-1.600z" fill="currentColor"/>',
plus:'<g stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></g>',
plusc:'<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 7v10M7 12h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
cam:'<path d="M9 4L7.500 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.500L15 4zm3 4.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9z" fill="currentColor"/>',
chev:'<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>',
back:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>',
dots:'<g fill="none" stroke="currentColor" stroke-width="1.800"><circle cx="12" cy="12" r="9.500"/></g><circle cx="8" cy="12" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/><circle cx="16" cy="12" r="1.200" fill="currentColor"/>',
x:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>',
cal:'<path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 9h14v10H5z" fill="currentColor"/>',
note:'<path d="M6 3h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm1 9v2h10v-2zm0 4v2h7v-2z" fill="currentColor"/>',
pen:'<path d="M4 17.500V20h2.500L18 8.500 15.500 6zM19.700 7.300a1 1 0 0 0 0-1.400l-1.600-1.600a1 1 0 0 0-1.400 0L15.400 5.600 18 8.100z" fill="currentColor"/>',
trash:'<path d="M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" fill="currentColor"/>',
up:'<path d="M12 3l4.500 4.500-1.400 1.400L13 6.800V15h-2V6.800L8.900 8.900 7.500 7.500zM5 12v8h14v-8h-3v2h1v4H7v-4h1v-2z" fill="currentColor"/>',
down:'<path d="M5 12v8h14v-8h-3v2h1v4H7v-4h1v-2zM11 3h2v8.200l2.100-2.100 1.400 1.400L12 15l-4.500-4.500 1.400-1.400L11 11.200z" fill="currentColor"/>'};
return `<svg width="${s}" height="${s}" viewBox="0 0 24 24">${P[n]||''}</svg>`};
const kIcon=k=>(KINDS.find(x=>x[0]===k)||KINDS[5])[1];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);
const fd=(d,long)=>new Date(d).toLocaleString('cs-CZ',long?{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}:{day:'numeric',month:'short',year:'numeric'});
const fdt=d=>new Date(d).toLocaleString('cs-CZ',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const plural=n=>n===1?'poznámka':n>=2&&n<=4?'poznámky':'poznámek';
const loc=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,16)};

/* ===== úložiště ===== */
const dbp=new Promise((res,rej)=>{const r=indexedDB.open('garaz',1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('img')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const tx=async(st,mode,fn)=>{const d=await dbp;return new Promise((res,rej)=>{const t=d.transaction(st,mode);const q=fn(t.objectStore(st));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})};
const S={tab:'home',stack:[],machines:[],sheet:null,as:null,viewer:null,zoom:false};
const AuthState = { user: null, isLoginView: true, error: '', loading: false };
const urls={};
const save=()=>tx('kv','readwrite',s=>s.put(JSON.stringify(S.machines),'machines'));
const putImg=(n,b)=>tx('img','readwrite',s=>s.put(b,n));
const getImg=n=>tx('img','readonly',s=>s.get(n));
const delImg=n=>{if(!n)return;if(urls[n]){URL.revokeObjectURL(urls[n]);delete urls[n]}return tx('img','readwrite',s=>s.delete(n))};
const clearImgs=()=>{Object.values(urls).forEach(URL.revokeObjectURL);for(const k in urls)delete urls[k];return tx('img','readwrite',s=>s.clear())};
async function imgURL(n){if(!urls[n]){const b=await getImg(n);if(b)urls[n]=URL.createObjectURL(b)}return urls[n]}
function shrink(file,max=1800){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),'image/jpeg',.8)};i.onerror=rej;i.src=u})}
async function addPhoto(file){const n=uid()+'.jpg';await putImg(n,await shrink(file));return n}

/* ===== pomocné ===== */
const M=id=>S.machines.find(m=>m.id===id);
const allImages=()=>S.machines.flatMap(m=>[...(m.photo?[{id:m.photo,cap:m.name+' – Hlavní fotka'}]:[]),...m.notes.flatMap(n=>n.images.map(f=>({id:f,cap:m.name+' – '+n.title})))]);
const allReminders=()=>S.machines.flatMap(m=>m.notes.filter(n=>n.reminderDate).map(n=>({m,n}))).sort((a,b)=>new Date(a.n.reminderDate)-new Date(b.n.reminderDate));
const nextRem=m=>m.notes.map(n=>n.reminderDate).filter(d=>d&&new Date(d)>new Date()).sort()[0];
const pic=(n,icon,s=40)=>n?`<img data-n="${n}" alt="">`:`<div class="ph">${ic(icon,s)}</div>`;
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
async function saveFile(name,blob){const f=new File([blob],name,{type:blob.type});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}}catch(e){if(e.name==='AbortError')return false}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove()},500);return true}
const blobToData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});

/* ===== obrazovky ===== */
const nav=(title,{back,right='',large}={})=>`<div class="nav"><div class="bar">${back?`<button class="back" data-act="back">${ic('back',22)}Zpět</button>`:'<span></span>'}${large?'':`<b>${esc(title)}</b>`}<span>${right}</span></div>${large?`<div class="big">${esc(title)}</div>`:''}</div>`;
const standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;

function viewAuth(){
  const isLogin = AuthState.isLoginView;
  return `
  <div class="auth" style="padding: 40px 20px; max-width: 400px; margin: 0 auto; text-align: center; height: 100%; display: flex; flex-direction: column; justify-content: center;">
    <div class="auth-logo" style="color: #007aff; margin-bottom: 20px; display: flex; justify-content: center;">${ic('car', 64)}</div>
    <h1 style="font-size: 28px; margin-bottom: 8px;">Moje garáž</h1>
    <p class="auth-sub" style="color: #8e8e93; margin-bottom: 30px;">
        ${isLogin ? 'Přihlaste se ke svému účtu' : 'Vytvořte si nový účet'}
    </p>
    
    <div class="auth-form" style="display: flex; flex-direction: column; gap: 16px;">
      <input type="email" id="auth-email" placeholder="E-mail" autocomplete="email" required 
             style="padding: 14px; border: 1px solid #e5e5ea; border-radius: 12px; font-size: 17px; outline: none; width: 100%; box-sizing: border-box;">
      <input type="password" id="auth-password" placeholder="Heslo (min. 6 znaků)" autocomplete="${isLogin ? 'current-password' : 'new-password'}" required minlength="6"
             style="padding: 14px; border: 1px solid #e5e5ea; border-radius: 12px; font-size: 17px; outline: none; width: 100%; box-sizing: border-box;">
      
      ${AuthState.error ? `<div class="auth-error" style="color: #ff3b30; font-size: 14px; text-align: left; font-weight: 600; padding: 10px; background: rgba(255,59,48,0.1); border-radius: 8px;">${esc(AuthState.error)}</div>` : ''}
      
      <button type="button" class="btn" id="auth-submit" ${AuthState.loading ? 'disabled' : ''} style="margin-top: 10px; width: 100%; box-sizing: border-box; padding: 14px; border-radius: 12px; font-weight: 600; cursor: pointer;">
        ${AuthState.loading ? 'Zpracovávám…' : (isLogin ? 'Přihlásit se' : 'Zaregistrovat se')}
      </button>
    </div>
    
    <p class="auth-switch" style="margin-top: 20px; color: #8e8e93; font-size: 15px;">
      ${isLogin ? 'Nemáte účet?' : 'Již máte účet?'}
      <a href="#" id="auth-toggle" style="color: #007aff; text-decoration: none; font-weight: 600;">
        ${isLogin ? 'Zaregistrujte se' : 'Přihlaste se'}
      </a>
    </p>
  </div>`;
}

function viewHome(){
  const list=S.machines.map(m=>{const nx=nextRem(m);return `<div class="card" data-act="machine" data-id="${m.id}"><div class="cimg">${pic(m.photo,kIcon(m.kind))}</div><div class="crow"><div><div class="h">${esc(m.name)}</div><div class="cap">${ic(kIcon(m.kind),13)}${m.kind} • ${m.notes.length} ${plural(m.notes.length)}</div></div>${nx?`<span class="badge">${ic('bell',12)}${fd(nx)}</span>`:''}</div></div>`}).join('');
  
  // Tlačítko pro povolení notifikací (zobrazí se pouze v standalone režimu)
  const notifButton = standalone ? `
    <div class="grp" style="margin: 20px 16px;">
      <div class="rows">
        <button class="row link" data-act="ask-notif" style="justify-content:center;font-weight:600; background: #e8f0fe; color: #007aff; border-radius: 12px;">
          ${ic('bell',20)} Povolit oznámení
        </button>
      </div>
      <div class="f" style="text-align:center; margin-top: 6px;">Klikněte pro povolení upozornění na STK a servis.</div>
    </div>
  ` : '';

  return nav('Moje garáž',{large:1,right:`<button class="ib" data-act="addM">${ic('plusc',30)}</button>`})+
   `${!standalone&&/iphone|ipad/i.test(navigator.userAgent)?`<div class="hint">Pro offline a trvalé uložení dat: Sdílet ⬆︎ → <b>Přidat na plochu</b>.</div>`:''}`+
   (S.machines.length?`<div class="body">${list}${notifButton}</div>`:`<div class="empty">${ic('car',64)}<h3>Garáž je prázdná</h3><div>Přidej své první auto, sekačku nebo pilu.</div><button class="btn" data-act="addM">Přidat stroj</button>${notifButton}</div>`);
}
function viewMachine(id){const m=M(id);if(!m)return'';
  return nav(m.name,{back:1,right:`<button class="ib" data-act="menuM" data-id="${id}">${ic('dots',26)}</button>`})+
  `<div class="body"><div class="hero" data-act="view" data-id="${m.photo||''}">${pic(m.photo,kIcon(m.kind),60)}</div>
   <button class="btn" data-act="newNote" data-id="${id}">${ic('plus',18)}Poznámka</button>
   ${m.notes.length?m.notes.map(n=>`<div class="notecard" data-act="note" data-m="${id}" data-id="${n.id}"><div class="thumb">${n.images[0]?pic(n.images[0]):ic('note',24)}</div><div class="grow"><div class="h">${esc(n.title)}</div>${n.text?`<div class="sub">${esc(n.text)}</div>`:''}${n.reminderDate?`<div class="rem ${new Date(n.reminderDate)>new Date()?'':'past'}">${ic('bell',12)}${fdt(n.reminderDate)}</div>`:''}</div><span class="chev">${ic('chev',14)}</span></div>`).join(''):`<div class="empty" style="padding:30px;font-size:15px">Zatím žádné poznámky. Přidej třeba STK, výměnu oleje nebo rozvodů.</div>`}</div>`;
}
function viewNote(mid,nid){const m=M(mid),n=m&&m.notes.find(x=>x.id===nid);if(!n)return'';
  return nav('',{back:1,right:`<button class="ib" data-act="menuN" data-m="${mid}" data-id="${nid}">${ic('dots',26)}</button>`})+
  `<div class="body"><h2 class="big2">${esc(n.title)}</h2>
  ${n.reminderDate?`<div class="rembox">${ic('bell',18)}Připomínka: ${fd(n.reminderDate,1)}</div><button class="row link" style="border-radius:12px;margin-bottom:14px;background:var(--grp)" data-act="ics" data-m="${mid}" data-id="${nid}">${ic('cal',20)}Přidat do kalendáře iPhonu</button>`:''}
  ${n.text?`<p class="txt">${esc(n.text)}</p>`:''}
  ${n.images.map(f=>`<div class="bigimg" data-act="view" data-id="${f}">${pic(f)}</div>`).join('')}</div>`;
}
function viewRem(){const all=allReminders(),now=new Date(),up=all.filter(x=>new Date(x.n.reminderDate)>now),past=all.filter(x=>new Date(x.n.reminderDate)<=now).reverse();
  const row=(x,p)=>`<div class="row ${p?'past':''}" data-act="note" data-m="${x.m.id}" data-id="${x.n.id}"><span class="ric ${p?'past':''}">${ic(p?'bellx':'bell',18)}</span><div class="t"><div class="h">${esc(x.n.title)}</div><div class="cap" style="font-size:15px;margin:2px 0">${esc(x.m.name)}</div><div class="cap" style="color:${p?'var(--sec)':'var(--blue)'}">${fd(x.n.reminderDate,1)}</div></div><button class="x" data-act="clr" data-m="${x.m.id}" data-id="${x.n.id}">Zrušit</button></div>`;
  return nav('Notifikace',{large:1})+`<div style="padding-top:8px">${!all.length?`<div class="empty">${ic('bellx',56)}<h3>Žádné připomínky</h3><div>Připomínky přidáš v poznámce u stroje.</div></div>`:''}
  ${up.length?`<div class="grp"><h6>Nadcházející</h6><div class="rows">${up.map(x=>row(x,0)).join('')}</div></div>`:''}
  ${past.length?`<div class="grp"><h6>Proběhlé</h6><div class="rows">${past.map(x=>row(x,1)).join('')}</div></div>`:''}
  ${all.length?`<div class="grp"><div class="f">Připomínky se zobrazují přímo v aplikaci. Do kalendáře iPhonu je přidáš v detailu poznámky.</div></div>`:''}</div>`;
}
function viewGallery(){const it=allImages();
  return nav('Obrázky',{large:1})+(it.length?`<div class="grid">${it.map(i=>`<div class="gimg" data-act="view" data-id="${i.id}" data-cap="${esc(i.cap)}">${pic(i.id)}</div>`).join('')}</div>`:`<div class="empty">${ic('photos',56)}<h3>Žádné obrázky</h3><div>Tady uvidíš všechny fotky pořízené v aplikaci.</div></div>`);
}
function viewSettings(){
  return nav('Nastavení',{large:1})+`<div style="padding-top:8px">
  <div class="grp">
    <h6>Účet</h6>
    <div class="rows">
      <div class="row"><span class="t">${esc(AuthState.user?.email || 'Nepřihlášen')}</span></div>
      <button class="row link" data-act="logout" style="color:var(--red);justify-content:center;font-weight:600;">${ic('x',20)}Odhlásit se</button>
    </div>
  </div>

  <div class="grp">
    <h6>Oznámení</h6>
    <div class="rows">
      <button class="row link" data-act="ask-notif" style="justify-content:center;font-weight:600;">${ic('bell',20)}Povolit oznámení</button>
    </div>
    <div class="f">Po klepnutí se zobrazí systémové okno pro povolení push oznámení.</div>
  </div>
  
  <div class="grp">
    <h6>Záloha</h6>
    <div class="rows">
      <button class="row link" data-act="backup">${ic('up',22)}Zálohovat do souboru</button>
      <button class="row link" data-act="restore">${ic('down',22)}Obnovit ze zálohy</button>
    </div>
    <div class="f">Záloha obsahuje všechny stroje, poznámky i fotky v jednom souboru. Po klepnutí vyber „Uložit do Souborů" → iCloud Drive.</div>
  </div>
  
  <div class="grp">
    <h6>Přehled</h6>
    <div class="rows">
      <div class="row"><span class="t">Stroje</span><span class="v">${S.machines.length}</span></div>
      <div class="row"><span class="t">Poznámky</span><span class="v">${S.machines.reduce((a,m)=>a+m.notes.length,0)}</span></div>
      <div class="row"><span class="t">Fotky</span><span class="v">${allImages().length}</span></div>
    </div>
  </div>
  
  <div class="grp">
    <div class="f">Data i fotky jsou uložené jen v tomto telefonu, v úložišti aplikace – nepůjdou do Fotek a nikam se neodesílají. Doporučuji čas od času zálohovat.</div>
  </div>
</div>`;
}
function page(){const t=S.stack[S.stack.length-1];
  if(t){if(t.t==='m')return viewMachine(t.id);if(t.t==='n')return viewNote(t.m,t.id)}
  return {home:viewHome,rem:viewRem,gal:viewGallery,set:viewSettings}[S.tab]();}
const sec=(h,b,f='')=>`<div class="grp"><h6>${h}</h6><div class="rows">${b}</div>${f?`<div class="f">${f}</div>`:''}</div>`;

function sheetHTML(){const s=S.sheet;if(!s)return'';const d=s.d;let b,ok;
  if(s.k==='m'){ok=d.name.trim();
    b=`<div class="pbox" style="margin-top:6px">${pic(d.photo,kIcon(d.kind),60)}<button class="pbtn" data-act="pickM">${ic('cam',16)}${d.photo?'Změnit':'Přidat fotku'}</button></div>
    ${sec('Název',`<input class="fi" data-f="name" placeholder="např. Octavia 2.0 TDI" value="${esc(d.name)}">`)}
    ${sec('Typ',`<select class="fi" data-f="kind">${KINDS.map(k=>`<option ${k[0]===d.kind?'selected':''}>${k[0]}</option>`).join('')}</select>`)}`;
  }else{ok=d.title.trim();
    b=`${sec('Název',`<input class="fi" data-f="title" placeholder="např. STK" value="${esc(d.title)}"><div class="chips">${['STK','Výměna oleje','Rozvody','Brzdy','Pneumatiky','Servis','Ostření'].map(x=>`<button class="chip" data-act="chip" data-v="${x}">${x}</button>`).join('')}</div>`)}
    ${sec('Poznámka',`<textarea class="fi" data-f="text" placeholder="např. olej 5W-30, řemen Gates…">${esc(d.text)}</textarea>`)}
    ${sec('Připomínka',`<div class="row"><span class="t">Připomenout</span><label class="sw"><input type="checkbox" data-f="has" ${d.has?'checked':''}><i></i></label></div>${d.has?`<div class="row"><span class="t">Kdy</span><input type="datetime-local" data-f="date" value="${d.date}" min="${loc(new Date())}" style="font-size:17px;border:0;background:var(--grp);border-radius:8px;padding:6px 8px"></div>`:''}`)}
    ${sec('Fotky (paragon, díl…)',`${d.images.length?`<div class="strip">${d.images.map(n=>`<div class="sth">${pic(n)}<button data-act="rmImg" data-id="${n}">${ic('x',12)}</button></div>`).join('')}</div>`:''}<button class="row link" data-act="pickN">${ic('cam',20)}Přidat fotku</button>`)}`;}
  const title=s.k==='m'?(d.id?'Upravit stroj':'Nový stroj'):(d.nid?'Upravit poznámku':'Nová poznámka');
  return `<div class="ov"><div class="sheet"><div class="bar"><button data-act="cancel">Zrušit</button><b>${title}</b><button class="ok ${ok?'':'dis'}" id="ok" data-act="ok">Uložit</button></div><div class="sc">${b}</div></div></div>`;
}

function render(){
  if (!AuthState.user) {
    document.getElementById('app').innerHTML = viewAuth();
    return; 
  }

  const old=document.querySelector('.page'),st=old?old.scrollTop:0,so=document.querySelector('.sc'),ss=so?so.scrollTop:0;
  const tabs=[['home','home','Home'],['rem','bell','Notifikace'],['gal','photos','Obrázky'],['set','cog','Nastavení']];
  $app.innerHTML=`<div class="page">${page()}</div><div class="tabs">${tabs.map(t=>`<button class="tab ${S.tab===t[0]?'on':''}" data-act="tab" data-id="${t[0]}">${ic(t[1],26)}${t[2]}</button>`).join('')}</div>`
   +sheetHTML()
   +(S.as?`<div class="ov" data-act="asx"><div class="as"><div class="g">${S.as.map((a,i)=>`<button class="${a.c||''}" data-act="asi" data-id="${i}">${a.l}</button>`).join('')}</div><div class="g"><button class="c" data-act="asx">Zrušit</button></div></div></div>`:'')
   +(S.viewer?`<div class="vw ${S.zoom?'z':''}" data-act="zoom"><img data-n="${S.viewer.id}" alt=""><button class="cl" data-act="vclose">${ic('x',18)}</button>${S.viewer.cap?`<div class="cp">${esc(S.viewer.cap)}</div>`:''}</div>`:'');
  const p=document.querySelector('.page');if(p)p.scrollTop=S.reset?0:st;S.reset=0;const sc=document.querySelector('.sc');if(sc)sc.scrollTop=ss;
  document.querySelectorAll('img[data-n]').forEach(async i=>{const u=await imgURL(i.dataset.n);if(u)i.src=u});
  if('setAppBadge' in navigator){const c=allReminders().filter(x=>new Date(x.n.reminderDate)<=new Date()).length;try{c?navigator.setAppBadge(c):navigator.clearAppBadge()}catch(e){}}
}
const $app=document.getElementById('app');
const actions=a=>{S.as=a;render()};

/* ===== akce ===== */
let pickCb=null;
function pick(cb){pickCb=cb;actions([{l:ic('cam',22)+'Vyfotit',f:()=>$('#cam').click()},{l:ic('photos',22)+'Vybrat z galerie',f:()=>$('#lib').click()}])}
function $(s){return document.querySelector(s)}
async function onFiles(e){const fs=[...e.target.files];e.target.value='';if(!fs.length||!pickCb)return;
  for(const f of fs){try{pickCb(await addPhoto(f))}catch(x){toast('Fotku se nepodařilo uložit')}}render()}
$('#cam').onchange=onFiles;$('#lib').onchange=onFiles;

function openM(id){const m=id&&M(id);S.sheet={k:'m',d:{id:m?m.id:null,name:m?m.name:'',kind:m?m.kind:'Auto',photo:m?m.photo:null,orig:m?m.photo:null}};render()}
function openN(mid,n){S.sheet={k:'n',d:{mid,nid:n?n.id:null,title:n?n.title:'',text:n?n.text:'',images:n?[...n.images]:[],orig:n?[...n.images]:[],has:!!(n&&n.reminderDate),date:n&&n.reminderDate?loc(n.reminderDate):loc(new Date(Date.now()+864e5)),createdAt:n?n.createdAt:new Date().toISOString()}};render()}
function cancelSheet(){const d=S.sheet.d;if(S.sheet.k==='m'){if(d.photo&&d.photo!==d.orig)delImg(d.photo)}else d.images.filter(x=>!d.orig.includes(x)).forEach(delImg);S.sheet=null;render()}
async function okSheet(){const d=S.sheet.d;
  if(S.sheet.k==='m'){const name=d.name.trim();if(!name)return;
    if(d.id){const m=M(d.id);if(m.photo&&m.photo!==d.photo)delImg(m.photo);Object.assign(m,{name,kind:d.kind,photo:d.photo})}
    else S.machines.unshift({id:uid(),name,kind:d.kind,photo:d.photo,notes:[],createdAt:new Date().toISOString()});
  }else{const title=d.title.trim();if(!title)return;const m=M(d.mid);
    const n={id:d.nid||uid(),title,text:d.text,images:d.images,reminderDate:d.has&&d.date?new Date(d.date).toISOString():null,createdAt:d.createdAt};
    const i=m.notes.findIndex(x=>x.id===n.id);
    if(i>=0){m.notes[i].images.filter(f=>!n.images.includes(f)).forEach(delImg);m.notes[i]=n}else m.notes.unshift(n)}
  S.sheet=null;await save();render()}
function delNoteFiles(n){n.images.forEach(delImg)}
async function delMachine(id){const m=M(id);if(!m||!confirm(`Smazat ${m.name} včetně všech poznámek a fotek?`))return;delImg(m.photo);m.notes.forEach(delNoteFiles);S.machines=S.machines.filter(x=>x.id!==id);S.stack=[];await save();render()}
async function delNote(mid,id){const m=M(mid),n=m.notes.find(x=>x.id===id);if(!confirm('Smazat poznámku?'))return;delNoteFiles(n);m.notes=m.notes.filter(x=>x.id!==id);S.stack.pop();await save();render()}
function icsFile(m,n){const z=d=>new Date(d).toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),e=t=>String(t||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,'\\$&'),s=new Date(n.reminderDate);
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MojeGaraz//CS','BEGIN:VEVENT','UID:'+n.id+'@mojegaraz','DTSTAMP:'+z(new Date()),'DTSTART:'+z(s),'DTEND:'+z(s.getTime()+36e5),'SUMMARY:'+e(m.name+': '+n.title),'DESCRIPTION:'+e(n.text),'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:'+e(n.title),'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
async function backup(){const images={};for(const i of allImages())if(!images[i.id]){const b=await getImg(i.id);if(b)images[i.id]=await blobToData(b)}
  const j=JSON.stringify({version:2,createdAt:new Date().toISOString(),machines:S.machines,images});
  if(await saveFile(`MojeGaraz-${new Date().toISOString().slice(0,10)}.json`,new Blob([j],{type:'application/json'})))toast('Záloha připravena')}
async function restore(file){try{const j=JSON.parse(await file.text());if(!Array.isArray(j.machines))throw 0;
  if(!confirm('Aktuální data v aplikaci budou nahrazena obsahem zálohy. Pokračovat?'))return;
  await clearImgs();for(const[n,d] of Object.entries(j.images||{}))await putImg(n,await (await fetch(d)).blob());
  S.machines=j.machines;S.stack=[];await save();render();toast('Data byla obnovena')}catch(e){toast('Neplatný soubor zálohy')}}
$('#restore').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)restore(f)};

document.addEventListener('click',async e=>{
  // === AUTH LOGIKA ===
  if(e.target.id==='auth-toggle'){
    e.preventDefault(); AuthState.isLoginView=!AuthState.isLoginView; AuthState.error=''; render(); return;
  }
  if(e.target.id==='auth-submit'){
    e.preventDefault();
    const email=document.getElementById('auth-email').value, password=document.getElementById('auth-password').value;
    
    if(!email||!password){AuthState.error='Zadejte e-mail a heslo';render();return;}
    
    AuthState.loading=true; AuthState.error=''; render();
    
    try {
        let result;
        if (AuthState.isLoginView) {
            result = await window.supabase.auth.signInWithPassword({email,password});
        } else {
            result = await window.supabase.auth.signUp({email,password});
        }

        if(result.error) {
            AuthState.error = result.error.message;
        } else {
            if(!AuthState.isLoginView && !result.data.session){
                AuthState.error='Registrace úspěšná! Zkontrolujte e-mail a potvrďte registraci.'; 
                AuthState.isLoginView=true; 
            } else {
                AuthState.user=result.data.user;
                if (window.OneSignalDeferred) { OneSignalDeferred.push(function(OneSignal) { OneSignal.login(result.data.user.id); }); }
                const j = await tx('kv','readonly',s=>s.get('machines')); if (j) S.machines = JSON.parse(j);
            }
        }
    } catch (err) {
        AuthState.error = "Chyba sítě: " + err.message;
    } finally {
        AuthState.loading=false; 
        render();
    }
    return;
  }
  
  // LOGIKA PRO ODHLÁŠENÍ
  if(e.target.dataset.act==='logout'){
    if(confirm('Odhlásit se?')){ 
        await window.supabase.auth.signOut(); 
        AuthState.user=null; 
        S.machines=[]; 
        const db = await dbp;
        db.transaction(['kv', 'img'], 'readwrite').objectStore('kv').clear();
        db.transaction(['kv', 'img'], 'readwrite').objectStore('img').clear();
        render(); 
    }
    return;
  }

  // LOGIKA PRO POVOLENÍ OZNÁMENÍ
  if(e.target.dataset.act==='ask-notif'){
    if (window.OneSignalDeferred) {
      OneSignalDeferred.push(function(OneSignal) {
        OneSignal.Notifications.requestPermission();
      });
      toast('Zkontrolujte systémové okno pro povolení oznámení.');
    } else {
      toast('OneSignal se ještě nenačetl. Zkuste to za chvíli.');
    }
    return;
  }

  // === PŮVODNÍ LOGIKA ===
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,id=el.dataset.id,mid=el.dataset.m,d=S.sheet&&S.sheet.d;
  if(a==='asx'){if(e.target!==el&&el.classList.contains('ov'))return;S.as=null;return render()}
  if(a==='asi'){const x=S.as[+id];S.as=null;render();return x.f()}
  if(a==='zoom'){if(e.target.closest('.cl'))return;S.zoom=!S.zoom;return render()}
  if(a==='vclose'){S.viewer=null;S.zoom=false;return render()}
  if(a==='tab'){S.reset=1;S.tab=id;S.stack=[];return render()}
  if(a==='machine'){S.reset=1;S.stack.push({t:'m',id});return render()}
  if(a==='note'){S.reset=1;S.stack.push({t:'n',m:mid,id});return render()}
  if(a==='back'){S.reset=1;S.stack.pop();return render()}
  if(a==='addM')return openM();
  if(a==='newNote')return openN(id);
  if(a==='view'){if(id){S.viewer={id,cap:el.dataset.cap};S.zoom=false;render()}return}
  if(a==='menuM')return actions([{l:ic('pen',20)+'Upravit',f:()=>openM(id)},{l:ic('trash',20)+'Smazat stroj',c:'d',f:()=>delMachine(id)}]);
  if(a==='menuN')return actions([{l:ic('pen',20)+'Upravit',f:()=>openN(mid,M(mid).notes.find(n=>n.id===id))},{l:ic('trash',20)+'Smazat',c:'d',f:()=>delNote(mid,id)}]);
  if(a==='clr'){e.stopPropagation();const n=M(mid).notes.find(x=>x.id===id);n.reminderDate=null;await save();return render()}
  if(a==='ics'){const m=M(mid),n=m.notes.find(x=>x.id===id);return saveFile(`${n.title.replace(/[^\w-]+/g,'_')||'pripominka'}.ics`,new Blob([icsFile(m,n)],{type:'text/calendar'}))}
  if(a==='backup')return backup();
  if(a==='restore')return $('#restore').click();
  if(a==='cancel')return cancelSheet();
  if(a==='ok')return okSheet();
  if(a==='chip'){d.title=el.dataset.v;document.querySelector('[data-f=title]').value=d.title;$('#ok').classList.remove('dis');return}
  if(a==='pickM')return pick(n=>{if(d.photo&&d.photo!==d.orig)delImg(d.photo);d.photo=n});
  if(a==='pickN')return pick(n=>d.images.push(n));
  if(a==='rmImg'){d.images=d.images.filter(x=>x!==id);if(!d.orig.includes(id))delImg(id);return render()}
});
document.addEventListener('input',e=>{const f=e.target.dataset.f;if(!f||!S.sheet)return;const d=S.sheet.d;d[f]=e.target.type==='checkbox'?e.target.checked:e.target.value;
  if(f==='has')return render();const t=(S.sheet.k==='m'?d.name:d.title).trim();$('#ok').classList.toggle('dis',!t);if(f==='kind')render()});

/* ===== start ===== */
(async()=>{
  try {
    const { data: { session } } = await window.supabase.auth.getSession();
    if (session) {
      AuthState.user = session.user;
      if (window.OneSignalDeferred) { OneSignalDeferred.push(function(OneSignal) { OneSignal.login(session.user.id); }); }
      const j = await tx('kv','readonly',s=>s.get('machines')); if(j) S.machines = JSON.parse(j);
    }
  } catch(e) { console.error('Chyba při načítání session', e); }
  
  render();
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!S.sheet)render()});
})();
