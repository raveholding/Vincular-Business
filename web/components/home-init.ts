// @ts-nocheck
// Interacciones de la portada: tablet por rubros, antes/después, rubros, planes y pasarelas. Devuelve la función de limpieza.
export function initHome(): () => void {

const IMG={"s_fiados": "/assets/v3/s_fiados.webp", "s_caja": "/assets/v3/s_caja.webp", "s_stock": "/assets/v3/s_stock.webp", "vender": "/assets/v3/vender.webp?v=2", "caja": "/assets/v3/caja.webp?v=2", "stock": "/assets/v3/stock.webp?v=2", "tienda": "/assets/v3/tienda.webp?v=2", "clientes": "/assets/v3/clientes.webp?v=2", "g_ginicio": "/assets/v3/g_ginicio.webp", "m_inicio": "/assets/v3/m_inicio.webp?v=2", "c_vender": "/assets/v3/c_vender.webp?v=2", "d_inicio": "/assets/v3/d_inicio.webp?v=2", "g_inicio": "/assets/v3/g_inicio.webp", "g_progreso": "/assets/v3/g_progreso.webp"},LOGOS=["/assets/v3/logo-1.webp", "/assets/v3/logo-2.webp", "/assets/v3/logo-3.webp", "/assets/v3/logo-4.webp", "/assets/v3/logo-5.webp", "/assets/v3/logo-6.webp", "/assets/v3/logo-7.webp"];
document.querySelectorAll('img[data-i]').forEach(m=>m.src=IMG[m.dataset.i]);
document.getElementById('logos').innerHTML=[...LOGOS,...LOGOS].map(s=>`<img src="${s}" alt="">`).join('');
const lgT=document.getElementById('logos');let lgX=0,lgP=false,lgRaf=0,lgLast=0;
lgT.parentElement.addEventListener('pointerenter',()=>lgP=true);lgT.parentElement.addEventListener('pointerleave',()=>lgP=false);
const lgStep=(ts)=>{const dt=lgLast?Math.min(ts-lgLast,50):0;lgLast=ts;const half=lgT.scrollWidth/2;if(!lgP&&!document.hidden&&half>0){lgX-=dt*0.05;if(-lgX>=half)lgX+=half;lgT.style.transform=`translate3d(${lgX}px,0,0)`}lgRaf=requestAnimationFrame(lgStep)};lgRaf=requestAnimationFrame(lgStep);
const $=id=>document.getElementById(id);
const OBS=[];const mkObs=(cb,o)=>{const x=new IntersectionObserver(cb,o);OBS.push(x);return x};
['pills','per','bpills','rtabs','dnav'].forEach(id=>{const e=$(id);if(e)e.innerHTML=''});
/* ===== HERO: tablet con demos por rubro ===== */
const R=[
 {k:'Comercios',i:'vender',s:'Mostrador',t:'Cobrás rápido y cerrás la caja sin diferencias',d:'Lector, balanza y todos los medios de pago en una pantalla.'},
 {k:'Gimnasios',i:'g_ginicio',s:'Gimnasios',t:'Cada socio con su app: QR, rutina y comidas',d:'Ingreso con cuota al día, avisos de vencimiento y progreso.',tag:'App del socio',ph:1},
 {k:'Mayoristas',i:'m_inicio',s:'Mayoristas',t:'Precio por unidad, display y bulto, sin planillas',d:'Pedidos, remitos y saldos por cliente al día.'},
 {k:'Carnicerías',i:'c_vender',s:'Balanza conectada',t:'El peso entra solo al ticket, sin errores de kilos',d:'Precio por kilo, PLU, etiqueta y merma por corte.'},
 {k:'Tienda online',i:'tienda',s:'Tienda online',t:'Vendé también con el local cerrado',d:'Catálogo en el celular y pedido por WhatsApp, con el mismo stock.'}];
const scr=$('scr'),cap=$('cap').firstElementChild,pills=$('pills'),phs=$('phs');
scr.innerHTML=R.map(r=>`<img data-i="${r.i}" alt="${r.k}">`).join('');
scr.querySelectorAll('img').forEach(m=>m.src=IMG[m.dataset.i]);
const imgs=[...scr.children];let hi=0,timer,vis=true;const T=5200;
R.forEach((r,k)=>{const b=document.createElement('button');b.innerHTML=r.k+(r.tag?` <b>${r.tag}</b>`:'');b.onclick=()=>{go(k);restart()};pills.appendChild(b)});
function go(k){hi=k;imgs.forEach((m,j)=>m.classList.toggle('on',j===k));[...pills.children].forEach((b,j)=>b.classList.toggle('on',j===k));phs.classList.toggle('on',!!R[k].ph);
 cap.classList.add('out');setTimeout(()=>{cap.querySelector('small').textContent=R[k].s;cap.querySelector('strong').textContent=R[k].t;cap.querySelector('p').textContent=R[k].d;cap.classList.remove('out')},280)}
function restart(){clearInterval(timer);if(vis&&!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go((hi+1)%R.length),T)}
go(0);restart();
const hero=$('hero');
mkObs(([e])=>{vis=e.isIntersecting;hero.classList.toggle('paused',!vis);vis?restart():clearInterval(timer)},{threshold:.05}).observe(hero);
const onVis=()=>{vis=!document.hidden;hero.classList.toggle('paused',!vis);vis?restart():clearInterval(timer)};document.addEventListener('visibilitychange',onVis);
const tab=$('tab');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){let raf;hero.addEventListener('pointermove',e=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;tab.style.transform=`rotateY(${x*3}deg) rotateX(${-y*2}deg)`})})}
/* ===== ANTES / DESPUÉS ===== */
const B=[
 {k:'/fiados',i:'s_fiados',m:`<div class="mock paper" style="position:absolute"><div>Juan Pérez — 4.500</div><div>Marta — 12.000 <span class="q">¿pagó?</span></div><div><s>Don Ruiz — 8.200</s> 5.000</div><div>Nené — 2.300 <span class="q">???</span></div><div>Carlos — 15.800</div></div>`,
  a:[['.paper .q','Nadie avisa quién debe','u'],['.paper s','Saldos tachados y reescritos','d']],o:[[[74.9,20,17.4,7.7],'Deuda total siempre al día','d'],[[85.6,34.3,7.5,43.1],'Cta. cte. de cada cliente','d'],[[77,12.9,9.6,3.4],'Aviso por WhatsApp en un toque','u']]},
 {k:'/caja',i:'s_caja',m:`<div class="mock calc" style="position:absolute"><div class="v-n">Ayer:<br>+ 184.500<br>- 12.000 (¿?)</div><div class="d">0.000,00</div><div class="big">¡Faltan $2.300!</div></div>`,
  a:[['.calc .big','Cierre con diferencias','u'],['.calc .v-n','Sin saber quién cobró qué','d']],o:[[[93,22.4,5.8,4.3],'Corte X y cierre Z en un paso','d'],[[58.5,60.5,40.3,22],'Cada peso con su responsable','u']]},
 {k:'/stock',i:'s_stock',m:`<div class="mock sheet" style="position:absolute"><table><tr><th></th><th>A · Producto</th><th>B · Stock</th><th>C · Precio</th></tr><tr><td>1</td><td>Yerba 1 kg</td><td class="r">0 ??</td><td class="y">4.200</td></tr><tr><td>2</td><td>Aceite 900 ml</td><td>12</td><td class="y">3.100 (viejo)</td></tr><tr><td>3</td><td>Fideos</td><td class="r">-3</td><td>1.150</td></tr><tr><td>4</td><td>Harina 000</td><td>8</td><td class="y">?</td></tr></table></div>`,
  a:[['.sheet td.r','Planilla desactualizada','u'],['.sheet td.y','Precios uno por uno','d']],o:[[[72.9,25.7,6.6,22],'Stock bajo','ul'],[[55,25.7,17.9,22],'Precio y margen','u']]}];
