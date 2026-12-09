import { CONTACTO, PORTAL, wa } from '@/lib/sitio';

export function V3Logo({ href = '/' }: { href?: string }) {
  return (
    <a className="v-logo" href={href} aria-label="Vincular Business, inicio">
      <svg viewBox="0 0 110 100" aria-hidden="true">
        <path d="M8 20 L38 80 L68 20" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="none" stroke="#FF7A1A" strokeWidth="8" strokeLinecap="round"><path d="M82 18a22 22 0 0 1 0 26" /><path d="M97 7a40 40 0 0 1 0 48" /></g>
      </svg>
      <span>Vincular <b>Business</b></span>
    </a>
  );
}

export function V3Nav() {
  return (
    <div className="v-nav"><div className="w">
      <V3Logo />
      <nav><a href="/#problemas">Problemas que resolvemos</a><a href="/#demos">Demos</a><a href="/#nfc">NFC</a><a href="/#planes">Planes</a></nav>
      <a className="v-btn s" href="/">Volver al inicio</a>
    </div></div>
  );
}

export function Pie() {
  return (
    <footer className="v-pie">
      <div className="w v-pie-in">
        <div>
          <V3Logo />
          <p>Tu solución integral para el crecimiento empresarial.</p>
          <p className="v-pie-c">
            <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
            <a href={`https://instagram.com/${CONTACTO.instagram}`} target="_blank" rel="noopener noreferrer">@{CONTACTO.instagram}</a>
            <a href={wa('Hola! Quiero consultar por el Sistema Vincular Business.')} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACTO.whatsappVisible}</a>
          </p>
        </div>
        <nav aria-label="Clientes"><h4>Clientes</h4>
          <a href={PORTAL} target="_blank" rel="noopener noreferrer">Portal del cliente</a>
          <a href="/gratis">Punto de venta gratis</a>
        </nav>
        <nav aria-label="Legal"><h4>Legal</h4>
          <a href="/legal#terminos">Términos y condiciones</a>
          <a href="/legal#privacidad">Política de privacidad</a>
          <a href="/legal#arrepentimiento">Botón de arrepentimiento</a>
          <a href="/legal#baja">Botón de baja</a>
          <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario" target="_blank" rel="noopener noreferrer">Defensa del consumidor</a>
        </nav>
      </div>
      <div className="w v-pie-fin">© {new Date().getFullYear()} Vincular Business · {CONTACTO.ciudad}</div>
    </footer>
  );
}
