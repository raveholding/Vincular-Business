import type { Metadata } from 'next';
import { Icono, Logo } from '@/components/Icono';
import { CONTACTO, wa } from '@/lib/sitio';

// Punto de venta gratis: se usa en el navegador. El instalado (pago único) lo hacemos nosotros; el precio no se publica.
export const metadata: Metadata = {
  title: 'Punto de venta gratis',
  description: 'VB Punto de Venta gratis: vendé, controlá tu stock y tu caja desde el navegador. Sin registrarte, sin tarjeta y sin internet una vez abierto.',
  alternates: { canonical: '/gratis' },
};

const APP = '/gratis/usar';
const WA_INSTALAR = wa('Hola! Quiero que me instalen VB Punto de Venta en mi computadora (pago único). Mi negocio es: ');
const WA_VB = wa('Hola! Uso VB Punto de Venta gratis y quiero conocer el Sistema Vincular Business.');

const INCLUYE = [
  'Venta rápida con buscador, lector de códigos y teclas F1–F12',
  'Productos por unidad o por kilo, stock y aviso de mínimo',
  'Caja con apertura, retiros, cierre y arqueo',
  'Efectivo con vuelto, débito, crédito y transferencia o QR',
  'Ticket para impresora térmica de 58 u 80 mm',
  'Reportes del día, la semana y el mes, y los más vendidos',
  'Importá tus productos desde una planilla de Excel',
  'Copias de seguridad para guardar y recuperar tus datos',
];

const ESCALONES = [
  { t: 'Gratis', s: 'En el navegador · para empezar hoy', dest: false,
    p: ['1 caja, sin límite de productos ni ventas', 'Lo usás desde el navegador, sin instalar nada', 'Tus datos quedan en tu computadora', 'Copias de seguridad a mano'],
    cta: { txt: 'Usarlo ahora gratis', url: APP, pri: false } },
  { t: 'Instalado en tu computadora', s: 'Pago único · lo hacemos nosotros', dest: true, badge: 'Sin abono mensual',
    p: ['Visita a tu negocio e instalación como programa', 'Carga de tus productos y precios desde tu lista', 'Impresora de tickets y lector de códigos configurados', 'Capacitación en el local: vender, caja, cierre y copias', 'La primera copia de seguridad hecha con vos', 'Consultas por WhatsApp durante 30 días'],
    cta: { txt: 'Que me lo instalen', url: WA_INSTALAR, pri: true }, nota: 'Consultá el precio por WhatsApp.' },
  { t: 'Sistema Vincular Business', s: 'Abono mensual · para crecer', dest: false,
    p: ['Nube: copias automáticas y tu negocio en el celular', 'Varias cajas, usuarios y permisos', 'Clientes, fiado y cuenta corriente', 'Factura electrónica ARCA, proveedores y compras', 'Tienda online, Club de clientes y WhatsApp'],
    cta: { txt: 'Ver las demos', url: '/#demos', pri: false } },
];

const PREG = [
  { p: '¿Es gratis de verdad?', r: 'Sí. El punto de venta en el navegador es gratis, sin registrarte y sin tarjeta. No tiene vencimiento ni límite de productos o ventas.' },
  { p: '¿Dónde quedan mis datos?', r: 'En tu computadora, dentro del navegador. No se guardan en nuestros servidores: nosotros no los vemos. Por eso es importante hacer copias de seguridad con el botón «Copia».' },
  { p: '¿Qué pasa si borro el historial del navegador?', r: 'Se borran también los datos del punto de venta. Si tenés una copia de seguridad, la restaurás y seguís. Para evitar ese riesgo te conviene la versión instalada, que guarda los datos aparte del navegador.' },
  { p: '¿Qué cubre la instalación de pago único?', r: 'Vamos a tu negocio, lo instalamos como programa en tu computadora, cargamos tus productos desde la lista que nos pases, configuramos la impresora y el lector, te enseñamos a usarlo y hacemos la primera copia de seguridad con vos. Incluye 30 días de consultas por WhatsApp. Se paga una sola vez, sin abono.' },
  { p: '¿Necesita internet?', r: 'Sólo para abrirlo la primera vez desde la web. Después funciona sin conexión. La versión instalada no necesita internet nunca.' },
  { p: '¿Hace factura electrónica?', r: 'No: el ticket es un comprobante interno. La factura electrónica ARCA está en el Sistema Vincular Business.' },
  { p: '¿Puedo pasarme después al sistema completo?', r: 'Sí. Pasamos tus productos y ventas desde tu copia de seguridad: no empezás de cero.' },
];

