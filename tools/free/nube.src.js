/* ---------- respaldo en la nube (cuenta gratis) ----------
   Offline-first: el punto de venta sigue guardando todo en este dispositivo.
   Con la cuenta activa, cada cambio se sube a la nube (aislado por usuario con RLS). */
(function(){
const NB_URL='__VB_SUPABASE_URL__',NB_KEY='__VB_SUPABASE_KEY__';
const NB_ON=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(NB_URL)&&NB_KEY.length>20;
if(!NB_ON)return;
const LS_SESS='vb-nube-sess',LS_PEND='vb-nube-pend';
const RUBROS=[['almacen_kiosco','Almacén / Kiosco'],['gastronomia','Gastronomía'],['indumentaria','Indumentaria'],['servicios','Servicios'],['otro','Otro']];
const PAISES=[['+54','🇦🇷 +54'],['+598','🇺🇾 +598'],['+56','🇨🇱 +56'],['+595','🇵🇾 +595'],['+591','🇧🇴 +591'],['+55','🇧🇷 +55'],['+51','🇵🇪 +51'],['+57','🇨🇴 +57'],['+52','🇲🇽 +52'],['+34','🇪🇸 +34'],['+1','🇺🇸 +1']];
const LEGAL='/legal#privacidad';
let sess=null,prof=null,busy=false,tSync=null,lastErr='',GOOGLE=false;
fetch(NB_URL+'/auth/v1/settings',{headers:{apikey:NB_KEY}}).then(r=>r.json()).then(j=>{GOOGLE=!!(j&&j.external&&j.external.google);}).catch(()=>{});
const jget=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
const jset=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const NBS=()=>{if(!S.nube)S.nube={on:false,last:0,salesUpTo:0};return S.nube;};
const hace=t=>{if(!t)return'nunca';const m=Math.round((Date.now()-t)/6e4);return m<1?'hace un momento':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':fD(t);};

/* --- API --- */
async function api(path,o){o=o||{};const h={apikey:NB_KEY,'Content-Type':'application/json'};
 if(o.auth!==false&&sess)h.Authorization='Bearer '+sess.access_token;Object.assign(h,o.h||{});
 const r=await fetch(NB_URL+path,{method:o.m||'GET',headers:h,body:o.b?JSON.stringify(o.b):undefined});
 const tx=await r.text();let d=null;try{d=tx?JSON.parse(tx):null;}catch(e){d=tx;}
 if(!r.ok){const e=new Error((d&&(d.msg||d.message||d.error_description||d.error))||('Error '+r.status));e.status=r.status;throw e;}return d;}
function keep(s){sess={access_token:s.access_token,refresh_token:s.refresh_token,exp:Date.now()+((s.expires_in||3600)-60)*1000,user:s.user||(sess&&sess.user)};jset(LS_SESS,sess);}
async function fresh(){if(!sess)return false;if(Date.now()<sess.exp)return true;
 try{keep(await api('/auth/v1/token?grant_type=refresh_token',{m:'POST',auth:false,b:{refresh_token:sess.refresh_token}}));return true;}
 catch(e){if(e.status===400||e.status===401){sess=null;jset(LS_SESS,null);}return false;}}
const uid=()=>sess&&sess.user&&sess.user.id;

/* --- sesión que vuelve de Google o del enlace del correo --- */
function fromHash(){const h=location.hash;if(!/access_token=/.test(h))return false;const q=new URLSearchParams(h.slice(1));
 keep({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_in:+q.get('expires_in')||3600});
 history.replaceState(null,'',location.pathname+location.search);return true;}
async function me(){const u=await api('/auth/v1/user');sess.user=u;jset(LS_SESS,sess);return u;}
async function loadProf(){const r=await api('/rest/v1/free_users?select=*&id=eq.'+uid());prof=r&&r[0]||null;return prof;}

/* --- sincronización --- */
const chunk=(a,n)=>{const o=[];for(let i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o;};
async function up(tab,rows){for(const c of chunk(rows,400))await api('/rest/v1/'+tab+'?on_conflict=user_id,id',{m:'POST',b:c,h:{Prefer:'resolution=merge-duplicates,return=minimal'}});}
async function sync(why){if(busy||!sess||!prof)return;if(!(await fresh()))return;busy=true;paint();const N=NBS(),U=uid(),ts=new Date().toISOString();
 try{
  const prods=S.products.map(p=>({user_id:U,id:p.id,name:String(p.name||'').slice(0,200)||'(sin nombre)',price:p.price|0,cost:p.cost|0,stock:+p.stock||0,barcode:p.code||null,data:p,updated_at:ts,deleted_at:null}));
  await up('free_products',prods);
  const cl=S.clients.map(c=>({user_id:U,id:c.id,name:String(c.name||'').slice(0,200)||'(sin nombre)',phone:c.phone||null,balance:typeof ccBal==='function'?(ccBal(c.id)|0):0,data:c,updated_at:ts,deleted_at:null}));
  await up('free_customers',cl);
  /* borrado lógico: lo que ya no está en este dispositivo se marca borrado en la nube */
  for(const [tab,list] of [['free_products',S.products],['free_customers',S.clients]]){
   const ids=new Set(list.map(x=>x.id));const cloud=await api('/rest/v1/'+tab+'?select=id&deleted_at=is.null');
   const gone=(cloud||[]).map(x=>x.id).filter(i=>!ids.has(i));
   for(const c of chunk(gone,100))await api('/rest/v1/'+tab+'?id=in.('+c.map(i=>'"'+String(i).replace(/"/g,'')+'"').join(',')+')',{m:'PATCH',b:{deleted_at:ts},h:{Prefer:'return=minimal'}});}
  const nuevas=S.sales.filter(s=>(s.ts||0)>(N.salesUpTo||0));
  await up('free_sales',nuevas.map(s=>({user_id:U,id:s.id,total_amount:s.total|0,payment_method:s.pay||null,items_json:s.items||[],data:s,created_at:new Date(s.ts||Date.now()).toISOString(),synced_at:ts})));
  if(nuevas.length)N.salesUpTo=Math.max(...nuevas.map(s=>s.ts||0));
  N.last=Date.now();N.on=true;
  await api('/rest/v1/free_backups?on_conflict=user_id',{m:'POST',b:{user_id:U,state:JSON.parse(JSON.stringify(S)),device:navigator.userAgent.slice(0,120),updated_at:ts},h:{Prefer:'resolution=merge-duplicates,return=minimal'}});
  lastErr='';save(false);
 }catch(e){lastErr=navigator.onLine?e.message:'sin internet';}
 busy=false;paint();}
function soon(ms){if(!sess||!prof)return;clearTimeout(tSync);tSync=setTimeout(()=>sync('auto'),ms==null?15000:ms);}

/* --- restaurar en un dispositivo nuevo --- */
async function cloudState(){const r=await api('/rest/v1/free_backups?select=state,updated_at&user_id=eq.'+uid());return r&&r[0]||null;}
function vacio(){return !S.products.length&&!S.sales.length&&!S.clients.length;}
async function ofrecerRestaurar(){const b=await cloudState();if(!b||!b.state)return false;
 const st=b.state;modal(`<h2>☁️ Tenés un respaldo en la nube</h2><p>Del ${esc(fDT(Date.parse(b.updated_at)))}: <b>${(st.products||[]).length}</b> productos, <b>${(st.sales||[]).length}</b> ventas y <b>${(st.clients||[]).length}</b> clientes.</p><p class="sm">Se van a cargar en este dispositivo.</p><div class="row"><button class="btn pr" data-rs>Restaurar mis datos</button><button class="btn" data-x>Ahora no</button></div>`,m=>{
  m.querySelector('[data-x]').onclick=close;
  m.querySelector('[data-rs]').onclick=()=>{const n=Object.assign({},st);delete n.nube;S=fix(n);NBS().on=true;NBS().salesUpTo=Math.max(0,...S.sales.map(s=>s.ts||0));NBS().last=Date.now();save();themeApply();close();start();toast('✔ Datos restaurados');};});return true;}

/* --- pantallas --- */
const opt=(l,v)=>l.map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${esc(t)}</option>`).join('');
function form(pre,google){pre=pre||{};const p=pre.pais||'+54';
 modal(`<h2>☁️ Creá tu cuenta de respaldo</h2><p class="sm" style="margin-top:-.2rem">Tus ventas e inventario seguros en la nube.</p>
 <form id="nbF" novalidate>
 <label class="f"><span>Nombre y apellido *</span><input class="in" id="nbN" autocomplete="name" placeholder="Ej.: Carlos Pérez" value="${esc(pre.name||'')}" ${google&&pre.name?'readonly':''} required></label>
 <label class="f"><span>WhatsApp / celular *</span><div style="display:flex;gap:.4rem"><select class="in" id="nbP" style="max-width:7.5rem">${opt(PAISES,p)}</select><input class="in" id="nbW" inputmode="numeric" autocomplete="tel-national" placeholder="Ej.: 387 4123456" value="${esc(pre.wa||'')}" required></div></label>
 <label class="f"><span>Correo electrónico *</span><input class="in" id="nbE" type="email" autocomplete="email" placeholder="tu@correo.com" value="${esc(pre.email||'')}" ${google?'readonly':''} required></label>
 <label class="f"><span>Rubro del negocio *</span><select class="in" id="nbR"><option value="">Elegí una opción</option>${opt(RUBROS,pre.rubro||'')}</select></label>
 <label style="display:flex;gap:.5rem;align-items:flex-start;margin:.5rem 0;font-size:.88rem"><input type="checkbox" id="nbT" ${pre.terms?'checked':''}> <span>Acepto los <a href="/legal" target="_blank" rel="noopener">términos</a> y la <a href="${LEGAL}" target="_blank" rel="noopener">política de privacidad</a>. *</span></label>
 <label style="display:flex;gap:.5rem;align-items:flex-start;margin:.2rem 0 .6rem;font-size:.88rem"><input type="checkbox" id="nbA" ${pre.partners?'checked':''}> <span>Quiero recibir ofertas de empresas aliadas de Vincular Business (opcional, podés darte de baja cuando quieras).</span></label>
 <p class="sm" id="nbErr" style="color:var(--no);min-height:1.2em;margin:.2rem 0"></p>
 <button class="btn pr" style="width:100%" id="nbGo">${google?'Terminar y respaldar datos':'Crear cuenta y respaldar datos'}</button>
 ${google||!GOOGLE?'':'<button type="button" class="btn" style="width:100%;margin-top:.5rem" id="nbG"><b style="color:#4285F4">G</b>&nbsp; Continuar con Google</button>'}
 </form>
 <p class="sm" style="margin-top:.8rem">🔒 Usamos tus datos para guardar tu respaldo y para avisarte novedades y mejoras de Vincular Business. Sólo los compartimos con empresas aliadas si marcás esa opción. <a href="${LEGAL}" target="_blank" rel="noopener">Más info</a></p>
 <div class="row" style="justify-content:flex-end"><button class="btn sm" data-x>Cancelar</button></div>`,m=>{
  m.querySelector('[data-x]').onclick=close;
  const g=m.querySelector('#nbG');if(g)g.onclick=()=>{jset(LS_PEND,read(m,true));location.href=NB_URL+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname);};
  m.querySelector('#nbF').onsubmit=async e=>{e.preventDefault();const d=read(m),err=check(d,google);const E=m.querySelector('#nbErr');if(err){E.textContent=err;return;}
   const b=m.querySelector('#nbGo');b.disabled=true;b.textContent='Un momento…';jset(LS_PEND,d);
   try{if(google){await alta(d);}else{await api('/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+location.pathname),{m:'POST',auth:false,b:{email:d.email,create_user:true,data:{full_name:d.name}}});codigo(d);}}
   catch(x){E.textContent=/rate|seconds/i.test(x.message)?'Esperá un minuto antes de pedir otro código.':'No se pudo continuar: '+x.message;b.disabled=false;b.textContent=google?'Terminar y respaldar datos':'Crear cuenta y respaldar datos';}};});}
function read(m,soft){const v=id=>{const e=m.querySelector(id);return e?(e.type==='checkbox'?e.checked:e.value.trim()):'';};
 return{name:v('#nbN'),pais:v('#nbP'),wa:v('#nbW').replace(/\D/g,''),email:v('#nbE').toLowerCase(),rubro:v('#nbR'),terms:v('#nbT'),partners:v('#nbA')};}
function check(d){if(d.name.length<3||!/\s/.test(d.name))return'Escribí tu nombre y apellido.';
 const full=d.pais.replace('+','')+d.wa;if(d.wa.length<6||full.length<8||full.length>15)return'Revisá el número de WhatsApp (sin 0 ni 15).';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email))return'Revisá el correo electrónico.';
 if(!d.rubro)return'Elegí el rubro de tu negocio.';if(!d.terms)return'Para crear la cuenta tenés que aceptar los términos y la privacidad.';return'';}
function codigo(d){modal(`<h2>📩 Revisá tu correo</h2><p>Te mandamos un correo a <b>${esc(d.email)}</b>. Abrilo <b>en este mismo dispositivo</b> y tocá el enlace para confirmar: vas a volver acá con el respaldo activado.</p>
 <p class="sm">¿No llegó? Mirá en «Spam» o «Promociones». Si el correo trae un código de 6 dígitos, también podés escribirlo acá:</p>
 <label class="f"><span>Código (opcional)</span><input class="in" id="nbC" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="font-size:1.6rem;letter-spacing:.4em;text-align:center" autofocus></label>
 <p class="sm" id="nbErr" style="color:var(--no);min-height:1.2em"></p>
 <button class="btn pr" style="width:100%" id="nbOk">Confirmar</button>
 <div class="row" style="justify-content:space-between;margin-top:.6rem"><button class="btn sm" id="nbBack">← Corregir datos</button><button class="btn sm" id="nbRe">Reenviar código</button></div>`,m=>{
  const E=m.querySelector('#nbErr'),C=m.querySelector('#nbC');
  m.querySelector('#nbBack').onclick=()=>form(d);
  m.querySelector('#nbRe').onclick=async()=>{try{await api('/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+location.pathname),{m:'POST',auth:false,b:{email:d.email,create_user:true}});toast('Código reenviado');}catch(x){E.textContent='Esperá un minuto antes de pedir otro código.';}};
  const ok=async()=>{const t=C.value.replace(/\D/g,'');if(t.length<6){E.textContent='Son 6 dígitos.';return;}
   try{keep(await api('/auth/v1/verify',{m:'POST',auth:false,b:{type:'email',email:d.email,token:t}}));await alta(d);}
   catch(x){E.textContent=/expired|invalid/i.test(x.message)?'El código no es válido o venció. Pedí otro.':'No se pudo confirmar: '+x.message;}};
  m.querySelector('#nbOk').onclick=ok;C.onkeydown=e=>{if(e.key==='Enter')ok();};});}
async function alta(d){const u=sess.user||await me();
 const row={id:u.id,full_name:d.name,whatsapp:d.pais==='+54'?'+549'+d.wa.replace(/^0/,'').replace(/^9/,''):d.pais+d.wa,email:(u.email||d.email).toLowerCase(),business_category:d.rubro,business_name:S.biz.name||null,tax_id_cuit:S.biz.cuit||null,
  auth_provider:(u.app_metadata&&u.app_metadata.provider)==='google'?'google':'email',consent_terms:true,consent_partners:!!d.partners,consent_at:new Date().toISOString()};
 await api('/rest/v1/free_users?on_conflict=id',{m:'POST',b:row,h:{Prefer:'resolution=merge-duplicates,return=minimal'}});
 jset(LS_PEND,null);await loadProf();
 if(vacio()&&await ofrecerRestaurar())return;
 NBS().salesUpTo=0;await sync('alta');listo();}
function listo(){const N=NBS();modal(`<div style="text-align:center"><div style="font-size:3rem;line-height:1">✅</div><h2>¡Respaldo activado con éxito!</h2><p>Tus ventas y productos ahora están seguros en la nube.</p>
 <p class="sm"><b>Sincronización automática: ${lastErr?'con error':'activa'}</b> · Último respaldo: ${hace(N.last)}</p>${lastErr?`<p class="sm" style="color:var(--no)">${esc(lastErr)}. Se reintenta solo.</p>`:''}
 <button class="btn pr" style="width:100%" data-gv>Ir a Ventas / Ver mi caja</button></div>`,m=>{m.querySelector('[data-gv]').onclick=()=>{close();go('vender');};});banners();}
function estado(){const N=NBS();modal(`<h2>☁️ Respaldo en la nube</h2><p><b>${esc(prof.full_name)}</b> · ${esc(prof.email)}</p>
 <p class="sm">Sincronización automática: <b>${lastErr?'con error':busy?'subiendo…':'activa'}</b> · Último respaldo: <b>${hace(N.last)}</b></p>${lastErr?`<p class="sm" style="color:var(--no)">${esc(lastErr)}</p>`:''}
 <div class="row"><button class="btn pr" data-now>Respaldar ahora</button><button class="btn" data-out>Cerrar sesión en este dispositivo</button><button class="btn" data-x>Listo</button></div>
 <p class="sm" style="margin-top:.7rem">Si cambiás de computadora o celular, entrá a <b>${esc(location.host)}/gratis/usar</b> y tocá «Respaldar en la nube» con el mismo correo: vas a poder recuperar todo.</p>`,m=>{
  m.querySelector('[data-x]').onclick=close;m.querySelector('[data-now]').onclick=async()=>{await sync('manual');estado();};
  m.querySelector('[data-out]').onclick=()=>{sess=null;prof=null;jset(LS_SESS,null);NBS().on=false;save(false);close();banners();toast('Sesión cerrada. Tus datos siguen en este dispositivo.');};});}
function abrir(){if(sess&&prof)return estado();const p=jget(LS_PEND)||{};form({name:p.name,pais:p.pais,wa:p.wa,email:p.email,rubro:p.rubro,terms:p.terms,partners:p.partners});}
window.vbNube=abrir;

/* --- indicador y banner --- */
function paint(){const e=document.getElementById('nbChip');if(!e)return;const N=NBS();
 if(sess&&prof){e.hidden=false;e.textContent=busy?'☁️ Subiendo…':lastErr?'☁️ Sin conexión':'☁️ Respaldado '+hace(N.last);e.title='Respaldo en la nube';}else{e.hidden=false;e.textContent='☁️ Respaldar';e.title='Activar respaldo en la nube';}}
const _ban=banners;banners=function(){_ban();if(sess&&prof&&svOk){const bx=document.getElementById('banners');if(bx)bx.querySelectorAll('.bn').forEach(n=>{if(n.querySelector('[data-bk]'))n.remove();});}if(!S.setup.done||(sess&&prof))return;if(cur!=='inicio'&&cur!=='vender'&&cur!=='caja')return;
 const box=document.getElementById('banners');if(!box||box.querySelector('[data-nb]'))return;
 box.insertAdjacentHTML('afterbegin',`<div class="bn up" data-nb><span>☁️ <b>¡Resguardá tus ventas gratis!</b> Creá tu cuenta para no perder tus datos nunca.</span><button class="btn sm pr" data-nbgo>Respaldar en la nube</button></div>`);};
document.getElementById('banners').addEventListener('click',e=>{if(e.target.closest('[data-nbgo]'))abrir();});
/* acceso desde Configuración */
const _cfg=V.config;V.config=function(){_cfg();const v=document.getElementById('view');if(!v||v.querySelector('#nbCfg'))return;const g=v.querySelector('.grid')||v;
 g.insertAdjacentHTML('afterbegin',`<div class="card" id="nbCfg"><h3 style="margin-top:0">☁️ Respaldo en la nube</h3><p class="sm">${sess&&prof?'Activo · último respaldo '+hace(NBS().last):'Guardá tus ventas, productos y clientes en la nube, gratis. Si se rompe o cambiás la computadora, los recuperás.'}</p><button class="btn ${sess&&prof?'':'pr'}" id="nbCfgB">${sess&&prof?'Ver respaldo':'Respaldar en la nube'}</button></div>`);
 v.querySelector('#nbCfgB').onclick=abrir;};
/* cada guardado programa una subida */
const _save=save;save=function(chg){_save(chg);if(chg!==false)soon();};
setInterval(()=>soon(0),5*60*1000);window.addEventListener('online',()=>soon(2000));

/* --- arranque --- */
(async function(){const chip=document.createElement('button');chip.id='nbChip';chip.type='button';chip.className='btn sm';chip.style.cssText='margin-left:.4rem;white-space:nowrap';chip.onclick=abrir;
 const tb=document.getElementById('thBtn');if(tb&&tb.parentNode)tb.parentNode.insertBefore(chip,tb);
 const back=fromHash();if(!back)sess=jget(LS_SESS);paint();if(!sess)return;
 try{if(!(await fresh()))return paint();if(back||!sess.user)await me();await loadProf();}catch(e){return paint();}
 if(!prof){const u=sess.user||{},m=u.user_metadata||{},p=jget(LS_PEND)||{};
  if(p.terms&&p.email&&u.email&&p.email===String(u.email).toLowerCase()&&!check(p)){try{await alta(p);return;}catch(e){}}
  form({name:m.full_name||m.name||p.name,email:u.email,pais:p.pais,wa:p.wa,rubro:p.rubro,terms:p.terms,partners:p.partners},true);return;}
 paint();banners();if(back&&vacio()&&await ofrecerRestaurar())return;if(back)listo();soon(3000);})();
})();
