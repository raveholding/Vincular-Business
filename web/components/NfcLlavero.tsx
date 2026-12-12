import { wa } from '@/lib/sitio';

/** Llavero NFC flotante: cuelga sobre el botón de WhatsApp y se balancea desde la argolla. */
export function NfcLlavero() {
  return (
    <a
      className="nfc-llavero"
      href={wa('Hola! Quiero llaveros / tarjetas NFC para mi negocio.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quiero NFC para mi negocio (WhatsApp)"
      title="Quiero NFC para mi negocio"
    >
      <img
        src="/assets/v3/llavero-nfc-160.webp"
        srcSet="/assets/v3/llavero-nfc-160.webp 160w, /assets/v3/llavero-nfc-240.webp 240w"
        sizes="(max-width: 600px) 78px, 96px"
        width={96}
        height={175}
        alt="Llavero NFC: Quiero NFC para mi negocio"
        decoding="async"
      />
    </a>
  );
}
