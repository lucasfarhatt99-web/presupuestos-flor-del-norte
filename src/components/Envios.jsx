import { useState } from 'react'
import { DESTINOS_ENVIO, TARIFAS_ENVIO, OPCIONES_ENVIO, NOTAS_ENVIO } from '../data/envios.js'
import { DESTINOS_PALLET, NOTAS_PALLET, ADICIONAL_DOMICILIO_PALLET } from '../data/envios-pallet.js'
import { normalizar } from '../lib/interpretar.js'

const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 2 })
const MAXIMO = 30

const MODOS = {
  cajas: { id: 'cajas', nombre: 'Por cajas', titulo: 'Cotizador de envíos · PACK GO', destinos: DESTINOS_ENVIO, notas: NOTAS_ENVIO },
  pallet: { id: 'pallet', nombre: 'Pallet completo', titulo: 'Envío por pallet · Flecha Carga', destinos: DESTINOS_PALLET, notas: NOTAS_PALLET },
}

// Se busca sin tildes ni mayusculas; primero los destinos que empiezan con lo escrito
const buscar = (destinos, texto) => {
  const q = normalizar(texto)
  if (q.length < 2) return []
  const puntuados = []
  for (const d of destinos) {
    const destino = normalizar(d.destino)
    const provincia = normalizar(d.provincia)
    if (destino.startsWith(q)) puntuados.push([0, d])
    else if (destino.includes(q)) puntuados.push([1, d])
    else if (provincia.includes(q)) puntuados.push([2, d])
  }
  return puntuados.sort((a, b) => a[0] - b[0] || a[1].destino.localeCompare(b[1].destino)).map(([, d]) => d)
}

function TarjetaCajas({ d }) {
  return (
    <article className={`destino ${d.tarifa ? '' : 'sin-servicio'}`}>
      <header>
        <strong>{d.destino}</strong>
        <span>{d.provincia}</span>
      </header>
      {d.tarifa ? (
        <dl>
          {OPCIONES_ENVIO.map((o) => {
            const tarifa = TARIFAS_ENVIO[d.tarifa]
            return (
              <div key={o.id}>
                <dt>{o.nombre}<small>{o.detalle(tarifa, pesos.format)}</small></dt>
                <dd>{pesos.format(o.precio(tarifa))}</dd>
              </div>
            )
          })}
        </dl>
      ) : (
        <p className="motivo-envio">Sin envío a sucursal ({d.motivo})</p>
      )}
    </article>
  )
}

// Las dos tarifas se muestran con el nombre que traen en el Excel de Flecha Carga
function TarjetaPallet({ d }) {
  return (
    <article className="destino">
      <header>
        <strong>{d.destino}</strong>
        <span>{d.provincia}</span>
      </header>
      <dl>
        <div>
          <dt>Tarifa 1<small>A sucursal</small></dt>
          <dd>{pesos.format(d.tarifa1)}</dd>
        </div>
        <div>
          <dt>Tarifa 2<small>A sucursal</small></dt>
          <dd>{pesos.format(d.tarifa2)}</dd>
        </div>
      </dl>
      <p className={`domicilio-pallet ${d.domicilio ? 'si' : ''}`}>
        {d.domicilio
          ? `Entrega a domicilio disponible: + ${pesos.format(ADICIONAL_DOMICILIO_PALLET)}`
          : 'Sin entrega a domicilio'}
      </p>
      <p className="codigo-flecha">Código Flecha {d.codigo}</p>
    </article>
  )
}

export default function Envios() {
  const [texto, setTexto] = useState('')
  const [modo, setModo] = useState('cajas')
  const actual = MODOS[modo]
  const resultados = buscar(actual.destinos, texto)
  const Tarjeta = modo === 'pallet' ? TarjetaPallet : TarjetaCajas

  return (
    <section className="panel envios">
      <div className="envios-cabecera">
        <h2>{actual.titulo}</h2>
        <div className="segmentado modo-envio">
          {Object.values(MODOS).map((m) => (
            <button key={m.id} className={modo === m.id ? 'activo' : ''} onClick={() => setModo(m.id)}>{m.nombre}</button>
          ))}
        </div>
      </div>
      <input
        className="buscador"
        type="search"
        autoFocus
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscá un destino o una provincia (ej: Salta, Bahía Blanca)"
      />

      {texto.trim().length < 2 ? (
        <ul className="notas-envio">{actual.notas.map((n) => <li key={n}>{n}</li>)}</ul>
      ) : resultados.length === 0 ? (
        <p className="vacio">
          No hay destinos que coincidan con "{texto}"
          {modo === 'pallet' ? ' entre los que tienen pallet confirmado.' : '.'}
        </p>
      ) : (
        <>
          {resultados.length > MAXIMO && <p className="nota">Mostrando {MAXIMO} de {resultados.length}. Escribí más para afinar.</p>}
          <div className="destinos">
            {resultados.slice(0, MAXIMO).map((d) => <Tarjeta key={`${d.provincia}-${d.destino}`} d={d} />)}
          </div>
        </>
      )}
    </section>
  )
}
