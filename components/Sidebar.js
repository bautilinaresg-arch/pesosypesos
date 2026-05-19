// components/Sidebar.js
import { DOLAR_TABLE, ONS } from '../lib/articles';

export default function Sidebar({ onOpenArticle }) {
  return (
    <aside>
      {/* DOLAR TABLE */}
      <div className="sidebar-widget">
        <div className="widget-title">Tipos de cambio hoy</div>
        <table className="data-table">
          <tbody>
            {DOLAR_TABLE.map((row, i) => (
              <tr key={i}>
                <td>{row.label}</td>
                <td className={row.dir !== 'neutral' ? row.dir : ''}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="spread-row">
          <span>Brecha MEP / Oficial</span>
          <span>7.3%</span>
        </div>
        <div className="spread-row" style={{ borderTop: 'none', marginTop: '1px', paddingTop: 0 }}>
          <span>Brecha Blue / Oficial</span>
          <span>8.4%</span>
        </div>
      </div>

      {/* ORO */}
      <div className="sidebar-widget">
        <div className="widget-title">Oro & Metales preciosos</div>
        <table className="data-table">
          <tbody>
            <tr><td>Oro (USD/oz)</td><td className="up">$3.225</td></tr>
            <tr><td>Oro en pesos/gr</td><td className="up">$4.982.000</td></tr>
            <tr><td>Plata (USD/oz)</td><td>$32.4</td></tr>
            <tr><td>Platino (USD/oz)</td><td className="down">$978</td></tr>
          </tbody>
        </table>
      </div>

      {/* ONS */}
      <div className="sidebar-widget">
        <div className="widget-title">ONs destacadas</div>
        {ONS.map((on, i) => (
          <div key={i} className="ons-row">
            <span>
              <div className="ons-name">{on.name}</div>
              <div className="ons-sub">{on.sub}</div>
            </span>
            <span className={`ons-tir ${on.dir}`}>TIR {on.tir}</span>
          </div>
        ))}
      </div>

      {/* TASAS RAPIDAS */}
      <div className="sidebar-widget">
        <div className="widget-title">Tasas rápidas</div>
        <table className="data-table">
          <tbody>
            <tr><td>Plazo fijo 30d</td><td>32.4% TNA</td></tr>
            <tr><td>Tasa política BCRA</td><td>32% TNA</td></tr>
            <tr><td>Lebac / Lecap</td><td>3.1%/mes</td></tr>
            <tr><td>Préstamo personal</td><td>~75% TNA</td></tr>
          </tbody>
        </table>
      </div>
    </aside>
  );
}
