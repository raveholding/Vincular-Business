import { wa } from '@/lib/sitio';

/** Llavero NFC flotante: cuelga sobre el botón de WhatsApp y se balancea. */
export function NfcLlavero() {
  return (
    <a
      className="nfc-llavero"
      href={wa('Hola! Quiero llaveros / tarjetas NFC para mi negocio.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quiero NFC para mi negocio"
    >
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <defs>
          <radialGradient id="nfcFob" cx="40%" cy="30%" r="80%">
            <stop offset="0" stopColor="#3a3d47" />
            <stop offset="1" stopColor="#15161b" />
          </radialGradient>
          <linearGradient id="nfcMetal" x1="0" x2="1">
            <stop offset="0" stopColor="#8e939c" />
            <stop offset=".5" stopColor="#e9ecf0" />
            <stop offset="1" stopColor="#7c818a" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="18" r="14" fill="none" stroke="url(#nfcMetal)" strokeWidth="5" />
        <rect x="55" y="28" width="10" height="20" rx="5" fill="url(#nfcMetal)" />
        <path d="M60 44c28 0 50 10 50 46 0 40-22 74-50 74S10 130 10 90c0-36 22-46 50-46z" fill="url(#nfcFob)" stroke="#FF841A" strokeWidth="4.5" />
        <g fill="none" stroke="#C2601A" strokeWidth="4" strokeLinecap="round">
          <path d="M52 70c4 4 4 12 0 16" />
          <path d="M60 64c7 7 7 21 0 28" />
          <path d="M68 58c10 10 10 30 0 40" />
        </g>
      </svg>
      <span className="nfc-txt">Quiero <b>NFC</b> para mi negocio</span>
    </a>
  );
}
