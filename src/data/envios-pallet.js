// Envio de pallet completo por Flecha Carga (origen Yerba Buena).
// Generado desde "Localidades_Pallet_Flecha_Carga.xlsx" (hoja Destinos Pallet). Relevamiento parcial.
// Para actualizar: pasar el Excel nuevo y regenerar; no editar los precios a mano.

export const RELEVAMIENTO_PALLET = '26/11/2026'

// Adicional por entrega a domicilio, solo en las localidades marcadas con * en el Excel
export const ADICIONAL_DOMICILIO_PALLET = 55000

export const NOTAS_PALLET = [
  'Flecha Carga, origen Yerba Buena. Precio por pallet completo, en ARS.',
  'Las tarifas son a sucursal, agencia o centro logístico de Flecha Carga.',
  'Entrega a domicilio: suma $55.000 y solo está disponible en los destinos que lo indican.',
  'Relevamiento parcial del 26/11/2026: solo figuran los destinos con pallet confirmado.',
]

// [codigo Flecha, localidad, provincia, tarifa 1, tarifa 2, entrega a domicilio]
const FILAS = [
  ["59", "Bahía Blanca", "Buenos Aires", 208259.14, 167429.61, false],
  ["308", "La Plata", "Buenos Aires", 181386.88, 145931.8, false],
  ["260", "Mar del Plata", "Buenos Aires", 208259.14, 167429.61, false],
  ["550", "Tandil", "Buenos Aires", 208259.14, 167429.61, false],
  ["3939", "Barracas", "Capital Federal", 208259.14, 167429.61, true],
  ["3963", "Retiro", "Capital Federal", 208259.14, 167429.61, true],
  ["709", "S F del Valle de Catamarca", "Catamarca", 163659.34, 145931.8, false],
  ["835", "Resistencia", "Chaco", 208259.14, 167429.61, false],
  ["864", "Comodoro Rivadavia", "Chubut", 208259.14, 185576.07, false],
  ["849", "Puerto Madryn", "Chubut", 208259.14, 185576.07, false],
  ["898", "Trelew", "Chubut", 276768.08, 222236.77, false],
  ["1444", "Corrientes", "Corrientes", 181386.88, 163659.34, false],
  ["1489", "Paso de los Libres", "Corrientes", 181386.88, 163659.34, false],
  ["951", "Córdoba", "Córdoba", 181386.88, 163659.34, true],
  ["1171", "Río Cuarto", "Córdoba", 181386.88, 163659.34, false],
  ["1554", "Chajarí", "Entre Ríos", 181386.88, 163659.34, false],
  ["1657", "Concepción del Uruguay", "Entre Ríos", 181386.88, 163659.34, false],
  ["1530", "Concordia", "Entre Ríos", 181386.88, 163659.34, false],
  ["1584", "Gualeguaychú", "Entre Ríos", 181386.88, 163659.34, false],
  ["1627", "Paraná", "Entre Ríos", 181386.88, 163659.34, false],
  ["1725", "Clorinda", "Formosa", 208259.14, 167429.61, false],
  ["1688", "Formosa", "Formosa", 208259.14, 167429.61, false],
  ["1755", "San Salvador de Jujuy", "Jujuy", 181386.88, 163659.34, true],
  ["1877", "Santa Rosa", "La Pampa", 181386.88, 163659.34, false],
  ["1959", "La Rioja", "La Rioja", 163659.34, 145931.8, false],
  ["2026", "Mendoza", "Mendoza", 208259.14, 167429.61, false],
  ["2213", "El Dorado", "Misiones", 181386.88, 163659.34, false],
  ["2269", "Oberá", "Misiones", 181386.88, 163659.34, false],
  ["2206", "Posadas (Municipio de Posadas)", "Misiones", 181386.88, 163659.34, false],
  ["2232", "Puerto Iguazú", "Misiones", 208259.14, 185576.07, false],
  ["2311", "Neuquén", "Neuquén", 208259.14, 185576.07, true],
  ["2449", "General Roca", "Río Negro", 208259.14, 185576.07, false],
  ["2389", "San Carlos de Bariloche", "Río Negro", 208259.14, 185576.07, false],
  ["2544", "Profesor Salvador Mazza (Est. Pocitos)", "Salta", 181386.88, 163659.34, false],
  ["2513", "Salta", "Salta", 181386.88, 163659.34, true],
  ["2587", "San Ramón de la Nueva Orán (Est. Orán)", "Salta", 181386.88, 163659.34, false],
  ["2635", "San Juan", "San Juan", 208259.14, 167429.61, false],
  ["2774", "San Luis", "San Luis", 208259.14, 167429.61, false],
  ["2959", "Reconquista", "Santa Fe", 181386.88, 163659.34, false],
  ["3059", "Rosario", "Santa Fe", 181386.88, 163659.34, false],
  ["2998", "Santa Fe", "Santa Fe", 181386.88, 163659.34, false],
  ["3239", "Santiago del Estero", "Santiago del Estero", 163659.34, 145931.8, false],
]

export const DESTINOS_PALLET = FILAS.map(([codigo, destino, provincia, tarifa1, tarifa2, domicilio]) => ({ codigo, destino, provincia, tarifa1, tarifa2, domicilio }))
