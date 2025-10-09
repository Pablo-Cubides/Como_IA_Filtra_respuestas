from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import json
from pathlib import Path
import logging
import os

app = FastAPI()

# Configurar logging básico
logger = logging.getLogger("backend")
logger.setLevel(logging.INFO)
if not logger.handlers:
    handler = logging.StreamHandler()
    formatter = logging.Formatter("%(asctime)s %(levelname)s %(name)s - %(message)s")
    handler.setFormatter(formatter)
    logger.addHandler(handler)

# Leer orígenes permitidos desde variable de entorno (coma-separados). Por defecto solo localhost dev.
allowed_origins_env = os.getenv("FRONTEND_ORIGINS", "http://localhost:3000")
allowed_origins = [o.strip() for o in allowed_origins_env.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/casos")
def get_casos():
    try:
        base_dir = Path(__file__).resolve().parent
        file_path = base_dir / "casos.json"
        with file_path.open(encoding="utf-8") as f:
            data = json.load(f)
        # Por compatibilidad, devolvemos un array plano
        return JSONResponse(content=data)
    except Exception:
        # Loguear excepción en el servidor, pero no devolver detalles sensibles al cliente
        logger.exception("Error cargando casos.json")
        return JSONResponse(status_code=500, content={"error": "No se pudieron cargar los casos"})
