from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import json
from pathlib import Path

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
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
    except Exception as e:
        # Respuesta de error simple y log básico
        return JSONResponse(status_code=500, content={"error": "No se pudieron cargar los casos", "detail": str(e)})
