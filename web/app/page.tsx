import './home.css';
import { Logo } from '@/components/Icono';
import { WhatsAppBoton } from '@/components/WhatsApp';
import { Home } from '@/components/Home';
import { homeHtml } from '@/lib/home-html';
import { CONTACTO, WA_PRUEBA, PORTAL } from '@/lib/sitio';

const NAV = [
  { href: '#problemas', txt: 'Problemas que resolvemos' },
  { href: '#demos', txt: 'Demos' },
  { href: '#nfc', txt: 'NFC' },
  { href: '#planes', txt: 'Planes' },
  { href: '/gratis', txt: 'Punto de venta gratis' },
];

export default function Inicio() {
  return (
    <>
      <main id="main">
        <Home html={homeHtml()} />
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

      <WhatsAppBoton />
    </>
  );
}