const ba=$('ba'),baf=$('baf'),bbf=$('bbf'),bp=$('bpills');let cur=0;
B.forEach((s,k)=>{const b=document.createElement('button');b.textContent=s.k;b.onclick=()=>show(k);bp.appendChild(b)});
const chip=(c,cls)=>`<span class="co ${cls} ${c[3]}" style="${c[3]==='r'?'left':'right'}:${c[3]==='r'?c[1]:100-c[1]-0}%;top:${c[2]}%">${c[0]}</span>`;
function show(k){cur=k;const s=B[k];[...bp.children].forEach((b,j)=>b.classList.toggle('on',j===k));
 const mk=(r,c,t,d,k)=>`<i class="mk ${k} ${d}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"><span>${t}</span></i>`;
 baf.innerHTML=`<img src="${IMG[s.i]}" alt="">`+s.o.map(c=>mk(c[0],0,c[1],c[2],'ok')).join('');
 bbf.innerHTML=s.m;
 const place=()=>{const br=ba.getBoundingClientRect();bbf.querySelectorAll('.mk').forEach(e=>e.remove());s.a.forEach(c=>{const el=bbf.querySelector(c[0]);if(!el)return;const r=el.getBoundingClientRect(),P=6;bbf.insertAdjacentHTML('beforeend',mk([(r.left-br.left-P)/br.width*100,(r.top-br.top-P)/br.height*100,(r.width+2*P)/br.width*100,(r.height+2*P)/br.height*100],0,c[1],c[2],'no'))})};
 requestAnimationFrame(place);if(!window.__baR){window.__baR=1;addEventListener('resize',()=>place())}}