export default function Gratis() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a href="/" aria-label="Vincular Business, ir al inicio"><Logo /></a>
          <div className="top-acc">
            <a className="btn btn-sec btn-chico ocultar-movil" href="/">Volver al inicio</a>
            <a className="btn btn-pri btn-chico" href={APP} target="_blank" rel="noopener">Usarlo gratis</a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="wrap angosto" style={{ textAlign: 'center' }}>
            <p className="pastilla">Gratis · sin registrarte · sin tarjeta</p>
            <h1>Tu punto de venta, <em>gratis.</em></h1>
            <p className="lead" style={{ marginInline: 'auto' }}>Vendé, controlá tu stock y tu caja desde el navegador de tu computadora. Empezás en un minuto y no necesitás instalar nada.</p>
            <div className="ctas" style={{ justifyContent: 'center' }}>
              <a className="btn btn-pri" href={APP} target="_blank" rel="noopener"><Icono n="play" />Usarlo ahora gratis</a>
              <a className="btn btn-sec" href={WA_INSTALAR} target="_blank" rel="noopener noreferrer"><Icono n="msg" />Que me lo instalen</a>
            </div>
            <p className="micro">Funciona mejor en computadora, con Chrome o Edge.</p>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <div className="sec-head"><h2>Todo lo que necesitás <em>para vender</em></h2></div>
            <div className="demo" style={{ maxWidth: 860, margin: '0 auto' }}>
              <ul style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>{INCLUYE.map((x) => <li key={x}><Icono n="check" />{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <h2>Empezá gratis, <em>crecé cuando quieras</em></h2>
              <p className="sec-sub">Tres escalones. Pasás de uno al otro sin perder tus productos ni tus ventas.</p>
            </div>
            <div className="demos">
              {ESCALONES.map((e) => (
                <article key={e.t} className={e.dest ? 'demo demo-dest' : 'demo'}>
                  {e.badge && <p className="demo-badge">{e.badge}</p>}
                  <div className="demo-top"><h3>{e.t}</h3></div>
                  <p className="modelo">{e.s}</p>
                  <ul>{e.p.map((x) => <li key={x}><Icono n="check" />{x}</li>)}</ul>
                  <a className={`btn ${e.cta.pri ? 'btn-pri' : 'btn-sec'} btn-block`} href={e.cta.url} target={e.cta.url.startsWith('/#') ? undefined : '_blank'} rel="noopener noreferrer">{e.cta.txt}<Icono n="arrow" /></a>
                  {e.nota && <p className="demo-acceso">{e.nota}</p>}
                </article>
              ))}
            </div>
            <p className="aclara">La versión gratis guarda los datos en el navegador de tu computadora: hacé copias de seguridad seguido. Vincular Business no ve ni guarda tu información.</p>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap angosto">
            <div className="sec-head"><h2>Preguntas <em>frecuentes</em></h2></div>
            <div className="faq">{PREG.map((q) => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</div>
          </div>
        </section>

        <section className="cierre">
          <div className="wrap cierre-in">
            <h2>Empezá a vender <em>hoy</em></h2>
            <p className="cierre-lead">Abrilo, cargá tus productos y hacé tu primera venta en minutos.</p>
            <div className="ctas">
              <a className="btn btn-pri" href={APP} target="_blank" rel="noopener"><Icono n="play" />Usarlo ahora gratis</a>
              <a className="btn btn-sec" href={WA_VB} target="_blank" rel="noopener noreferrer"><Icono n="msg" />WhatsApp · {CONTACTO.whatsappVisible}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="wrap pie-fin">© {new Date().getFullYear()} Vincular Business · {CONTACTO.ciudad} · <a href="/legal">Información legal</a></div>
      </footer>
    </>
  );
}
