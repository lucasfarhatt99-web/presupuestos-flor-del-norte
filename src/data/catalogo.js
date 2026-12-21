// Fuentes: Premium = "Lista de Precios Premium Pais - Diciembre 2026"; Mayorista y Trade = "LPD OCTUBRE 26'"
// Se carga solo el precio por bolsa, en el orden de LISTAS: [premium, mayorista, trade].
// La caja es siempre bolsa x bolsas por caja: los precios de caja de las listas impresas estan redondeados y no se usan.

// Ordenadas de mayor a menor volumen (y de menor a mayor precio)
export const LISTAS = {
  premium: { id: 'premium', nombre: 'Lista Premium País', vigencia: 'Diciembre 2026' },
  mayorista: { id: 'mayorista', nombre: 'Lista Mayorista', vigencia: 'Octubre 2026' },
  trade: { id: 'trade', nombre: 'Lista Trade', vigencia: 'Octubre 2026' },
}

const IDS_LISTAS = Object.keys(LISTAS)

// familia: agrupa productos para interpretar mensajes ("tutucas" -> maiz)
// precios: un precio por bolsa por lista; la caja se calcula. null = el producto no se vende en esa lista.
const paquete = (id, nombre, familia, presentacion, bolsasPorCaja, bultosPorPalet, precios, extra = {}) => ({
  id, nombre, familia, presentacion, tipo: 'paquete', bolsasPorCaja, bultosPorPalet,
  precios: Object.fromEntries(IDS_LISTAS.map((lista, i) => [lista, {
    bolsa: precios[i] ?? null,
    caja: precios[i] == null ? null : precios[i] * bolsasPorCaja,
  }])),
  ...extra,
})

// precios: un precio por bolsa por lista
const granel = (id, nombre, familia, presentacion, bolsasPorPalet, precios, extra = {}) => ({
  id, nombre, familia, presentacion, tipo: 'granel', bolsasPorPalet,
  precios: Object.fromEntries(IDS_LISTAS.map((lista, i) => [lista, { bolsa: precios[i] }])),
  ...extra,
})

export const PRODUCTOS = [
  paquete('mi-sd-80', 'Maíz Inflado Super Dulce', 'maiz', '80 g', 36, 50, [570, 621, 729], { porDefecto: true }),
  paquete('mi-sd-30', 'Maíz Inflado Super Dulce', 'maiz', '30 g', 24, 150, [287, 314, 369]),
  paquete('mi-sd-cap-8', 'Maíz Inflado Super Dulce Capibara', 'maiz', '8 g', 100, 150, [58, 63, 74], { claves: ['capibara'] }),
  paquete('mi-st-80', 'Maíz Inflado con Stevia', 'maiz', '80 g', 36, 50, [656, 718, 842], { claves: ['stevia'] }),
  paquete('av-inst-400', 'Avena Instantánea', 'avena', '400 g', 12, 150, [1144, 1307, 1470], { porDefecto: true, claves: ['instantanea'] }),
  // Solo en lista Premium por ahora (12/11/26). Bultos por palet: sin dato.
  paquete('av-arr-1k', 'Avena Arrollada', 'avena', '1 kg', 18, null, [1650, null, null], { claves: ['arrollada'] }),
  paquete('copos-20', 'Copos de Maíz', 'copos', '20 g', 300, 30, [222, 221, 261], { porDefecto: true }),
  paquete('trigo-sd-50', 'Trigo Inflado Super Dulce', 'trigo', '50 g', 24, 50, [592, 647, 760], { porDefecto: true }),
  paquete('tost-120', 'Tostadas de Arroz', 'tostadas', '120 g', 18, 50, [832, 911, 1069], { porDefecto: true }),
  paquete('alm-180', 'Almohadas', 'almohadas', '180 g', 40, 50, [1396, 1462, 1728], { porDefecto: true }),
  paquete('alm-50', 'Almohadas', 'almohadas', '50 g', 36, 150, [519, 543, 642]),

  granel('mi-sd-5k', 'Maíz Inflado Super Dulce', 'maiz', '5 kg', 50, [17000, 18500, 21500]),
  granel('mi-sd-1k', 'Maíz Inflado Super Dulce', 'maiz', '1 kg', 150, [3400, 3700, 4300]),
  granel('mi-st-5k', 'Maíz Inflado con Stevia', 'maiz', '5 kg', 50, [17500, 19000, 22500], { claves: ['stevia'] }),
  granel('mi-st-1k', 'Maíz Inflado con Stevia', 'maiz', '1 kg', 150, [3500, 3800, 4500], { claves: ['stevia'] }),
  granel('av-inst-30k', 'Avena Instantánea', 'avena', '30 kg', 25, [51600, 58900, 66300], { claves: ['instantanea'] }),
  // Premium: $4.600 el kilo (dic-26). Mayorista y Trade: falta el precio de la bolsa de 3 kg.
  granel('copos-3k', 'Copos de Maíz', 'copos', '3 kg', 150, [13800, null, null]),
  granel('trigo-sd-5k', 'Trigo Inflado Super Dulce', 'trigo', '5 kg', 50, [19000, 20500, 24500]),
  granel('trigo-sd-1k', 'Trigo Inflado Super Dulce', 'trigo', '1 kg', 150, [3800, 4100, 4900]),
  granel('tost-500', 'Tostadas de Arroz', 'tostadas', '500 g', 200, [2600, 2800, 3200]),
  granel('tost-caja-2500', 'Caja de Tostadas de Arroz', 'tostadas', '2,5 kg', 50, [13000, 14000, 16000], { claves: ['caja de tostadas'] }),
  granel('chiz-5k', 'Bolsón Chizito Bajonazo', 'chizito', '5 kg', 24, [24500, 25500, 30000], { claves: ['bolson'] }),
  granel('chiz-1k', 'Chizito Bajonazo', 'chizito', '1 kg', 120, [4900, 5100, 6000], { porDefecto: true }),
  granel('alm-fru-1k', 'Almohadas Frutilla', 'almohadas', '1 kg', 400, [4900, 5100, 6000], { claves: ['frutilla'] }),
  granel('alm-lim-1k', 'Almohadas Limón', 'almohadas', '1 kg', 400, [4900, 5100, 6000], { claves: ['limon'] }),
  granel('alm-man-1k', 'Almohadas Maní', 'almohadas', '1 kg', 400, [5300, 5500, 6500], { claves: ['mani'] }),
  granel('alm-ave-1k', 'Almohadas Avellana', 'almohadas', '1 kg', 400, [5300, 5500, 6500], { claves: ['avellana'] }),
  granel('alm-cho-1k', 'Almohadas Chocolate', 'almohadas', '1 kg', 400, [6100, 6400, 7500], { claves: ['chocolate'] }),
]