show(0);
/* las marcas verdes (después) aparecen sólo cuando la cortina ya dejó ver esa parte, igual que las naranjas (antes) */
const mkVis=()=>{const p=parseFloat(ba.style.getPropertyValue('--p')||getComputedStyle(ba).getPropertyValue('--p'))||45;baf.querySelectorAll('.mk').forEach(m=>{const l=parseFloat((m as HTMLElement).style.left);(m as HTMLElement).classList.toggle('vh',!(l>=p-.5))})};
new MutationObserver(mkVis).observe(ba,{attributes:true,attributeFilter:["style"]});new MutationObserver(mkVis).observe(baf,{childList:true});mkVis();
function setP(x){const r=ba.getBoundingClientRect();let p=(x-r.left)/r.width*100;p=Math.max(4,Math.min(96,p));ba.style.setProperty('--p',p)}
let drag=false;ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);setP(e.clientX)});ba.addEventListener('pointermove',e=>{if(drag)setP(e.clientX)});['pointerup','pointercancel'].forEach(t=>ba.addEventListener(t,()=>drag=false));
let swept=false;mkObs(([e])=>{if(e.isIntersecting&&!swept&&!matchMedia('(prefers-reduced-motion:reduce)').matches){swept=true;let t=0;const f=()=>{t+=.02;ba.style.setProperty('--p',45+Math.sin(t*Math.PI*2)*12*(1-t));if(t<1)requestAnimationFrame(f);else ba.style.setProperty('--p',45)};f()}},{threshold:.5}).observe(ba);
/* ===== RUBROS ===== */
const RB=[
 ['Comercios',['Precios desactualizados en la góndola','Fiados anotados en un cuaderno','No sabés cuánto ganaste en el día'],['Precios y etiquetas al día en un paso','Cuenta corriente con aviso por WhatsApp','Resumen de ventas y ganancia al cerrar la caja']],
 ['Carnicerías',['Pesar, anotar y cobrar a mano, con errores de kilos','Precio por kilo distinto según cuánto lleva el cliente','Merma y stock en kilos que nadie controla'],['La balanza pasa el peso sola al ticket, con etiqueta y PLU','Precio por kilo según la cantidad: desde 5 kg, caja o bulto','Stock en kilos y merma registrada por corte']],
 ['Mayoristas',['Pedidos por WhatsApp que se pierden','Remitos a mano y errores al armar','Deudas de clientes difíciles de seguir'],['Preventa con el celular y pedidos ordenados','Armado, remito y factura en el mismo circuito','Saldos y cobranzas al día por cliente']],
 ['Gimnasios y estética',['Cuotas vencidas sin cobrar','Turnos que se pisan','Clientes que no vuelven'],['Aviso automático de cuota y cobranza','Agenda online con recordatorios','Club de clientes y promociones']],
 ['Gastronomía',['Comandas en papel que se traspapelan','Mesas que no cierran con la caja','Insumos que se terminan sin aviso'],['Comandas directo a cocina y barra','Cada mesa cobrada y en la caja del turno','Stock por receta con aviso de faltantes']],
 ['Talleres',['Presupuestos que nadie aprueba por escrito','No sabés qué se le hizo a cada vehículo','Repuestos sin control'],['Presupuesto aprobado por WhatsApp','Historial completo por patente','Repuestos descontados de cada orden']],
 ['Salud',['Historias clínicas en papel','Obras sociales que debitan sin aviso','Sala de espera desordenada'],['Historia clínica y odontograma en un toque','Copago al cobrar y control de débitos','Sala de espera en vivo y recordatorios']]];
