from fastapi import FastAPI

from app.routers.chat import router as chat_router

app = FastAPI(
    title="Agente IA IM",
    description="API agente de inteligencia artificial de IM",
    version="0.1.0"
)

app.include_router(chat_router)

@app.get("/")
def root():
    return{
        "message": "IA-IM esta funcionando",
        "version": "0.1.0"
    }


