/** @type {import('next').NextConfig} */
const seguridad = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  // la portada lee content/*.html al compilar: se incluyen en el paquete de la función
  outputFileTracingIncludes: { '/': ['./content/**'] },
  // el punto de venta gratis es un HTML estático (public/pdv): /gratis/usar lo abre
  async rewrites() {
    return [
      { source: '/gratis/usar', destination: '/pdv/index.html' },
      // panel interno de la cartera del punto de venta gratis (sólo administradores)
      { source: '/admin/cartera', destination: '/cartera/index.html' },
      // el portal vive en otro hosting: se muestra bajo nuestro dominio y no se ve el repositorio
      { source: '/d/:repo', destination: 'https://raveholding.github.io/:repo/' },
      { source: '/d/:repo/:path+', destination: 'https://raveholding.github.io/:repo/:path+' },
      { source: '/portal', destination: 'https://raveholding.github.io/PortalSVB/' },
      { source: '/portal/:path*', destination: 'https://raveholding.github.io/PortalSVB/:path*' },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: seguridad },
      { source: '/cartera/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/pdv/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }, { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] },
      // las demos se piden siempre frescas: si no, se ve una versión vieja guardada en caché
      { source: '/d/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }, { key: 'CDN-Cache-Control', value: 'max-age=60' }, { key: 'Vercel-CDN-Cache-Control', value: 'max-age=60' }] },
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] },
      // las imágenes de /assets/img llevan el hash del contenido en el nombre: se pueden guardar un año
      { source: '/assets/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};
export default config;
