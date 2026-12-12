import './home.css';
import { Pie } from '@/components/V3';
import { WhatsAppBoton } from '@/components/WhatsApp';
import { NfcLlavero } from '@/components/NfcLlavero';
import { Home } from '@/components/Home';
import { homeHtml } from '@/lib/home-html';

export default function Inicio() {
  return (
    <>
      <main id="main">
        <Home html={homeHtml()} />
      </main>

      <div className="v3"><Pie /></div>

      <NfcLlavero />
      <WhatsAppBoton />
    </>
  );
}
