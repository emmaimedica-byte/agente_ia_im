from fastapi import FastAPI
from app.ollama_client import generar_respuesta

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


@app.get("/chat")
async def chat(prompt: str):
    response = await generar_respuesta(prompt)

    return{
        "prompt" : prompt,
        "response": response
    }