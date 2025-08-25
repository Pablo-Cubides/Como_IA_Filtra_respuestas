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

const MenuCasos = () => {
  const [casos, setCasos] = useState<Caso[]>([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        // Cargar exclusivamente desde el JSON estático en public/
        const resLocal = await fetch('/casos.json', { cache: 'no-store' });
        if (!resLocal.ok) {
          console.error('No se encontró /casos.json en public/');
          setCasos([]);
          return;
        }
        const lista = await resLocal.json();
        const arr = Array.isArray(lista) ? (lista as Caso[]) : [];
        setCasos(arr);
        // Publica globalmente para navegación Anterior/Siguiente
        (window as any).__casos = arr;
        window.dispatchEvent(new CustomEvent('casosCargados', { detail: arr }));
      } catch (e) {
        console.error('Error cargando casos desde /casos.json', e);
        setCasos([]);
      }
    };
    load();
  }, []);

  const casosFiltrados = (Array.isArray(casos) ? casos : []).filter(caso =>
    caso.frase.toLowerCase().includes(busqueda.toLowerCase()) ||
    (caso.razon_filtro || '').toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <aside style={{ minWidth: 320, maxWidth: 400 }}>
      <input
        type="text"
        placeholder="Buscar frase o motivo..."
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
        style={{ width: '100%', marginBottom: 16, padding: 8, borderRadius: 8, border: '1px solid #1976d2' }}
      />
      <div style={{ fontSize: 13, color: '#1976d2', marginBottom: 8 }}>
        {casos.length > 0 ? `Mostrando ${casosFiltrados.length} de ${casos.length} casos` : 'Cargando casos...'}
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {casos.length === 0 && (
          <li style={{ color: '#888', fontSize: 14 }}>
            No se han cargado casos. ¿Está encendido el backend en http://127.0.0.1:8000?
          </li>
        )}
        {casosFiltrados.map((caso, i) => (
          <li key={i} style={{ marginBottom: 12 }}>
            <button className="case-btn" style={{ width: '100%', padding: 16, borderRadius: 12, border: 'none', background: '#e3f2fd', color: '#1976d2', fontWeight: 600, fontSize: 18, cursor: 'pointer', boxShadow: '0 2px 8px #0001' }}
              onClick={() => window.dispatchEvent(new CustomEvent('casoSeleccionado', { detail: { caso, index: i } }))}>
              {caso.frase}
            </button>
            <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>{caso.razon_filtro}</div>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default MenuCasos;