// Ya no se ofrecen ni se interpretan, pero los presupuestos guardados con ellos se tienen que poder abrir
const PRODUCTOS_RETIRADOS = [
  granel('copos-3500', 'Copos de Maíz', 'copos', '3,5 kg', 150, [15050, 16450, 19600]),
]

export const SABORES_ALMOHADAS = ['Chocolate', 'Frutilla', 'Avellana', 'Maní', 'Limón']

// Volumen al que aplica cada lista (por familia)
export const CONDICIONES = {
  premium: {
    chizito: 'Mayor a 500 kg',
    maiz: 'Mayor a 1000 kg',
    avena: 'Mayor a 500 kg',
    trigo: 'Mayor a 500 kg',
    almohadas: 'Mayor a 400 kg',
    tostadas: 'Mayor a 100 kg',
  },
  mayorista: {
    chizito: 'Entre 120 y 500 kg',
    maiz: 'Entre 200 y 1000 kg',
    avena: 'Hasta 500 kg',
    trigo: 'Hasta 500 kg',
    almohadas: 'Entre 200 y 400 kg',
    tostadas: 'Hasta 100 kg',
  },
  trade: {
    chizito: 'Hasta 120 kg',
    maiz: 'Hasta 200 kg',
    avena: 'Hasta 100 kg',
    trigo: 'Hasta 100 kg',
    almohadas: 'Hasta 200 kg',
    tostadas: 'Hasta 50 kg',
  },
}

export const FAMILIAS = {
  maiz: 'Maíz Inflado',
  avena: 'Avena',
  copos: 'Copos de Maíz',
  trigo: 'Trigo Inflado',
  tostadas: 'Tostadas de Arroz',
  chizito: 'Chizito',
  almohadas: 'Almohadas',
}

// Formas en que los clientes nombran cada familia en WhatsApp
export const ALIAS_FAMILIA = {
  maiz: ['tutuca', 'pochoclo', 'maiz inflado', 'maiz dulce', 'maiz'],
  avena: ['avena'],
  copos: ['copos', 'copito', 'cereal', 'corn flakes'],
  trigo: ['trigo', 'trigo inflado'],
  tostadas: ['tostada', 'tostadita', 'galleta de arroz', 'galletita de arroz'],
  chizito: ['chizito', 'chizitos', 'bajonazo', 'chisito'],
  almohadas: ['almohada', 'almohadita', 'almohadilla'],
}

export const productoPorId = (id) => PRODUCTOS.find((p) => p.id === id) ?? PRODUCTOS_RETIRADOS.find((p) => p.id === id)

export const estaRetirado = (p) => PRODUCTOS_RETIRADOS.includes(p)

export const etiquetaProducto = (p) => `${p.nombre} ${p.presentacion}`

// Las almohadas en paquete se piden por sabor; el precio es el mismo para todos
export const tieneSabores = (p) => p?.familia === 'almohadas' && p?.tipo === 'paquete'

// Nombre para mostrar en presupuesto y WhatsApp, con el sabor si corresponde
export const etiquetaLinea = (p, sabor) => (tieneSabores(p) && sabor ? `${etiquetaProducto(p)} · ${sabor}` : etiquetaProducto(p))

export const unidadesDe = (p) => (p.tipo === 'paquete' ? ['caja', 'bolsa'] : ['bolsa'])

// null si el producto no tiene precio en esa lista (nunca se cotiza como $0)
export const precioDe = (p, lista, unidad) => p?.precios[lista]?.[unidad] ?? null

export const tienePrecio = (p, lista) => p?.precios[lista]?.bolsa != null
