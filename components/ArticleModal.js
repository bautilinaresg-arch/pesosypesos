// components/ArticleModal.js
import { useEffect } from 'react';

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!article) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>

        <div>
          <span className={`article-tag tag-${article.tag}`}>{article.tagLabel}</span>
        </div>
        <h2 className="modal-title">{article.title}</h2>
        <div className="modal-meta">{article.date} · {article.time} · Pesos &amp; Pesos</div>

        <div className="explain-box">
          <div className="explain-box-title">📖 Para entender la nota</div>
          <p>{article.explain.text}</p>
        </div>

        {article.keys && (
          <div className="key-data-grid">
            {article.keys.map((k, i) => (
              <div key={i} className="key-data-item">
                <div className="key-data-label">{k.label}</div>
                <div className={`key-data-value ${k.dir || ''}`}>{k.value}</div>
              </div>
            ))}
          </div>
        )}

        <div
          className="modal-body"
          dangerouslySetInnerHTML={{ __html: article.body }}
        />

        <div className="modal-disclaimer">{article.disclaimer}</div>
      </div>
    </div>
  );
}
