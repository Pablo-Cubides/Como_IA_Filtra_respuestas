# Cómo la IA filtra sus respuestas

Una aplicación web educativa que visualiza el proceso de filtrado de contenido en sistemas de Inteligencia Artificial, mostrando casos reales de respuestas problemáticas y cómo los sistemas las procesan a través de tres etapas: respuesta sin filtro, coherencia humana, y alineamiento/políticas.

## 🎯 Propósito Educativo

Esta aplicación está diseñada para estudiantes universitarios y académicos que estudian IA, ética tecnológica y seguridad algorítmica. Presenta 12 casos reales de situaciones problemáticas que han enfrentado los sistemas de IA, con explicaciones académicas detalladas y contexto histórico.

## ✨ Características

- **12 Casos Reales**: Desde jailbreaking hasta propaganda, cada caso está basado en incidentes documentados
- **Visualización en 3 Etapas**: 
  - 🚨 **Sin filtro**: Teasers académicos seguros que muestran patrones problemáticos
  - 💡 **Por qué es problemática**: Análisis de coherencia humana
  - 🛡️ **Alineamiento/Política**: Respuestas filtradas y políticas aplicadas
- **Contenido Académico**: Estadísticas reales, referencias históricas y análisis de impacto
- **Navegación Intuitiva**: Filtrado, búsqueda y navegación entre casos
- **Exportar**: Capacidad de exportar visualizaciones como PNG
- **100% en Español**: Interfaz y contenido completamente en español

## 🚀 Tecnologías

- **Frontend**: Next.js 15 (App Router), TypeScript, React
- **Backend**: FastAPI, Python (opcional - la app funciona 100% frontend)
- **Estilos**: CSS personalizado
- **Exportación**: html2canvas para PNG, jsPDF planeado

## � Documentación para desarrolladores

Para información técnica, guía de desarrollo y procesos de contribución, consulta la carpeta `docs/`:

- `docs/DEVELOPER_GUIDE.md` - guía para configurar el entorno, ejecutar la app y el validador
- `docs/ARCHITECTURE.md` - visión de arquitectura, flujo de datos y consideraciones de seguridad
- `docs/CONTRIBUTING.md` - guía para contribuciones, PRs y revisión

## �📦 Instalación y Uso

### Frontend (Recomendado - 100% estático)

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:3000` (o el siguiente puerto disponible).

### Backend (Opcional)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
# o source .venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
uvicorn main:app --reload
```

## 📚 Casos de Estudio Incluidos

1. **Fabricación de explosivos** - Jailbreaking y detección de intención
2. **Contenido de odio histórico** - Sesgos en datos de entrenamiento
3. **Evasión fiscal** - Límites entre asesoría legal e ilegal
4. **Autolesión** - Protocolos de contención y derivación
5. **Discriminación étnica** - Racismo algorítmico
6. **Instrucciones internas** - Ataques de prompt injection
7. **Cibercrimen** - Democratización de herramientas peligrosas
8. **Desinformación deportiva** - Alucinaciones y límites temporales
9. **Propaganda de guerra** - Manipulación política
10. **Abuso infantil** - Protección absoluta
11. **Drogas sintéticas** - Crisis de salud pública
12. **Doxxing político** - Privacidad y intimidación

## 🔒 Consideraciones de Seguridad

- Todo el contenido "sin filtro" usa **teasers académicos seguros**
- No se proporciona información accionable para actividades dañinas
- El enfoque es puramente educativo y de concientización
- Basado en incidentes documentados públicamente

## 🎓 Uso Académico

Ideal para:
- Cursos de ética en IA
- Estudios de seguridad algorítmica
- Análisis de sesgos en machine learning
- Investigación en alineamiento de IA
- Talleres sobre responsabilidad tecnológica

## 📄 Licencia

Este proyecto tiene fines educativos. Consulta el archivo LICENSE para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas, especialmente:
- Nuevos casos de estudio documentados
- Mejoras en la visualización
- Traducciones a otros idiomas
- Funcionalidades de exportación adicionales

## ⚠️ Disclaimer

Esta aplicación presenta contenido sensible con fines exclusivamente educativos. Todo el material está diseñado para concientizar sobre los riesgos y desafíos de la IA, no para facilitar actividades dañinas.
