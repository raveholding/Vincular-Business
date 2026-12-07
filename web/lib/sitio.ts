// =====================================================================
// DATOS DE LA WEB DE VINCULAR BUSINESS — todo lo editable está acá.
// Precios: completar `precioMensual` de cada plan (en pesos). Con `null` la web muestra «Consultá el precio».
// Demos: `estado: 'lista'` abre la demo; `'pronto'` muestra «Muy pronto» y ofrece una demo guiada por WhatsApp.
// =====================================================================

export const SITIO = 'https://vincularbusiness.com.ar';

export const CONTACTO = {
  marca: 'Vincular Business',
  whatsapp: '5493874484132',
  whatsappVisible: '+54 9 387 448-4132',
  email: 'vincularbusiness@gmail.com',
  instagram: 'vincularbusiness',
  ciudad: 'Salta, Argentina',
};

export const wa = (msg: string) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(msg)}`;
export const WA_PRUEBA = wa('Hola! Quiero probar 14 días gratis del Sistema Vincular Business.');

// ---------- Demos (solo las nuevas) ----------
export type Demo = {
  id: string; nombre: string; modelo: string; ejemplos: string; puntos: string[];
  repo: string; estado: 'lista' | 'pronto';
  url?: string; acceso?: string;
  oculta?: boolean; // no se muestra en la web (queda cargada para volver a mostrarla)
  destacado?: string; // lo que más llama la atención de esa demo (franja arriba de la tarjeta)
  extra?: { txt: string; url: string }; // segundo enlace (por ejemplo, la app del socio)
  img?: string; // captura de la demo (web/public/demos/<id>.webp)
  fotos?: { src: string; t: string }[]; // 3 capturas: la principal y dos del sistema por dentro
};
const PAGES = 'https://raveholding.github.io';
export const demoUrl = (d: Demo) => d.url ?? `${PAGES}/${d.repo}/#acceso`;

