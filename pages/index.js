// pages/index.js
import { useState } from 'react';
import Head from 'next/head';
import Ticker from '../components/Ticker';
import Sidebar from '../components/Sidebar';
import ArticleModal from '../components/ArticleModal';
import {
  ARTICLES,
  INDICATORS,
  CREDITOS_PERSONALES,
  HIPOTECARIOS
} from '../lib/articles';

const SECTIONS = [
  { id: 'portada', label: 'Portada' },
  { id: 'dolar', label: 'Dólar & FX' },
  { id: 'bonos', label: 'Bonos & ONs' },
  { id: 'acciones', label: 'Acciones' },
  { id: 'campo', label: 'Campo' },
  { id: 'bancos', label: 'Bancos & Tasas' },
  { id: 'creditos', label: 'Créditos' },
  { id: 'impuestos', label: 'Impuestos' },
  { id: 'ipos', label: 'IPOs' },
  { id: 'precios', label: 'Precios' },
];

function getDate() {
  const d = new Date();
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${days[d.getDay()]} ${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState('portada');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const featuredArticles = ARTICLES.filter(a => a.featured);
  const sectionArticles = activeSection === 'portada'
    ? ARTICLES
    : ARTICLES.filter(a => a.section === activeSection);

  const bySection = (section) => ARTICLES.filter(a => a.section === section).slice(0, 3);

  return (
    <>
      <Head>
        <title>Pesos & Pesos — Finanzas para todos los argentinos</title>
        <meta name="description" content="El diario financiero argentino. Dólar, bonos, acciones, campo, bancos, créditos e impuestos. Información clara para todos." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* MASTHEAD */}
      <header className="masthead">
        <div className="masthead-inner">
          <div className="masthead-top">
            <div className="logo">Pesos <em>&</em> Pesos</div>
            <div className="masthead-right">
              <div className="tagline">Finanzas para todos los argentinos</div>
              <div className="dateline">{getDate()} · Buenos Aires</div>
            </div>
          </div>
        </div>
      </header>

      {/* TICKER */}
      <Ticker />

      {/* NAV */}
      <nav className="nav-bar">
        <div className="nav-inner">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              className={`nav-item${activeSection === s.id ? ' active' : ''}`}
              onClick={() => setActiveSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="page-container">

        {/* INDICATORS */}
        <div className="section-label">Indicadores clave</div>
        <div className="indicators-grid">
          {INDICATORS.map((ind, i) => (
            <div key={i} className="indicator-card">
              <div className="ind-name">{ind.name}</div>
              <div className="ind-value">{ind.value}</div>
              <div className={`ind-change ${ind.dir}`}>
                {ind.dir === 'up' ? '▲' : ind.dir === 'down' ? '▼' : ''} {ind.change}
              </div>
            </div>
          ))}
        </div>

        {/* MAIN GRID: articles + sidebar */}
        <div className="main-grid">
          <div>
            <div className="section-label">
              {activeSection === 'portada' ? 'Noticias destacadas' : SECTIONS.find(s => s.id === activeSection)?.label}
            </div>

            {(activeSection === 'portada' ? featuredArticles : sectionArticles).map(article => (
              <div
                key={article.id}
                className="article-card"
                onClick={() => setSelectedArticle(article)}
              >
                <div>
                  <span className={`article-tag tag-${article.tag}`}>{article.tagLabel}</span>
                  <span className="explain-pill">¿Qué es esto?</span>
                </div>
                <h2 className="article-title">{article.title}</h2>
                <p className="article-deck">{article.deck}</p>
                <div className="article-meta">{article.date} · {article.time} · Tocá para leer más ↗</div>
              </div>
            ))}

            {sectionArticles.length === 0 && activeSection !== 'portada' && (
              <div style={{ color: 'var(--color-ink-muted)', fontSize: '14px', padding: '2rem 0' }}>
                Próximamente noticias sobre esta sección.
              </div>
            )}
          </div>

          <Sidebar onOpenArticle={setSelectedArticle} />
        </div>

        {/* COMPARADOR CREDITOS PERSONALES */}
        {(activeSection === 'portada' || activeSection === 'creditos' || activeSection === 'bancos') && (
          <>
            <hr className="section-divider" />
            <div className="section-label">Comparador: créditos personales — tasa anual (TNA)</div>
            <div className="comp-grid">
              {CREDITOS_PERSONALES.map((c, i) => (
                <div key={i} className="comp-card">
                  {c.badge === 'best' && <div className="badge-best">✓ Tasa más baja</div>}
                  {c.badge === 'worst' && <div className="badge-worst">↑ Tasa más alta</div>}
                  <div className="comp-bank">{c.banco}</div>
                  <div className={`comp-rate ${c.badge === 'best' ? 'up' : c.badge === 'worst' ? 'down' : ''}`}>{c.tna}</div>
                  <div className="comp-desc">{c.desc}</div>
                </div>
              ))}
            </div>
            <p className="comp-note">Tasas orientativas. Verificar condiciones finales con cada entidad antes de contratar.</p>
          </>
        )}

        {/* COMPARADOR HIPOTECARIOS */}
        {(activeSection === 'portada' || activeSection === 'creditos') && (
          <>
            <hr className="section-divider" />
            <div className="section-label">Comparador: créditos hipotecarios UVA</div>
            <div className="comp-grid">
              {HIPOTECARIOS.map((c, i) => (
                <div key={i} className="comp-card">
                  {c.badge === 'best' && <div className="badge-best">✓ Spread más bajo</div>}
                  <div className="comp-bank">{c.banco}</div>
                  <div className={`comp-rate ${c.badge === 'best' ? 'up' : ''}`}>{c.tna}</div>
                  <div className="comp-desc">{c.desc}</div>
                </div>
              ))}
            </div>
            <p className="comp-note">La cuota UVA varía con la inflación. Comparar con crédito en pesos antes de decidir. Datos al 16/05/2025.</p>
          </>
        )}

        {/* TRES COLUMNAS POR SECCION */}
        {activeSection === 'portada' && (
          <>
            <hr className="section-divider" />
            <div className="three-col">
              {[
                { id: 'bonos', label: 'Bonos soberanos' },
                { id: 'acciones', label: 'Acciones & Cedears' },
                { id: 'impuestos', label: 'Impuestos & Cargas' },
              ].map(col => (
                <div key={col.id}>
                  <div className="section-label">{col.label}</div>
                  {bySection(col.id).map(a => (
                    <div key={a.id} className="mini-news" onClick={() => setSelectedArticle(a)}>
                      <span className={`article-tag tag-${a.tag}`}>{a.tagLabel}</span>
                      <div className="article-title small">{a.title}</div>
                      <div className="article-meta">{a.date} · {a.time}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}

        {/* PROMO BAND */}
        <div className="promo-band">
          <div>
            <h3>¿No entendés algún término financiero?</h3>
            <p>Cada nota incluye una explicación en lenguaje simple. Sin vueltas, sin tecnicismos.</p>
          </div>
          <button className="promo-btn" onClick={() => setSelectedArticle(ARTICLES[0])}>
            Ver ejemplo ↗
          </button>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-logo">Pesos <em>&</em> Pesos</div>
          <div className="footer-tagline">Finanzas para todos los argentinos — sin tecnicismos</div>
          <div className="footer-links">
            {SECTIONS.map(s => (
              <a key={s.id} href="#" onClick={(e) => { e.preventDefault(); setActiveSection(s.id); window.scrollTo(0,0); }}>
                {s.label}
              </a>
            ))}
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} Pesos & Pesos. Información de carácter periodístico e informativo.
            No constituye asesoramiento financiero, impositivo ni legal.
          </div>
        </div>
      </footer>

      {/* MODAL */}
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </>
  );
}
