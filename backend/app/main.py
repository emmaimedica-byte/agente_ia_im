from fastapi import FastAPI

app = FastAPI(
    title="Agente IA IM",
    description="API agente de inteligencia artificial de IM",
    version="0.1.0"
)

@app.get("/")
def root():
    return{
        "message": "IA-IM esta funcionando",
        "version": "0.1.0"
    }