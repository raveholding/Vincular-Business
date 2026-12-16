'use client';
import { useEffect, useState } from 'react';
import { wa } from '@/lib/sitio';

const CLAVE = 'vb_llavero_cerrado';

/** Llavero NFC flotante: cuelga sobre el botón de WhatsApp y se balancea desde la argolla.
 *  Aparece recién después de la primera pantalla, se esconde mientras se ve la sección NFC (ya está el banner)
 *  y al llegar al pie, y se puede cerrar con la ×: no vuelve a aparecer en esa visita. */
export function NfcLlavero() {
  const [visible, setVisible] = useState(false);
  const [cerrado, setCerrado] = useState(true);

  useEffect(() => {
    try { setCerrado(sessionStorage.getItem(CLAVE) === '1'); } catch { setCerrado(false); }
    let enNfc = false;
    const nfc = document.getElementById('nfc');
    const io = nfc && 'IntersectionObserver' in window
      ? new IntersectionObserver(([e]) => { enNfc = e.isIntersecting; calc(); }, { threshold: 0.15 })
      : null;
    if (io && nfc) io.observe(nfc);
    function calc() {
      const y = window.scrollY, h = window.innerHeight, total = document.documentElement.scrollHeight;
      const pasoPrimera = y > h * 0.8;
      const enPie = y + h > total - 420;
      setVisible(pasoPrimera && !enNfc && !enPie);
    }
    calc();
    window.addEventListener('scroll', calc, { passive: true });
    window.addEventListener('resize', calc);
    return () => { window.removeEventListener('scroll', calc); window.removeEventListener('resize', calc); io?.disconnect(); };
  }, []);

  if (cerrado) return null;
  const cerrar = () => { try { sessionStorage.setItem(CLAVE, '1'); } catch { /* sin almacenamiento */ } setCerrado(true); };

  return (
    <div className={'nfc-llavero-caja' + (visible ? ' ver' : '')} aria-hidden={!visible}>
      <a
        className="nfc-llavero"
        href={wa('Hola! Quiero llaveros / tarjetas NFC para mi negocio.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Quiero NFC para mi negocio (WhatsApp)"
        title="Quiero NFC para mi negocio"
        tabIndex={visible ? 0 : -1}
      >
        <img
          src="/assets/v3/llavero-nfc-160.webp"
          srcSet="/assets/v3/llavero-nfc-160.webp 160w, /assets/v3/llavero-nfc-240.webp 240w"
          sizes="(max-width: 600px) 64px, 96px"
          width={96}
          height={175}
          alt="Llavero NFC: Quiero NFC para mi negocio"
          decoding="async"
        />
      </a>
      <button type="button" className="nfc-llavero-x" onClick={cerrar} aria-label="Cerrar el llavero" title="Cerrar" tabIndex={visible ? 0 : -1}>×</button>
    </div>
  );
}