const TODAS_DEMOS: Demo[] = [
  { id: 'mostrador', nombre: 'Comercios de mostrador', modelo: 'Vendés al consumidor final, en el mostrador o con autoservicio',
    ejemplos: 'Almacén, kiosco, autoservicio, verdulería, ferretería, librería, repuestos, parafernalia y tabaquería',
    puntos: ['Venta rápida con lector y balanza', 'Caja, cierres y libreta de clientes', 'Stock, precios y etiquetas de góndola'],
    repo: 'VB-Demo-mostrador', estado: 'lista', acceso: 'Usuario ADMIN · PIN 1234', destacado: 'Factura ARCA, balanza y lector en la misma caja' },
  { id: 'moda', nombre: 'Ropa y accesorios', modelo: 'Vendés en el local, por Instagram y TikTok, y en tu tienda online',
    ejemplos: 'Indumentaria, accesorios, relojería, calzado, bijouterie, marroquinería',
    puntos: ['Tienda online con checkout: Mercado Pago, transferencia con descuento y envíos por código postal', 'Variantes por talle y color, stock del local y online en un solo lugar', 'Videos de TikTok con código, Club de clientes y precio por mayor'],
    repo: 'VB-Demo-Ropa.Accesorios', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo-Ropa.Accesorios/', acceso: 'Abre la tienda · equipo: «Acceso del equipo», ADMIN · PIN 1234', destacado: 'Nuevo: tienda online que cobra sola y el pedido entra al sistema' },
  { id: 'opticas', nombre: 'Ópticas', modelo: 'Vendés armazones y cristales con receta, en el local y online, y los armás en tu laboratorio',
    ejemplos: 'Óptica, óptica con laboratorio, contactología, óptica deportiva, anteojos de sol',
    puntos: ['Probador virtual: el cliente se prueba los armazones con la cámara, a escala real', 'Receta OD/OI, cristales y tratamientos, y orden de laboratorio por etapas', 'Pacientes con historial de recetas y aviso de control vencido por WhatsApp'],
    repo: 'VB-Demo.Opticas', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo.Opticas/', acceso: 'Abre la tienda · equipo: «Acceso del equipo», ADMIN · PIN 1234 (técnico de laboratorio 5555)', destacado: 'Nuevo: probador virtual con la cámara y laboratorio de taller' },
  { id: 'bazar', nombre: 'Bazar, hogar y temporada', modelo: 'Vendés artículos para la casa, electro y temporada, en el local y online',
    ejemplos: 'Bazar, artículos de cocina, electro, regalería, cotillón, deco y temporada',
    puntos: ['Tienda online con checkout y cuenta regresiva de temporada', 'Combos y 2x1 automáticos, precio por mayor y cupones', 'Pedidos online, envíos y retiro con el mismo stock del local'],
    repo: 'VB-Demo-Bazar', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo-Bazar/', acceso: 'Abre la tienda · equipo: «Acceso del equipo», ADMIN · PIN 1234', destacado: 'Nuevo: catálogo de temporada con Mercado Pago y transferencia' },
  { id: 'mayorista', nombre: 'Mayoristas', modelo: 'Vendés por mayor a comercios y también al público, desde el mismo mostrador',
    ejemplos: 'Mayorista de bebidas, almacén mayorista, golosinería, licorería, limpieza, fiambrería, textil, repuestos y parafernalia por mayor',
    puntos: ['Precio por display, fardo y pallet según la cantidad', 'Consumidor final o comercio con CUIT, crédito y plazo', 'Caja, cierres, stock y cuenta corriente de cada cliente'],
    repo: 'VB-Demo-Mayorista', estado: 'lista', acceso: 'Usuario ADMIN · PIN 1234', destacado: 'Precio por cantidad automático y cuenta corriente' },
  { id: 'carniceria', nombre: 'Carnicerías, pollerías y pescaderías', modelo: 'Vendés por kilo al público y por mayor a parrillas, rotiserías y restaurantes',
    ejemplos: 'Carnicería, pollería, pescadería, granja, fiambrería y frigorífico de barrio',
    puntos: ['Balanza Systel o Kretz que pasa el peso sola y etiquetas con PLU', 'Precio por kilo según la cantidad: desde 5 kg, caja y bulto', 'Cuenta corriente con límite, stock en kilos y tienda online por peso'],
    repo: 'SVB-Carniceria.Balanzas', estado: 'lista', acceso: 'Usuario ADMIN · PIN 1234', destacado: 'Nuevo: la balanza se conecta sola y el peso entra al ticket' },
  { id: 'distribuidora', nombre: 'Distribuidores', modelo: 'Tomás pedidos, los armás en el depósito y los repartís',
    ejemplos: 'Distribuidoras de bebidas, alimentos, limpieza, golosinas o materiales; representantes de varias marcas, fiambrerías y parafernalia',
    puntos: ['Preventa con el celular y hoja de ruta', 'Pedidos, armado y remitos', 'Stock por depósito y cobranza'],
    repo: 'VB-Demo-Distribuidora', estado: 'lista', acceso: 'Usuario ADMIN · PIN 1234', destacado: 'Preventistas con celular y reposición sugerida' },
  { id: 'gastronomia', nombre: 'Gastronomía', modelo: 'El cliente se sienta, pide por QR, retira o pide delivery',
    ejemplos: 'Restaurante, parrilla, cafetería, bar, pizzería, food truck, cadenas y dark kitchens',
    puntos: ['Mesas, mozos y comandas a cocina y barra', 'Carta QR, pedidos online, delivery y PedidosYa', 'Fichas técnicas: cada venta descuenta sus insumos'],
    repo: 'VB-Demo-Gastronomia', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo-Gastronomia/', acceso: 'Abre la carta · equipo: «Acceso del equipo», ADMIN · PIN 1234', destacado: 'Nuevo: 8 tipos de negocio, cada uno con su carta' },
  { id: 'taller', nombre: 'Taller mecánico integral', modelo: 'Recibís el vehículo, presupuestás, trabajás y entregás',
    ejemplos: 'Mecánica, lubricentro, gomería, alarmas, polarizados, audio, chapa y pintura',
    puntos: ['Turnos y órdenes de trabajo por patente', 'Presupuesto aprobado por WhatsApp', 'Repuestos, instalaciones y garantías por vehículo'],
    repo: 'VB-Demo-Taller', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo-Taller/', acceso: 'Elegí un perfil para entrar', destacado: 'Presupuesto aprobado por WhatsApp e historial por patente' },
  { id: 'servicio-tecnico', nombre: 'Servicio técnico y reparación', modelo: 'Recibís equipos, diagnosticás, presupuestás, reparás y entregás',
    ejemplos: 'Celulares y tablets, computadoras y notebooks, impresoras, parlantes y audio, Smart TV, consolas, auriculares y smartwatch',
    puntos: ['Recepción con checklist por tipo de equipo, fotos, falla y firma', 'Presupuesto aprobado por WhatsApp y consulta de estado para el cliente', 'Técnicos con tareas y cronómetro, repuestos, garantías y caja'],
    repo: 'VB-Demo-ServicioTecnico', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo-ServicioTecnico/#acceso', acceso: 'Elegí un usuario para entrar', destacado: 'Nuevo: el cliente consulta el estado de su equipo con el número de orden' },
  { id: 'ong-cannabis', nombre: 'ONG de cannabis medicinal', modelo: 'Acompañás pacientes con REPROCANN, dispensás con trazabilidad y recibís donaciones',
    ejemplos: 'Asociaciones civiles, fundaciones y clubes de cannabis medicinal (Ley 27.350)',
    puntos: ['Legajo único del paciente: ficha, REPROCANN con vencimientos e historia clínica', 'Dispensaciones con trazabilidad del lote, cultivo y stock', 'Donaciones voluntarias, caja, socios con tarjeta QR y personal'],
    repo: 'VB-Demo-ONG', estado: 'lista', url: 'https://raveholding.github.io/VB-Demo-ONG/', acceso: 'Abre el sitio · equipo: «Acceso del equipo», elegí un usuario', destacado: 'Nuevo: trazabilidad de cada dispensa y alertas de REPROCANN' },
  { id: 'gimclub', nombre: 'Gimnasios, BOX, Academias', modelo: 'Socios o alumnos con cuota que entran y salen todos los días',
    ejemplos: 'Gimnasio, box y CrossFit, personal trainer, pilates y yoga, danza, artes marciales, club deportivo',
    puntos: ['App para cada socio: QR de ingreso, cuota y rutina con videos', 'Asistente de rutina y de alimentación con viandas del día', 'Cuotas, clases, academias con tutores e ingreso con llavero NFC'],
    repo: 'VB-Demo-Gim.Club', estado: 'lista', acceso: 'Usuario ADMIN · PIN 1234', destacado: 'Nuevo: app del socio con asistente de rutina y alimentación',
    extra: { txt: 'Ver la app del socio', url: 'https://raveholding.github.io/VB-Demo-Gim.Club/socio.html' } },
  { id: 'salud-estetica', nombre: 'Spa, estética, barberías y tatuajes', modelo: 'Trabajás con turnos y profesionales',
    ejemplos: 'Spa, barbería, peluquería, uñas y pestañas, tatuajes y piercing',
    puntos: ['Turnos online, señas y recordatorio por WhatsApp', 'Fichas, consentimiento firmado y paquetes de sesiones', 'Insumos por servicio y comisión por profesional'],
    repo: 'VB-Demo-Salud.Estetica', estado: 'lista', acceso: 'Usuario Administrador · PIN 1111', destacado: 'Firma en pantalla, señas y ficha según tu rubro' },
  { id: 'centro-salud', nombre: 'Consultorios y clínicas', modelo: 'Atendés pacientes con turnos, historia clínica y obras sociales',
    ejemplos: 'Consultorio médico, odontológico, clínica multiespecialidad, kinesiología, nutrición',
    puntos: ['Sala de espera en vivo y turnos online', 'Historia clínica y odontograma', 'Obras sociales, copagos y liquidación de profesionales'],
    repo: 'VB-CentrodeSalud', estado: 'lista', acceso: 'Usuario Administrador · PIN 1111', destacado: 'Nuevo: historia clínica, odontograma y copagos' },
  { id: 'contable', nombre: 'Estudios contables', modelo: 'Llevás la cartera de clientes con sus impuestos, vencimientos y datos de ARCA',
    ejemplos: 'Estudio contable, contador independiente, asesor impositivo, estudio con inversiones',
    puntos: ['Ficha de cada cliente: comprobantes, IVA, Ingresos Brutos, Ganancias y Monotributo', 'Datos de ARCA de toda la cartera: deudas, Domicilio Fiscal Electrónico y Mis Comprobantes', 'Agenda de vencimientos por CUIT, recategorización y reportes con tu marca'],
    repo: 'SVB-Demo.Contable', estado: 'lista', url: 'https://raveholding.github.io/SVB-Demo.Contable/#acceso', acceso: 'Entrar como Administrador · después «Ver con datos de ejemplo» (6 clientes)', destacado: 'Nuevo: conexión real con ARCA y alerta de recategorización' },
  { id: 'camping', nombre: 'Clubes de camping', modelo: 'Socios y visitantes que acampan, consumen y usan pileta y canchas',
    ejemplos: 'Camping, club de campo, complejo de cabañas, balneario, club con pileta y canchas',
    puntos: ['Mapa del predio con check-in y check-out por parcela', 'Bar y restaurante con consumos cargados a la parcela', 'Pileta, canchas con seña, subalquileres y caja con contabilidad'],
    repo: 'SVB-Demo.Clubcamping', estado: 'lista', url: 'https://raveholding.github.io/SVB-Demo.Clubcamping/', acceso: 'Abre directo, con datos de ejemplo', destacado: 'Todo lo que consume el acampante va a su parcela y se cobra al salir' },
  { id: 'estacionamiento', nombre: 'Playas de estacionamiento', modelo: 'Cocheras por hora, por día y mensuales, con convenios',
    ejemplos: 'Playa de estacionamiento, garaje, cocheras mensuales, estacionamiento de hotel',
    puntos: ['Mapa de la playa con ingreso por patente y ticket con QR', 'Tarifa por hora, día, nocturna y mensuales con control de morosos', 'Cuentas de hoteles, lavadero y taller subalquilados, y caja con cierre ciego'],
    repo: 'SVB-Demo.Estacionamiento', estado: 'lista', url: 'https://raveholding.github.io/SVB-Demo.Estacionamiento/', acceso: 'Abre directo, con datos de ejemplo', destacado: 'Mapa de cocheras en vivo y cobro de salida en segundos' },
];
// Capturas de las demos con la estética nueva (2026-12-06): web/public/demos/<id>.webp
const CAPTURAS = new Set(["bazar", "camping", "carniceria", "centro-salud", "contable", "distribuidora", "estacionamiento", "gastronomia", "gimclub", "mayorista", "moda", "mostrador", "opticas", "salud-estetica", "servicio-tecnico", "taller"]);
// 2026-12-07 · tres capturas por demo: la portada (lo que ve el cliente) y dos pantallas del sistema por dentro que más venden
const FOTOS: Record<string, [string, string, string]> = {
  mostrador: ['Tienda online', 'Vender con lector y ticket en pausa', 'Resumen del día'],
  moda: ['Tienda online', 'Pedidos online y envíos', 'Tablero de moda'],
  opticas: ['Tienda online', 'Laboratorio y taller de lentes', 'Pacientes y recetas'],
  bazar: ['Tienda online', 'Vender con lector y ticket', 'Pedidos online y envíos'],
  mayorista: ['Tienda online', 'Vender por unidad y por bulto', 'Clientes con niveles de precio'],
  carniceria: ['Tienda online', 'Venta por kilo con balanza', 'Precio por cantidad'],
  distribuidora: ['Tienda online', 'Reparto y despacho', 'Resumen del día'],
  gastronomia: ['Carta digital', 'Salón y mesas en vivo', 'Comandas a cocina'],
  taller: ['Panel del taller', 'Órdenes de trabajo por etapa', 'Reportes y mano de obra'],
  'servicio-tecnico': ['Resumen del día', 'Órdenes en el taller', 'Rentabilidad por reparación'],
  gimclub: ['Web del gimnasio', 'Panel de negocio', 'Control de acceso'],
  'salud-estetica': ['Web del local', 'Agenda de turnos', 'Ranking de profesionales'],
  'centro-salud': ['Web del consultorio', 'Sala de espera en vivo', 'Tablero clínico'],
  contable: ['Web del estudio', 'Panel del estudio', 'Monotributistas y recategorización'],
  camping: ['Panel del predio', 'Mapa de parcelas', 'Pileta y canchas'],
  estacionamiento: ['Panel de la playa', 'Mapa de cocheras en vivo', 'Mensuales y morosos'],
};
export const DEMOS = TODAS_DEMOS.filter((d) => !d.oculta).map((d) => {
  if (!CAPTURAS.has(d.id)) return d;
  const t = FOTOS[d.id];
  const fotos = t ? [`/demos/${d.id}.webp`, `/demos/${d.id}-2.webp`, `/demos/${d.id}-3.webp`].map((src, i) => ({ src, t: t[i] })) : undefined;
  return { ...d, img: `/demos/${d.id}.webp`, fotos };
});


// ---------- Para vender más (portada) ----------
export const CRECER = [
  { i: 'receipt', t: 'Vendé más en el mostrador', d: 'Cobro rápido con lector y balanza, combos y alertas de stock.' },
  { i: 'globe', t: 'Vendé por la web', d: 'Tu tienda online con el mismo stock del local, con retiro o envío.' },
  { i: 'heart', t: 'Fidelizá a tus clientes', d: 'Club con puntos, cupones y gift cards para que vuelvan.' },
  { i: 'users', t: 'Atraé clientes nuevos', d: 'QR, cupones de bienvenida y promos por WhatsApp.' },
];

// ---------- Adicionales (se cotizan en la reunión; no tienen precio publicado) ----------
export const ADICIONALES = [
  { id: 'nfc', icono: 'wifi', nombre: 'Combo NFC', detalle: 'Tarjetas y llaveros NFC con tu marca, lector en el mostrador y sello con el celular del cliente. Tus clientes apoyan la tarjeta y suman puntos al instante.', incluye: 'Lector, tarjetas o llaveros, instalación y capacitación' },
  { id: 'ia', icono: 'spark', nombre: 'Asistente de voz e IA', detalle: 'Le pedís al sistema por voz o por escrito y lee las facturas de tus proveedores con IA.', incluye: 'Incluido en el plan Total' },
  { id: 'portero', icono: 'shield', nombre: 'Portero y seguridad', detalle: 'Control de quién entra y sale, alarmas y avisos al celular del dueño.', incluye: 'Opcional para cualquier plan' },
];

// ---------- Qué incluye ----------
export const BASE = [
  'Vender: punto de venta minorista y mayorista, lector y balanza',
  'Caja: apertura, cierres X y Z, arqueo y varias cajas',
  'Stock e inventario, compras y proveedores',
  'Clientes, fiado y cuenta corriente',
  'Factura electrónica ARCA',
  'Precios, etiquetas y toma de inventario con el celular',
  'Resumen del día y reportes',
  'Usuarios, permisos por rol y auditoría',
];

export type Paquete = { id: string; nombre: string; detalle: string; icono: string };
export const PAQUETES: Paquete[] = [
  { id: 'ventas', nombre: 'Ventas y fidelización', icono: 'heart', detalle: 'Club de clientes, cupones, monedero y gift cards, atención por WhatsApp e Instagram, pipeline de ventas y avisos al celular.' },
  { id: 'equipo', nombre: 'Equipo y RR. HH.', icono: 'users', detalle: 'Fichaje con NFC, horarios, tareas, organigrama, legajos, vales y seguridad del local.' },
  { id: 'logistica', nombre: 'Logística avanzada', icono: 'truck', detalle: 'Reparto y hoja de ruta, preventa con GPS, pedidos y remitos, depósitos y transferencias.' },
  { id: 'digital', nombre: 'Canal digital', icono: 'globe', detalle: 'Menú y tienda online, pedidos por WhatsApp, Tiendanube, PedidosYa y API.' },
  { id: 'inteligente', nombre: 'Centro inteligente', icono: 'spark', detalle: 'Asistentes con IA, análisis del negocio, finanzas y contabilidad de gestión.' },
  { id: 'rubro', nombre: 'Paquete de tu rubro', icono: 'grid', detalle: 'Gastronomía (mesas y comandas), turnos (estética, barberías y tatuajes), salud (consultorios y clínicas), taller integral (órdenes de trabajo) o socios (gimnasios, academias y box).' },
];

// ---------- Planes: suben por cantidad de módulos extra ----------
// precioMensual = precio pagando mes a mes, en pesos. Pagando el año (−20 %) quedan los precios «desde»:
// Base $ 50.000 · Crecer $ 70.000 · Pro $ 95.200 · Total $ 140.000 por mes.
export type Plan = { id: string; nombre: string; extras: string; para: string; precioMensual: number | null; destacado?: boolean };
export const PLANES: Plan[] = [
  { id: 'base', nombre: 'Base', extras: 'Sistema base, sin módulos extra', para: 'Kiosco o almacén: un local con una caja que quiere ordenar ventas, stock y facturación.', precioMensual: 62500 },
  { id: 'crecer', nombre: 'Crecer', extras: 'Base + 1 módulo extra', para: 'Comercio con más movimiento: sumás club de clientes, tienda online, reparto o equipo.', precioMensual: 87500 },
  { id: 'pro', nombre: 'Pro', extras: 'Base + 3 módulos extra', para: 'Varias sucursales, depósito o reparto, con equipo y varios canales de venta.', precioMensual: 119000, destacado: true },
  { id: 'total', nombre: 'Total', extras: 'Base + todos los módulos', para: 'Empresa con equipos y operación grande: todo el sistema, IA y prioridad en soporte.', precioMensual: 175000 },
];
export type Periodo = { id: string; nombre: string; meses: number; descuento: number };
export const PERIODOS: Periodo[] = [
  { id: 'mensual', nombre: 'Mensual', meses: 1, descuento: 0 },
  { id: 'trimestral', nombre: 'Trimestral', meses: 3, descuento: 0.05 },
  { id: 'semestral', nombre: 'Semestral', meses: 6, descuento: 0.1 },
  { id: 'anual', nombre: 'Anual', meses: 12, descuento: 0.2 },
  { id: 'bianual', nombre: '2 años', meses: 24, descuento: 0.25 },
];
// «¿Cuál se parece a tu negocio?»: cada tipo de negocio apunta a un plan
export const ELECCION = [
  { id: 'base', txt: 'Kiosco o almacén', det: 'Un local, una caja' },
  { id: 'crecer', txt: 'Comercio', det: 'Un local con más movimiento' },
  { id: 'pro', txt: 'Varias sucursales', det: 'Locales, depósito o reparto' },
  { id: 'total', txt: 'Empresa', det: 'Equipos y operación grande' },
  { id: 'nose', txt: 'No sé todavía', det: 'Te ayudamos a elegir' },
];

// «¿De qué rubro es tu negocio?» (paso 1 de Planes). Los rubros especializados necesitan su paquete
// (cuenta como 1 módulo extra), así que arrancan en Crecer: Base no se ofrece y los planes lo dicen.
export type RubroPlan = { id: string; txt: string; det: string; paquete?: string; incluye?: string };
export const RUBRO_PLAN: RubroPlan[] = [
  { id: 'comercio', txt: 'Comercio', det: 'Almacén, kiosco, despensa, tienda, carnicería, pescadería' },
  { id: 'mayorista', txt: 'Mayorista o distribuidora', det: 'Venta por mayor, preventa y reparto' },
  { id: 'gastronomia', txt: 'Gastronomía', det: 'Restaurante, bar, pizzería, cafetería', paquete: 'Gastronomía', incluye: 'mesas, comandas a cocina y barra, y stock por receta' },
  { id: 'taller', txt: 'Taller', det: 'Mecánica, service, electrónica', paquete: 'Taller integral', incluye: 'órdenes de trabajo, presupuestos por WhatsApp e historial por patente o equipo' },
  { id: 'bienestar', txt: 'Gimnasio, estética y belleza', det: 'Gimnasio, spa, barbería, peluquería, uñas, tatuajes', paquete: 'Turnos y socios', incluye: 'agenda online con recordatorios, cuotas y socios con aviso de vencimiento' },
  { id: 'salud', txt: 'Consultorios y clínicas', det: 'Médico, odontológico, clínica', paquete: 'Salud', incluye: 'historia clínica, sala de espera, odontograma y obras sociales con copago' },
];


// ---------- Funciona sin luz y sin internet ----------
export const CONTINUIDAD = [
  { i: 'wifi', t: 'Sin internet, seguís vendiendo', d: 'Cobrás, descontás stock y cerrás la caja. Cuando vuelve la conexión, todo se sincroniza solo con la nube.' },
  { i: 'phone', t: 'Sin luz, cobrás desde el celular', d: 'Si se corta la luz en la computadora, abrís el sistema en el celular y seguís facturando con su batería y sus datos.' },
  { i: 'receipt', t: 'Transferencias, QR y tarjeta registradas', d: 'Cada cobro digital queda con su comprobante: banco, alias y número de operación. Cuando entra una transferencia, el sistema te avisa con una notificación y en voz alta. Sin internet también se registra, y se controla al cerrar la caja.' },
  { i: 'shield', t: 'Nada se pierde ni se duplica', d: 'Cada venta hecha sin conexión espera su turno y se sube una sola vez. Los datos de tu local son tuyos y se respaldan.' },
];
export const CONTINUIDAD_NOTA = 'Sin internet el sistema no puede confirmar con el banco que la transferencia entró: la registra con su comprobante y la dejás para controlar al cerrar la caja.';

// ---------- NFC (extra que se suma a cualquier plan) ----------
export const NFC_USOS = [
  { i: 'heart', t: 'Puntos y sellos al instante', d: 'Tu cliente apoya la tarjeta o el celular en el mostrador y suma. Sin app, sin escribir el DNI.' },
  { i: 'users', t: 'Ingreso de socios', d: 'Llaveros para gimnasios, clubes y academias: apoyan y entran, con la cuota al día a la vista.' },
  { i: 'clock', t: 'Fichaje del equipo', d: 'Tu personal ficha con su tarjeta, y quedan las horas listas para la liquidación.' },
  { i: 'phone', t: 'Tu tarjeta digital', d: 'Una tarjeta con tu marca que abre tu WhatsApp o tu catálogo con un toque.' },
];
export const NFC_INCLUYE = 'Lector, tarjetas o llaveros con tu marca y la configuración. Se cotiza aparte y se suma a cualquier plan.';

// ---------- Qué suma cada plan (escalera) ----------
export const ESCALERA = [
  { id: 'base', n: 'Base', lema: 'Ordená tu negocio', suma: 'Incluye', items: ['Punto de venta, lector y balanza', 'Caja, stock, compras y proveedores', 'Clientes, fiado y factura ARCA', 'Funciona sin internet y sin luz', 'Usuarios con permisos y auditoría'] },
  { id: 'crecer', n: 'Crecer', lema: 'Sumá un canal', suma: 'Todo Base, y además', items: ['1 módulo a elección', 'Club y cupones, equipo, logística, tienda online o paquete de tu rubro'] },
  { id: 'pro', n: 'Pro', lema: 'Manejalo con datos', suma: 'Todo Base, y además', items: ['3 módulos a elección', 'Launch Pad y centro inteligente', 'Finanzas: resultados, flujo y gastos', 'Cartelera TV y notificaciones push', 'Sistema personalizado de tu rubro'], destacado: true },
  { id: 'total', n: 'Total', lema: 'Todo el sistema', suma: 'Todo Pro, y además', items: ['Todos los módulos', 'Asistente con IA por voz y escrito', 'Lee facturas de proveedores con IA', 'Contabilidad completa y bots', 'Prioridad en soporte'] },
];

// ---------- Cuadro de funciones y módulos por plan ----------
// true = incluido · false = no incluido · texto = condición
export type FilaMatriz = { f: string; v: [boolean | string, boolean | string, boolean | string, boolean | string] };
export type GrupoMatriz = { g: string; nota?: string; filas: FilaMatriz[] };
export const MATRIZ: GrupoMatriz[] = [
  { g: 'Sistema base · en todos los planes', filas: [
    { f: 'Vender: punto de venta, lector y balanza', v: [true, true, true, true] },
    { f: 'Caja: apertura, cierres X y Z y arqueo', v: [true, true, true, true] },
    { f: 'Stock, compras y proveedores', v: [true, true, true, true] },
    { f: 'Clientes, fiado y cuenta corriente', v: [true, true, true, true] },
    { f: 'Factura electrónica ARCA', v: [true, true, true, true] },
    { f: 'Precios, etiquetas y toma de inventario con el celular', v: [true, true, true, true] },
    { f: 'Funciona sin internet y sin luz (desde el celular)', v: [true, true, true, true] },
    { f: 'Usuarios con permisos por rol y auditoría', v: [true, true, true, true] },
  ] },
  { g: 'Módulos extra', nota: 'Crecer suma 1 módulo a elección, Pro suma 3 y Total los incluye todos.', filas: [
    { f: 'Ventas y fidelización: Club, cupones, monedero y atención al cliente', v: [false, 'A elección', 'A elección', true] },
    { f: 'Equipo y RR. HH.: horarios, tareas, legajos y fichaje', v: [false, 'A elección', 'A elección', true] },
    { f: 'Logística: reparto, hoja de ruta, preventa y depósitos', v: [false, 'A elección', 'A elección', true] },
    { f: 'Canal digital: tienda online, menú QR y pedidos por WhatsApp', v: [false, 'A elección', 'A elección', true] },
    { f: 'Paquete de tu rubro: gastronomía, turnos, salud, taller o socios', v: [false, 'A elección', 'A elección', true] },
  ] },
  { g: 'Solo en Pro y Total', filas: [
    { f: 'Launch Pad: accesos y tareas del día en una pantalla', v: [false, false, true, true] },
    { f: 'Centro inteligente: análisis del negocio y alertas', v: [false, false, true, true] },
    { f: 'Estudio de diseño y Cartelera TV', v: [false, false, true, true] },
    { f: 'Notificaciones push al celular', v: [false, false, true, true] },
    { f: 'Finanzas: resultados, flujo y gastos', v: [false, false, true, true] },
    { f: 'Sistemas personalizados por rubro (taller, servicio técnico, óptica, contable, camping, estacionamiento, ONG)', v: [false, false, true, true] },
  ] },
  { g: 'Solo en Total', filas: [
    { f: 'Asistente de voz y por escrito, con IA', v: [false, false, false, true] },
    { f: 'Lectura de facturas de proveedores con IA', v: [false, false, false, true] },
    { f: 'Contabilidad completa y bots', v: [false, false, false, true] },
    { f: 'Prioridad en soporte', v: [false, false, false, true] },
  ] },
  { g: 'Extras que se suman a cualquier plan', nota: 'Se cotizan en la reunión.', filas: [
    { f: 'NFC: tarjetas y llaveros, sellos con el celular, ingreso de socios y fichaje', v: ['Extra', 'Extra', 'Extra', 'Extra'] },
    { f: 'Portero y seguridad: control de ingresos, alarmas y avisos', v: ['Opcional', 'Opcional', 'Opcional', 'Opcional'] },
  ] },
];

// ---------- Cinco vistas para entender el sistema de un vistazo ----------
// Cuando haya capturas, cargar `img` (por ejemplo '/vistas/vender.webp') y reemplaza el dibujo.
export type Vista = { id: string; t: string; d: string; i: string; items: string[]; img?: string };
export const VISTAS: Vista[] = [
  { id: 'vender', img: '/vistas/vender.webp', t: 'Vender y facturar en segundos', i: 'receipt', d: 'Lector, balanza y factura ARCA en la misma caja.', items: ['Balanzas y lectores conectados', 'Combos y precio por cantidad', 'Cobro mixto y ticket al instante'] },
  { id: 'continuidad', img: '/vistas/continuidad.webp', t: 'Sin luz y sin internet, igual vendés', i: 'wifi', d: 'Seguís cobrando y todo se sincroniza solo.', items: ['Cobro desde el celular', 'Transferencias con su comprobante', 'Cierre de caja siempre al día'] },
  { id: 'online', img: '/vistas/online.webp', t: 'Tu tienda online, con el mismo stock', i: 'globe', d: 'Vendés por la web y el pedido entra al sistema.', items: ['Mercado Pago y transferencia', 'Retiro o envío por código postal', 'Stock único: local y web'] },
  { id: 'clientes', img: '/vistas/clientes.webp', t: 'Clientes que vuelven', i: 'heart', d: 'Club, puntos y atención por WhatsApp.', items: ['Sellos y cupones', 'Calculador de eventos: cuánto llevar para cada fiesta', 'Atención al cliente en un solo lugar'] },
  { id: 'resumen', img: '/vistas/resumen.webp', t: 'Tu negocio a la vista', i: 'spark', d: 'Resumen del día, ganancia y alertas.', items: ['Ventas y ganancia al instante', 'Caja cerrada sin diferencias', 'Stock que se acaba y vencimientos'] },
];

// ---------- Portal del cliente (SistemaIntegralSVB) ----------
// Recomendá y ganá
export const RECOMIENDA = { cada: 3, descuento: 10 }; // cada 3 negocios activos: 10 % en el próximo pago

export const PORTAL = 'https://raveholding.github.io/PortalSVB/#/acceso';
export const SOPORTE = 'https://raveholding.github.io/PortalSVB/#/contacto';

export const INCLUYE_TODOS = [
  'Sistema base completo con factura ARCA',
  'Funciona aunque se corte internet y sincroniza solo',
  'App para computadora y celular',
  'Usuarios con permisos por rol y auditoría',
  'Actualizaciones, respaldo en la nube y soporte por WhatsApp',
  'Migración de tus datos desde Excel u otro sistema',
];

// ---------- Por rubro: hoy y con Vincular Business ----------
// desde: plan inicial cuando el rubro necesita su paquete (cuenta como 1 módulo extra). Igual para los tres rubros.
export type Rubro = { id: string; nombre: string; hoy: string[]; con: string[]; desde?: string };
export const RUBROS: Rubro[] = [
  { id: 'comercios', nombre: 'Comercios', hoy: ['Precios desactualizados en la góndola', 'Fiados anotados en un cuaderno', 'No sabés cuánto ganaste en el día'],
    con: ['Precios y etiquetas al día en un paso', 'Cuenta corriente con aviso por WhatsApp', 'Resumen de ventas y ganancia al cerrar la caja'] },
  { id: 'tiendas', nombre: 'Ropa, accesorios y bazar', hoy: ['Ventas por Instagram y WhatsApp que se pierden en el chat', 'El stock del local y el de la web no coinciden', 'Cobrar y coordinar cada envío a mano, uno por uno'],
    con: ['Tienda online que cobra sola: Mercado Pago o transferencia', 'Un solo stock para el local, la web y las redes', 'Envío cotizado por código postal y el pedido directo al sistema'], desde: 'crecer' },
  { id: 'mayoristas', nombre: 'Mayoristas y distribuidoras', hoy: ['Pedidos por WhatsApp que se pierden', 'Remitos a mano y errores al armar', 'Deudas de clientes difíciles de seguir'],
    con: ['Preventa con el celular y pedidos ordenados', 'Armado, remito y factura en el mismo circuito', 'Saldos y cobranzas al día por cliente'] },
  { id: 'gastronomia', nombre: 'Gastronomía', hoy: ['Comandas en papel que se traspapelan', 'Mesas que no cierran con la caja', 'Insumos que se terminan sin aviso'],
    con: ['Comandas directo a cocina y barra', 'Cada mesa cobrada y en la caja del turno', 'Stock por receta con aviso de faltantes'], desde: 'crecer' },
  { id: 'talleres', nombre: 'Talleres integrales', hoy: ['Presupuestos que nadie aprueba por escrito', 'No sabés qué se le hizo a cada vehículo', 'Repuestos sin control'],
    con: ['Presupuesto aprobado por WhatsApp', 'Historial completo por patente', 'Repuestos descontados de cada orden'], desde: 'crecer' },
  { id: 'servicios', nombre: 'Gimnasios, estética y belleza', hoy: ['Cuotas vencidas sin cobrar', 'Turnos que se pisan', 'Clientes que no vuelven'],
    con: ['Aviso automático de cuota y cobranza', 'Agenda online con recordatorios', 'Club de clientes y promociones'], desde: 'crecer' },
  { id: 'salud', nombre: 'Consultorios y clínicas', hoy: ['Historias clínicas en papel', 'Obras sociales que debitan sin aviso', 'Sala de espera desordenada'],
    con: ['Historia clínica y odontograma en un toque', 'Copago al cobrar y control de débitos', 'Sala de espera en vivo y recordatorios'], desde: 'crecer' },
  { id: 'carnicerias', nombre: 'Carnicerías y pescaderías', hoy: ['Pesar, anotar y cobrar a mano, con errores de kilos', 'Precio por kilo distinto según cuánto lleva el cliente', 'Merma y stock en kilos que nadie controla'],
    con: ['La balanza pasa el peso sola al ticket, con etiqueta y PLU', 'Precio por kilo según la cantidad: desde 5 kg, caja o bulto', 'Stock en kilos y merma registrada por corte'] },
  { id: 'representantes', nombre: 'Representantes de marcas', hoy: ['Catálogos en PDF que cada cliente lee distinto', 'No sabés qué marca vende cada comercio', 'Comisiones y pedidos anotados en varios lados'],
    con: ['Catálogo por marca con precio por display, fardo y pallet', 'Pedidos de cada comercio ordenados por marca', 'Cobranzas y saldos por cliente al día'] },
  { id: 'repuestos', nombre: 'Repuestos y accesorios', hoy: ['Piezas que no encontrás cuando el cliente espera', 'Precios que cambian con el dólar y nadie actualiza', 'Equivalencias de memoria, que se olvidan'],
    con: ['Stock por código y búsqueda en segundos', 'Lista de precios actualizada en un paso', 'Venta a taller o mostrador con cuenta corriente'] },
  { id: 'tabaquerias', nombre: 'Parafernalia y tabaquerías', hoy: ['Faltantes de lo que más rota, sin aviso', 'Precios que suben todas las semanas', 'Venta por mayor y por menor mezcladas'],
    con: ['Aviso de stock mínimo de lo que más se vende', 'Cambio de precios masivo con etiquetas', 'Precio por unidad, display y caja según el cliente'] },
  { id: 'textil', nombre: 'Textil y fiambrerías', hoy: ['Talles y colores que no sabés si quedan', 'Productos con vencimiento que se pasan', 'Pedidos de clientes anotados en cuadernos'],
    con: ['Stock por talle, color o lote', 'Control de vencimientos con aviso', 'Pedidos y cuenta corriente de cada cliente'] },
  { id: 'opticas', nombre: 'Ópticas', hoy: ['Recetas en papel que se pierden', 'Pedidos al laboratorio sin seguimiento', 'Pacientes que no vuelven al control'],
    con: ['Receta OD/OI y orden de laboratorio por etapas', 'Probador virtual con la cámara, en el local y online', 'Aviso por WhatsApp cuando vence el control'], desde: 'pro' },
  { id: 'tecnico', nombre: 'Servicio técnico', hoy: ['Equipos que entran sin registro ni fotos', 'Presupuestos que el cliente dice que nunca aprobó', 'El cliente llama a cada rato para saber cómo va'],
    con: ['Recepción con checklist, fotos, falla y firma', 'Presupuesto aprobado por WhatsApp, con registro', 'El cliente consulta su orden con el número de seguimiento'], desde: 'pro' },
  { id: 'contables', nombre: 'Estudios contables', hoy: ['Vencimientos de cada CUIT en una planilla', 'Datos de ARCA cargados a mano, cliente por cliente', 'Saber quién debe qué, y cuándo'],
    con: ['Agenda de vencimientos por CUIT con alertas', 'Datos de ARCA de toda la cartera en un solo lugar', 'Ficha de cada cliente: IVA, Ganancias y Monotributo'], desde: 'pro' },
  { id: 'predios', nombre: 'Camping y estacionamiento', hoy: ['Consumos y estadías anotados en papel', 'Cobrar la salida lleva minutos y genera discusiones', 'Morosos que nadie sigue'],
    con: ['Mapa en vivo de parcelas o cocheras', 'Todo lo consumido va a la cuenta y se cobra al salir', 'Control de socios y mensuales con deuda'], desde: 'pro' },
  { id: 'ong', nombre: 'ONG de cannabis medicinal', hoy: ['Legajos de pacientes dispersos', 'Vencimientos de REPROCANN sin control', 'Dispensas sin trazabilidad del lote'],
    con: ['Legajo único del paciente con historia clínica', 'Alertas de REPROCANN antes del vencimiento', 'Trazabilidad de cada dispensa: lote, cultivo y stock'], desde: 'pro' },
];

// ---------- Clientes ----------
export const CLIENTES = [
  { nombre: 'Almacén RAVE', logo: '/assets/clientes/almacen-rave.jpg', w: 300, h: 168 },
  { nombre: 'Bacano Show Room Barber Shop', logo: '/assets/clientes/bacano.jpg', w: 180, h: 177 },
  { nombre: 'Seba Chavez Car Service', logo: '/assets/clientes/sebachavez.jpg', w: 200, h: 205 },
  { nombre: 'Clínica del PC', logo: '/assets/clientes/clinica-pc.png', w: 447, h: 447 },
  { nombre: 'Medicinal Terps', logo: '/assets/clientes/medicinal-terps.png', w: 200, h: 200 },
  { nombre: 'Cannabismatica', logo: '/assets/clientes/cannabismatica.jpg', w: 332, h: 120 },
  { nombre: 'Lem Sound', logo: '/assets/clientes/lemsound.jpg', w: 420, h: 99 },
];

// ---------- Preguntas ----------
export const PREGUNTAS = [
  { p: '¿Necesito tarjeta para los 14 días gratis?', r: 'No. Nos escribís por WhatsApp, dejamos tu sistema listo con tus productos y lo usás 14 días sin pagar nada ni dejar datos de pago.' },
  { p: '¿Qué pasa cuando termina el mes?', r: 'Elegís tu plan y el período (mensual, trimestral, semestral, anual o por 2 años) y lo pagás por transferencia. No hay cobros ni renovaciones automáticas: seguís solo si activás un plan, y tus datos siempre son tuyos.' },
  { p: '¿Dónde veo mis pagos y pido soporte?', r: 'En el portal del cliente: ves tu contrato, tus pagos y el estado de tu servicio, y hablás directo con soporte. Tus datos además se respaldan en nuestra nube.' },
  { p: '¿Tienen descuento por recomendar?', r: 'Sí. Cada 3 negocios que nos recomiendes y activen su plan, tenés 10 % de descuento en tu próximo pago. Tu código de recomendación está en el portal del cliente.' },
  { p: '¿Cómo funcionan los planes?', r: 'Todos incluyen el sistema base completo. El plan sube según cuántos módulos extra sumás: ninguno (Base), uno (Crecer), tres (Pro) o todos (Total). Podés cambiar de plan cuando quieras.' },
  { p: '¿Emite factura electrónica?', r: 'Sí. Factura electrónica con ARCA desde el mismo cobro, con tu certificado. Te ayudamos a dar de alta el punto de venta.' },
  { p: '¿Funciona si se corta la luz?', r: 'Si se corta la luz en la computadora, seguís cobrando desde el celular, con su propia batería. Tus datos están en el equipo y se sincronizan con la nube cuando todo vuelve.' },
  { p: '¿Puedo cobrar por transferencia o QR sin internet?', r: 'Sí. Podés registrar el cobro con su comprobante (banco, alias y número de operación) y la venta queda guardada en el equipo. Sin internet el sistema no puede confirmar con el banco que la plata entró: queda registrada como declarada y la controlás al cerrar la caja. Al volver la conexión todo se sincroniza solo.' },
  { p: '¿Qué es el NFC y se paga aparte?', r: 'Son tarjetas y llaveros con chip: tus clientes suman puntos apoyando el celular o la tarjeta, tu equipo ficha, y los socios entran. Es un extra que se suma a cualquier plan; lo cotizamos juntos en la reunión.' },
  { p: '¿Funciona si se corta internet?', r: 'Sí. Seguís vendiendo, cobrando y cerrando la caja. Cuando vuelve la conexión, todo se sincroniza solo con la nube.' },
  { p: '¿Lo puedo usar desde el celular?', r: 'Sí. Se instala como una app en la computadora, la tablet y el celular, sin descargar nada de una tienda.' },
  { p: '¿Pueden adaptarlo a mi negocio?', r: 'Sí. Somos un equipo de Salta: configuramos el sistema con tu forma de trabajar y, si te falta algo, lo desarrollamos a medida.' },
];

// ---------- Fundadores (sus tarjetas NFC son personales y no se enlazan desde la web) ----------
export type Fundador = {
  id: string; nombre: string; rol: string; detalle: string; foto: string;
  whatsapp?: string; whatsappVisible?: string; email: string; linkedin?: string;
};
export const FUNDADORES: Fundador[] = [
  {
    id: 'mateo', nombre: 'Mateo Figallo', rol: 'Software Engineer · Cofundador',
    detalle: 'Te ayudamos a vender más: tienda online conectada al stock, Club de clientes y promociones por WhatsApp, todo en un solo sistema.',
    foto: '/equipo/mateo.jpg', whatsapp: CONTACTO.whatsapp, whatsappVisible: CONTACTO.whatsappVisible, email: CONTACTO.email,
  },
  {
    id: 'nicolas', nombre: 'Nicolás Romero Alvarado', rol: 'Técnico en Programación · Cofundador',
    detalle: 'Te ayudamos a vender más: tienda online conectada al stock, Club de clientes y promociones por WhatsApp, todo en un solo sistema.',
    foto: '/equipo/nicolas.jpg', whatsapp: CONTACTO.whatsapp, whatsappVisible: CONTACTO.whatsappVisible, email: CONTACTO.email,
  },
];
