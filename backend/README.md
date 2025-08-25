# Backend - FastAPI

Este backend sirve el archivo `casos.json` con todos los casos y etapas para la app educativa.

## Estructura
- `main.py`: Servidor FastAPI con endpoint `/casos`
- `casos.json`: Archivo de datos precargado

## Uso rápido
1. Instala dependencias: `pip install fastapi uvicorn`
2. Ejecuta el servidor: `uvicorn main:app --reload --host 0.0.0.0 --port 8000`
3. El endpoint `/casos` entrega el JSON de casos para el frontend.

No conecta a ningún LLM ni genera respuestas en vivo. Todo el contenido es estático y educativo.