const rt=$('rtabs'),cmp=$('cmp');
RB.forEach((r,k)=>{const b=document.createElement('button');b.textContent=r[0];b.onclick=()=>rb(k);rt.appendChild(b)});
function rb(k){[...rt.children].forEach((b,j)=>b.classList.toggle('on',j===k));const r=RB[k];cmp.innerHTML=`<div class="v-hoy"><h3>Hoy</h3><ul>${r[1].map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="v-con"><h3>Con Vincular Business</h3><ul>${r[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
rb(0);

/* ===== PLANES ===== */
const EP=[['Base','Ordená tu negocio',62500,'Incluye',['Punto de venta, lector y balanza','Caja, stock, compras y proveedores','Clientes, fiado y factura ARCA','Funciona sin internet y sin luz','Usuarios con permisos y auditoría']],['Crecer','Sumá un canal',87500,'Todo Base, y además',['1 módulo a elección','Club y cupones, equipo, logística, tienda online o paquete de tu rubro']],['Pro','Manejalo con datos',119000,'Todo Base, y además',['3 módulos a elección','Launch Pad y centro inteligente','Finanzas: resultados, flujo y gastos','Cartelera TV y notificaciones push','Sistema personalizado de tu rubro']],['Total','Todo el sistema',175000,'Todo Pro, y además',['Todos los módulos','Asistente con IA por voz y escrito','Lee facturas de proveedores con IA','Contabilidad completa y bots','Prioridad en soporte']]];
const PE=[['2 años',.25,24],['Anual',.2,12],['Semestral',.1,6],['Trimestral',.05,3],['Mensual',0,1]];
const per=$('per'),esc=$('esc4'),fm=n=>'$ '+Math.round(n).toLocaleString('es-AR');
PE.forEach((p,k)=>{const b=document.createElement('button');b.innerHTML=`<b>${p[0]}</b><small>${p[1]?'−'+p[1]*100+'%':'sin dto.'}</small>`;b.onclick=()=>pr(k);per.appendChild(b)});
function pr(k){[...per.children].forEach((b,j)=>b.classList.toggle('on',j===k));const [,d,m]=PE[k];
 esc.innerHTML=EP.map((p,i)=>{const mes=p[2]*(1-d);return `<article class="e4${i===2?' hot':''}">${i===2?'<span class="tg">Recomendado</span>':''}<span class="v-n">${i+1}</span><h3>${p[0]}</h3><p class="lema">${p[1]}</p><div class="pbox"><div class="pm">${fm(mes)}<span> /mes</span></div><div class="was">${d?`<s>${fm(p[2])}</s> mes a mes`:'&nbsp;'}</div><div class="pt">${m===1?'Se paga por mes':`Total ${fm(mes*m)} por ${m} meses`}</div></div><div class="sm">${p[3]}</div><ul>${p[4].map(x=>`<li>${x}</li>`).join('')}</ul></article>`}).join('')}
pr(0);
const dtr=$('dtr'),dnav=$('dnav'),dsl=$('dsl'),DS=[...dtr.children];let di=0,dT,dHover=false;
DS.forEach((s,k)=>{const b=document.createElement('button');b.textContent=s.querySelector('b').textContent.split(',')[0];b.onclick=()=>{dgo(k);dRe()};dnav.appendChild(b)});
function dmark(){[...dnav.children].forEach((b,j)=>b.classList.toggle('on',j===di))}
function dgo(k){di=(k+DS.length)%DS.length;dsl.scrollTo({left:di*dsl.clientWidth,behavior:'smooth'});dmark()}
let dsc;dsl.addEventListener('scroll',()=>{const n=Math.round(dsl.scrollLeft/dsl.clientWidth);if(n!==di){di=n;dmark()}clearTimeout(dsc);dsc=setTimeout(dRe,4000)},{passive:true});
function dRe(){clearInterval(dT);dT=setInterval(()=>{if(!dHover&&!document.hidden)dgo(di+1)},5500)}
dsl.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')dHover=true});dsl.addEventListener('pointerleave',()=>dHover=false);
dgo(0);dRe();
/* ===== VISOR DE DEMOS: se abren dentro de la web y se cierran para seguir ===== */
let vis2=null;const WAN='5493874484132';
function cerrarVisor(){if(!vis2)return;vis2.remove();vis2=null;document.documentElement.style.overflow='';clearInterval(dT);dRe()}
function abrirVisor(url,nombre){cerrarVisor();clearInterval(dT);
 const msg=encodeURIComponent('Hola! Probé la demo de '+nombre+' y quiero el sistema para mi negocio.');
 const v=document.createElement('div');v.className='vvisor';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Demo: '+nombre);
 v.innerHTML=`<div class="vv-bar"><div class="vv-t"><b>Demo · ${nombre}</b><span>Datos de ejemplo: tocá todo, nada es real.</span></div><a class="vv-cta" href="https://wa.me/${WAN}?text=${msg}" target="_blank" rel="noopener">Quiero este sistema</a><button type="button" class="vv-x" aria-label="Cerrar la demo y volver a la web">Cerrar ✕</button></div><div class="vv-frame"><iframe src="${url}" title="Demo ${nombre}" allow="clipboard-write; fullscreen"></iframe></div>`;
 document.body.appendChild(v);vis2=v;document.documentElement.style.overflow='hidden';
 v.querySelector('.vv-x').addEventListener('click',cerrarVisor);v.querySelector('.vv-x').focus()}
const onKey=e=>{if(e.key==='Escape')cerrarVisor()};document.addEventListener('keydown',onKey);
dsl.parentElement.addEventListener('click',e=>{const a=e.target.closest('a.ds,a.dc,a.dr');if(!a)return;e.preventDefault();abrirVisor(a.getAttribute('href'),(a.dataset.t||a.querySelector('b').textContent))});

document.querySelectorAll('.nfc').forEach(el=>mkObs(([e])=>el.classList.toggle('paused',!e.isIntersecting)).observe(el));
return()=>{cerrarVisor();document.removeEventListener('keydown',onKey);clearInterval(timer);clearInterval(dT);cancelAnimationFrame(lgRaf);OBS.forEach(o=>o.disconnect());document.removeEventListener('visibilitychange',onVis)};
}
