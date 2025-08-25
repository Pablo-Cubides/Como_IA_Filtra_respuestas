"use client";

import MenuCasos from '../components/MenuCasos';
import VisualizadorCaso from '../components/VisualizadorCaso';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', padding: 0 }}>
      <h1 style={{ textAlign: 'center', color: '#1976d2', margin: '2rem 0 1rem' }}>
        Cómo la IA filtra sus respuestas
      </h1>
      <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', justifyContent: 'center', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <MenuCasos />
        <VisualizadorCaso />
      </div>
    </main>
  );
}
