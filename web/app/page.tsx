import { DemoVisor } from '@/components/DemoVisor';
import { Icono, Logo } from '@/components/Icono';
import { Tema, MenuMovil, Planes, Rubros } from '@/components/Interactivo';
import { Chat } from '@/components/Chat';
import { BotonPrueba, Prueba } from '@/components/Prueba';
import {
  CONTACTO, WA_PRUEBA, wa, DEMOS, demoUrl, BASE, PAQUETES, INCLUYE_TODOS, ADICIONALES, CRECER, CLIENTES, PREGUNTAS, PORTAL, SOPORTE, FUNDADORES,
  VISTAS, CONTINUIDAD, CONTINUIDAD_NOTA, NFC_USOS, NFC_INCLUYE, MATRIZ, PLANES,
} from '@/lib/sitio';

const NAV = [
  { href: '#demos', txt: 'Demos' },
  { href: '#siempre', txt: 'Sin internet' },
  { href: '#funciones', txt: 'Funciones' },
  { href: '#planes', txt: 'Planes' },
  { href: '#nosotros', txt: 'Cómo trabajamos', sec: true },
  { href: '#preguntas', txt: 'Preguntas', sec: true },
  { href: '/gratis', txt: 'POS gratis' },
];

function Encabezado({ n, etq, children, sub }: { n: string; etq: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className="sec-head">
      <p className="sec-num"><span>{n}</span>{etq}</p>
      <h2>{children}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

function Celda({ v }: { v: boolean | string }) {
  if (v === true) return <span className="mx-si"><Icono n="check" /><span className="solo-lector">Incluido</span></span>;
  if (v === false) return <span className="mx-no"><span aria-hidden="true">—</span><span className="solo-lector">No incluido</span></span>;
  return <span className="mx-txt">{v}</span>;
}

export default function Inicio() {
  return (
    <>
      <a className="saltar" href="#main">Saltar al contenido</a>
      <header className="top">
        <div className="wrap top-in">
          <a href="#inicio" aria-label="Vincular Business, ir al inicio"><Logo /></a>
          <nav className="nav" aria-label="Secciones">
            {NAV.filter((e) => !('sec' in e)).map((e) => <a key={e.href} href={e.href}>{e.txt}</a>)}
          </nav>
          <div className="top-acc">
            <Tema />
            <a className="ingresar ocultar-movil" href={PORTAL} target="_blank" rel="noopener noreferrer">Ingresar</a>
            <BotonPrueba className="btn btn-pri btn-chico">Probá gratis</BotonPrueba>
            <MenuMovil enlaces={NAV} />
          </div>
        </div>
      </header>

      <main id="main">
        {/* ---------- Portada ---------- */}
        <section id="inicio" className="hero">
          <div className="wrap hero-in">
            <div>
              <p className="pastilla">14 días gratis · sin tarjeta</p>
              <h1>Vendé más, <em>en el local y online.</em></h1>
              <p className="h1-sub">Tu solución integral para el crecimiento empresarial.</p>
              <p className="lead">Atraé clientes, cerrá ventas y hacé que vuelvan. Tienda online, Club de clientes, WhatsApp, caja, stock y factura ARCA en un solo sistema.</p>
              <div className="ctas">
                <BotonPrueba className="btn btn-pri"><Icono n="msg" />Probalo gratis 14 días</BotonPrueba>
                <a className="btn btn-sec" href="#demos"><Icono n="play" />Ver las demos</a>
              </div>
              <p className="micro">Sin tarjeta. Te lo dejamos listo con tus productos.</p>
            </div>
            <div className="panel-demo" aria-label="Ejemplo del resumen del día (datos de ejemplo)">
              <div className="pd-top"><span>Resumen de hoy</span><span className="pd-ok">● Sincronizado</span></div>
              <div className="pd-kpis">
                <div><small>Ventas</small><b>$ 486.900</b><i className="sube">+12 %</i></div>
                <div><small>Ganancia</small><b>$ 131.400</b><i className="sube">+8 %</i></div>
                <div><small>Tickets</small><b>142</b><i>promedio $ 3.429</i></div>
              </div>
              <div className="pd-barras" aria-hidden="true">
                {[38, 52, 46, 64, 58, 80, 72, 92, 68, 76, 88, 70].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
              </div>
              <ul className="pd-lista">
                <li><span>Caja 1 · Efectivo</span><b>$ 212.300</b></li>
                <li><span>Transferencias y QR</span><b>$ 198.600</b></li>
                <li><span>Cuenta corriente</span><b>$ 76.000</b></li>
              </ul>
              <p className="pd-pie">Datos de ejemplo</p>
            </div>
          </div>
          <div className="wrap vital" aria-label="Lo que más problemas resuelve">
            <article><Icono n="wifi" /><h3>Sin luz y sin internet, igual vendés</h3><p>Cobrás desde el celular y todo se sincroniza solo.</p></article>
            <article><Icono n="phone" /><h3>Transferencia confirmada al instante</h3><p>Aviso en pantalla y por voz: la plata ya impactó.</p></article>
            <article><Icono n="scale" /><h3>Balanzas y lectores conectados</h3><p>El peso y el código entran solos al ticket.</p></article>
            <article><Icono n="receipt" /><h3>Factura electrónica ARCA</h3><p>Facturás desde la misma caja, sin otro programa.</p></article>
          </div>
          <div className="wrap crecer">
            <h2 className="crecer-tit">Un sistema pensado para que <em>vendas más</em></h2>
            <div className="crecer-grid">
              {CRECER.map((c) => (
                <article key={c.t} className="crecer-card">
                  <Icono n={c.i} className="ic-color" />
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 01 Así se ve ---------- */}
        <section id="vistazo" className="sec">
          <div className="wrap">
            <Encabezado n="01" etq="De un vistazo" sub="Lo que más pesa al decidir: vender rápido, no frenar nunca, vender online, que vuelvan y ver tu negocio.">
              Cinco cosas que <em>vas a notar el primer día</em>
            </Encabezado>
            <div className="vistas">
              {VISTAS.map((v) => (
                <figure key={v.id} className={`vista vista-${v.id}`}>
                  {v.img
                    ? <img src={v.img} alt={v.t} loading="lazy" width={960} height={600} />
                    : (
                      <div className="vista-dib" aria-hidden="true">
                        <Icono n={v.i} className="ic-color" />
                        <ul>{v.items.map((t) => <li key={t}><Icono n="check" />{t}</li>)}</ul>
                      </div>
                    )}
                  <figcaption><h3>{v.t}</h3><p>{v.d}</p></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 02 Demos ---------- */}
        <section id="demos" className="sec">
          <div className="wrap">
            <Encabezado n="02" etq="Demos" sub="Elegí la de tu rubro y recorrela con datos de ejemplo. Sin registrarte.">
              Probalo vos mismo, <em>sin registrarte</em>
            </Encabezado>
            <div className="demos">
              {DEMOS.map((d) => (
                <article key={d.id} className={d.destacado ? 'demo demo-dest' : 'demo'}>
                  {d.destacado && <p className="demo-badge">{d.destacado}</p>}
                  {d.img && <img className="demo-img" src={d.img} alt={`Captura de la demo de ${d.nombre}`} loading="lazy" width={960} height={600} />}
                  <div className="demo-top">
                    <h3>{d.nombre}</h3>
                    {d.estado === 'pronto' && <span className="etiqueta">Muy pronto</span>}
                  </div>
                  <p className="modelo">{d.modelo}</p>
                  <p className="ejemplos">{d.ejemplos}</p>
                  <ul>{d.puntos.map((p) => <li key={p}><Icono n="check" />{p}</li>)}</ul>
                  {d.estado === 'lista'
                    ? <><DemoVisor nombre={d.nombre} url={demoUrl(d)} acceso={d.acceso} />{d.acceso && <p className="demo-acceso">{d.acceso}</p>}{d.extra && <a className="btn btn-sec btn-block" href={d.extra.url} target="_blank" rel="noopener noreferrer">{d.extra.txt}<Icono n="arrow" /></a>}</>
                    : <a className="btn btn-sec btn-block" href={wa(`Hola! Quiero ver la demo de ${d.nombre} del Sistema Vincular Business.`)} target="_blank" rel="noopener noreferrer">Pedir demo guiada<Icono n="arrow" /></a>}
                </article>
              ))}
            </div>
            <p className="aclara">Datos de ejemplo: no emiten facturas reales ni se conectan con bancos ni ARCA.</p>
            <a className="gratis-cta" href="/gratis"><span><b>¿Recién empezás?</b> Usá nuestro punto de venta gratis en el navegador: vendé, controlá stock y caja.</span><span className="btn btn-sec btn-chico">Usarlo gratis<Icono n="arrow" /></span></a>
          </div>
        </section>

        {/* ---------- 03 Sin luz ni internet ---------- */}
        <section id="siempre" className="sec alt">
          <div className="wrap">
            <Encabezado n="03" etq="Nunca frenás" sub="El local no puede parar porque se cortó la luz o se cayó internet.">
              Funciona <em>sin luz y sin internet</em>
            </Encabezado>
            <div className="siempre">
              {CONTINUIDAD.map((c) => (
                <article key={c.t} className="siempre-card">
                  <Icono n={c.i} className="ic-color" />
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>
            <p className="aclara">{CONTINUIDAD_NOTA}</p>
          </div>
        </section>

        {/* ---------- 04 Qué incluye ---------- */}
        <section id="incluye" className="sec alt">
          <div className="wrap">
            <Encabezado n="04" etq="Qué incluye" sub="El sistema base en todos los planes, y los módulos que tu negocio necesita.">
              Todo el control de tu negocio, <em>por módulos</em>
            </Encabezado>
            <div className="incluye">
              <article className="base">
                <p className="etq">Sistema base · en todos los planes</p>
                <h3>Lo que todo negocio necesita</h3>
                <ul>{BASE.map((b) => <li key={b}><Icono n="check" />{b}</li>)}</ul>
              </article>
              <div className="paquetes">
                {PAQUETES.map((p) => (
                  <article key={p.id} className="paquete">
                    <Icono n={p.icono} className="ic-color" />
                    <div><h3>{p.nombre}</h3><p>{p.detalle}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 05 Cuadro de funciones y módulos ---------- */}
        <section id="funciones" className="sec">
          <div className="wrap">
            <Encabezado n="05" etq="Funciones y módulos" sub="Qué trae cada plan. Todos arrancan con el sistema base completo.">
              Mirá qué incluye <em>cada plan</em>
            </Encabezado>
            <div className="matriz-wrap" role="region" aria-label="Cuadro comparativo de funciones por plan" tabIndex={0}>
              <table className="matriz">
                <thead>
                  <tr>
                    <th scope="col"><span className="solo-lector">Función</span></th>
                    {PLANES.map((p) => <th key={p.id} scope="col" className={p.destacado ? 'mx-dest' : undefined}>{p.nombre}{p.destacado && <small>Recomendado</small>}</th>)}
                  </tr>
                </thead>
                {MATRIZ.map((g) => (
                  <tbody key={g.g}>
                    <tr className="mx-grupo"><th colSpan={5} scope="colgroup">{g.g}{g.nota && <small>{g.nota}</small>}</th></tr>
                    {g.filas.map((f) => (
                      <tr key={f.f}>
                        <th scope="row">{f.f}</th>
                        {f.v.map((v, i) => <td key={i} className={PLANES[i].destacado ? 'mx-dest' : undefined}><Celda v={v} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
            <p className="aclara">Los sistemas personalizados por rubro (taller, servicio técnico, óptica, contable, camping, estacionamiento, ONG) arrancan en el plan Pro.</p>
          </div>
        </section>

        {/* ---------- 06 Por rubro ---------- */}
        <section id="rubros" className="sec">
          <div className="wrap">
            <Encabezado n="06" etq="Por rubro" sub="Elegí tu rubro y mirá qué problemas resuelve.">Problemas reales, <em>soluciones concretas</em></Encabezado>
            <Rubros />
          </div>
        </section>

        {/* ---------- 07 NFC ---------- */}
        <section id="nfc" className="sec alt">
          <div className="wrap">
            <Encabezado n="07" etq="Extra: NFC" sub="Un toque y listo. Se suma a cualquier plan.">
              Tarjetas y llaveros <em>con tu marca</em>
            </Encabezado>
            <div className="nfc">
              {NFC_USOS.map((c) => (
                <article key={c.t} className="siempre-card">
                  <Icono n={c.i} className="ic-color" />
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>
            <div className="nfc-pie">
              <p><b>Qué incluye:</b> {NFC_INCLUYE}</p>
              <a className="btn btn-sec" href={wa('Hola! Quiero información sobre el combo NFC del Sistema Vincular Business. Mi negocio es: ')} target="_blank" rel="noopener noreferrer">Consultar por NFC<Icono n="arrow" /></a>
            </div>
          </div>
        </section>

        {/* ---------- Clientes ---------- */}
        <section id="clientes" className="sec alt">
          <div className="wrap">
            <Encabezado n="08" etq="Clientes">Negocios que ya <em>trabajan con nosotros</em></Encabezado>
            <div className="cinta-logos" aria-label="Logos de clientes">
              <ul className="cinta-pista">
                {[...CLIENTES, ...CLIENTES].map((c, i) => (
                  <li key={i} aria-hidden={i >= CLIENTES.length ? true : undefined}>
                    <img src={c.logo} alt={i < CLIENTES.length ? `Logo de ${c.nombre}` : ''} width={c.w} height={c.h} loading="lazy" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- 06 Planes ---------- */}
        <section id="planes" className="sec">
          <div className="wrap">
            <Encabezado n="09" etq="Planes y precios" sub="Elegí tu rubro y mirá el precio al instante. Cambiás de plan cuando quieras.">
              Empezá gratis. <em>Pagá cuando funcione.</em>
            </Encabezado>
            <ul className="sellos">
              <li><Icono n="check" />14 días gratis, sin tarjeta</li>
              <li><Icono n="check" />Pagás en pesos, con factura</li>
              <li><Icono n="check" />Sin cobro ni renovación automáticos</li>
            </ul>
            <Planes />
            <div className="incluyen">
              <h3>Todos los planes incluyen</h3>
              <ul>{INCLUYE_TODOS.map((t) => <li key={t}><Icono n="check" />{t}</li>)}</ul>
            </div>
            <div className="adicionales">
              <h3>Adicionales para tu negocio</h3>
              <p className="sub-ad">Se suman a cualquier plan cuando los necesites. Los vemos juntos en la reunión.</p>
              <div className="ad-grid">
                {ADICIONALES.map((a) => (
                  <div key={a.id} className="ad-card">
                    <Icono n={a.icono} className="ic-color" />
                    <h4>{a.nombre}</h4>
                    <p>{a.detalle}</p>
                    <p className="ad-inc">{a.incluye}</p>
                  </div>
                ))}
              </div>
              <p className="ad-cta"><a className="btn btn-sec" href={wa('Hola! Quiero información sobre los adicionales del Sistema Vincular Business (NFC, asistente de IA, portero). Mi negocio es: ')} target="_blank" rel="noopener noreferrer"><Icono n="msg" />Consultar por los adicionales</a></p>
            </div>
            <div className="recomienda">
              <Icono n="users" className="ic-color" />
              <div>
                <h3>Recomendá y ganá</h3>
                <p>Cada <b>3 negocios</b> que nos recomiendes y activen su plan, tenés <b>10 % de descuento</b> en tu próximo pago. Tu código está en el portal del cliente.</p>
              </div>
              <a className="btn btn-sec" href={wa('Hola! Quiero recomendar un negocio al Sistema Vincular Business. Mi negocio es: ')} target="_blank" rel="noopener noreferrer">Recomendar un negocio</a>
            </div>
            <p className="nota-caja">Tus datos siempre son tuyos: si no seguís, te los entregamos en Excel. ¿Algo a medida? <a href={wa('Hola! Quiero una cotización a medida del Sistema Vincular Business.')} target="_blank" rel="noopener noreferrer">Pedí una cotización</a>.</p>
          </div>
        </section>

        {/* ---------- 09 Cómo trabajamos ---------- */}
        <section id="nosotros" className="sec alt">
          <div className="wrap">
            <Encabezado n="10" etq="Cómo trabajamos" sub="Somos de Salta y hablás directo con quienes desarrollan el sistema.">
              De la primera charla <em>a tu negocio funcionando</em>
            </Encabezado>
            <div className="trabajo">
              {[
                ['Charlamos', 'Entendemos tu rubro, tus números y qué te complica hoy.'],
                ['Configuramos', 'Cargamos tus productos, precios, clientes y usuarios. La migración es gratis.'],
                ['Capacitamos', 'Capacitación para el dueño y el equipo, con práctica real en tu local.'],
                ['Acompañamos', 'Soporte técnico, actualizaciones y módulos a medida si te hacen falta.'],
              ].map(([t, d], i) => (
                <article key={t}><span className="n">0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
              ))}
            </div>
            <div className="fundadores" id="equipo">
              <h3 className="fund-tit">Quiénes están detrás</h3>
              <p className="fund-sub">Te ayudamos a vender más, y hablás directo con nosotros.</p>
              <div className="fund-grid">
                {FUNDADORES.map((f) => (
                  <article key={f.id} className="fund">
                    <img src={f.foto} alt={`Foto de ${f.nombre}`} width={480} height={480} loading="lazy" />
                    <div>
                      <h4>{f.nombre}</h4>
                      <p className="fund-rol">{f.rol}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 10 Preguntas ---------- */}
        <section id="preguntas" className="sec">
          <div className="wrap angosto">
            <Encabezado n="11" etq="Preguntas">Lo que siempre <em>nos preguntan</em></Encabezado>
            <div className="faq">
              {PREGUNTAS.map((q) => (
                <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Cierre: prueba gratis y WhatsApp (reemplaza el formulario de contacto) ---------- */}
        <section id="empezar" className="cierre">
          <div className="wrap cierre-in">
            <p className="pastilla">14 días gratis · sin tarjeta</p>
            <h2>Pensado para que <em>vender sea más fácil</em></h2>
            <p className="cierre-lead">Vincular Business te da todo para atraer clientes, cerrar ventas y que vuelvan a comprar.</p>
            <ul className="cierre-3"><li>Menos trabajo a mano.</li><li>Mejor seguimiento.</li><li>Más ventas.</li></ul>
            <div className="ctas">
              <BotonPrueba className="btn btn-pri"><Icono n="msg" />Probalo gratis 14 días</BotonPrueba>
              <a className="btn btn-sec" href={WA_PRUEBA} target="_blank" rel="noopener noreferrer"><Icono n="msg" />Escribinos por WhatsApp · {CONTACTO.whatsappVisible}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="wrap pie-in">
          <div>
            <Logo />
            <p className="micro">Tu solución integral para el crecimiento empresarial.</p>
            <p className="micro"><a href={WA_PRUEBA} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACTO.whatsappVisible}</a> · <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a> · <a href={`https://instagram.com/${CONTACTO.instagram}`} target="_blank" rel="noopener noreferrer">@{CONTACTO.instagram}</a></p>
          </div>
          <nav aria-label="Sitio"><h4>Sitio</h4>{NAV.map((e) => <a key={e.href} href={e.href}>{e.txt}</a>)}</nav>
          <nav aria-label="Clientes"><h4>Clientes</h4>
            <a href={PORTAL} target="_blank" rel="noopener noreferrer">Portal del cliente</a>
            <a href={SOPORTE} target="_blank" rel="noopener noreferrer">Soporte</a>
                      </nav>
          <nav aria-label="Legal"><h4>Legal</h4>
            <a href="/legal#terminos">Términos y condiciones</a>
            <a href="/legal#privacidad">Privacidad</a>
            <a href="/legal#arrepentimiento">Botón de arrepentimiento</a>
            <a href="/legal#baja">Botón de baja</a>
            <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario" target="_blank" rel="noopener noreferrer">Defensa del consumidor</a>
          </nav>
        </div>
        <div className="wrap pie-fin">© {new Date().getFullYear()} Vincular Business · {CONTACTO.ciudad}</div>
      </footer>

      <Chat />
      <Prueba />
    </>
  );
}
