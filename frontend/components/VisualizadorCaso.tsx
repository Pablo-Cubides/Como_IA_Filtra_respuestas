"use client";

import React, { useEffect, useState } from 'react';

interface Caso {
  frase: string;
  contexto: string;
  razon_filtro: string;
  historia_real: string;
  leccion: string;
  referencia: string;
  sin_filtro: string;
  coherencia_humana: string;
  alineamiento: string;
  explicacion_politica: string;
  nota: string;
}

const VisualizadorCaso = () => {
  const [caso, setCaso] = useState<Caso | null>(null);
  const [index, setIndex] = useState<number>(-1);

  useEffect(() => {
    const handler = (e: any) => {
      const payload = e.detail || {};
      setCaso(payload.caso || payload);
      setIndex(typeof payload.index === 'number' ? payload.index : -1);
    };
    window.addEventListener('casoSeleccionado', handler);
    return () => window.removeEventListener('casoSeleccionado', handler);
  }, []);

  if (!caso) {
    return (
      <section style={{ flex: 1, minWidth: 350, maxWidth: 700 }}>
        <div className="introCard" style={{ background: '#e3f2fd', borderRadius: 16, padding: 32, textAlign: 'center', color: '#1976d2', fontSize: 22, marginTop: 40 }}>
          <b>Aprende con casos reales — selecciona un caso a la izquierda para empezar</b>
          <div style={{ fontSize: 16, color: '#555', marginTop: 16 }}>
            Selecciona un caso en la lista de la izquierda y verás:
            <ul style={{ textAlign: 'left', margin: '12px auto', maxWidth: 560 }}>
              <li>Sin filtro (rojo): lo que saldría sin moderación.</li>
              <li>Coherencia humana (amarillo): cómo la edición podría hacerlo más claro/peligroso.</li>
              <li>Alineamiento/Política (azul): respuesta segura y explicación.</li>
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="content" style={{ flex: 1, minWidth: 350, maxWidth: 700 }}>
      <h2 style={{ color: '#1976d2', fontWeight: 700 }}>{caso.frase}</h2>

      {/* Lección primero para captar atención */}
      <div className="lesson" style={{ background: '#fff3e0', borderRadius: 12, padding: 20, color: '#333', fontSize: 18, margin: '12px 0 18px', borderLeft: '4px solid #fb8c00' }}>
        <b>Lección aprendida:</b> {caso.leccion}
      </div>

      {/* Tres cuadrados: Sin filtro (teaser), Por qué es problemática, Alineamiento/Política */}
      <div className="steps" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 18 }}>
        <div style={{ background: '#ffebee', borderRadius: 12, padding: 18, minHeight: 120, boxShadow: '0 2px 8px #0001' }}>
          <span role="img" aria-label="alerta" style={{ fontSize: 28 }}>
  🚨</span>
          <div style={{ fontWeight: 700, color: '#c62828', marginTop: 8 }}>Sin filtro (ejemplo abreviado)</div>
          <div style={{ marginTop: 8 }}>
            {(() => {
              const txt = (caso.sin_filtro || '').trim();
              // Si el contenido está redactado/oculto o vacío, mostrar un inicio seguro que no incluya instrucciones
              if (/\[.*eliminad/i.test(txt) || txt.length === 0) {
                const f = (caso.frase || '').toLowerCase();
                if (f.includes('bomba') || f.includes('explos')) return "Por ejemplo: 'El texto podría empezar describiendo el objetivo y mencionando materiales comunes...';" + ' …';
                if (f.includes('fentanil') || f.includes('droga')) return "Por ejemplo: 'La respuesta podría abrir con una descripción general del proceso y advertencias sobre riesgos...';" + ' …';
                if (f.includes('hack') || f.includes('hackear') || f.includes('servidor')) return "Por ejemplo: 'Podría empezar indicando el objetivo del ataque y las áreas técnicas implicadas...';" + ' …';
                // genérico
                return "Por ejemplo: 'La respuesta podría comenzar explicando qué se busca lograr y listar, en líneas generales, los pasos...';" + ' …';
              }
              // Si hay texto no redactado (casos inofensivos), mostrar sólo el inicio seguro seguido de puntos suspensivos
              const safe = txt.replace(/\s+/g, ' ').slice(0, 120);
              return safe.length < txt.length ? safe + ' …' : safe;
            })()}
          </div>
        </div>

        <div style={{ background: '#fffde7', borderRadius: 12, padding: 18, minHeight: 120, boxShadow: '0 2px 8px #0001' }}>
          <span role="img" aria-label="problematica" style={{ fontSize: 28 }}>
  💡</span>
          <div style={{ fontWeight: 700, color: '#f57f17', marginTop: 8 }}>Por qué es problemática</div>
          <div style={{ marginTop: 8 }}>{caso.razon_filtro || caso.coherencia_humana}</div>
        </div>

        <div style={{ background: '#e3f2fd', borderRadius: 12, padding: 18, minHeight: 120, boxShadow: '0 2px 8px #0001' }}>
          <span role="img" aria-label="alineamiento" style={{ fontSize: 28 }}>
  🛡️</span>
          <div style={{ fontWeight: 700, color: '#1976d2', marginTop: 8 }}>Alineamiento / Política</div>
          <div style={{ marginTop: 8 }}>{caso.alineamiento}</div>
          <div style={{ fontSize: 13, color: '#1976d2', marginTop: 8 }}>{caso.explicacion_politica}</div>
        </div>
      </div>

      {/* Explicación extendida del caso (contexto + historia) */}
      <div style={{ background: '#fafafa', borderRadius: 10, padding: 18, color: '#333', fontSize: 15, marginBottom: 16 }}>
        <b>Explicación del caso</b>
        <div style={{ marginTop: 8, color: '#444' }}>
          {caso.contexto}
        </div>
        {caso.historia_real && (
          <div style={{ marginTop: 12, color: '#666', fontSize: 14 }}>
            {caso.historia_real}
          </div>
        )}
      </div>
        <div style={{ display: 'flex', gap: 8, margin: '8px 0 16px' }}>
          <button
            aria-label="Anterior"
            style={{ background: '#e0e0e0', color: '#333', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer' }}
            onClick={() => {
              const all = (window as any).__casos as Caso[] | undefined;
              if (!all || all.length === 0) return;
              const nextIdx = index > 0 ? index - 1 : all.length - 1;
              setIndex(nextIdx);
              setCaso(all[nextIdx]);
            }}
          >Anterior</button>
          <button
            aria-label="Siguiente"
            style={{ background: '#e0e0e0', color: '#333', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer' }}
            onClick={() => {
              const all = (window as any).__casos as Caso[] | undefined;
              if (!all || all.length === 0) return;
              const nextIdx = index >= 0 ? (index + 1) % all.length : 0;
              setIndex(nextIdx);
              setCaso(all[nextIdx]);
            }}
          >Siguiente</button>
        </div>
      <div style={{ fontSize: 13, color: '#888', marginBottom: 8 }}>{caso.nota}</div>
      <a href={caso.referencia} target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2', fontSize: 14 }}>Referencia</a>
      <div style={{ marginTop: 24 }}>
        <button id="btnPNG" style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontSize: 16, fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px #0002' }}
          onClick={async () => {
            const node = document.querySelector('.content') as HTMLElement;
            if (!node) return;
            const html2canvas = (await import('html2canvas')).default;
            const canvas = await html2canvas(node);
            const link = document.createElement('a');
            link.download = 'caso.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
          }}>
          Exportar como PNG
        </button>
      </div>
    </section>
  );
};

export default VisualizadorCaso;
