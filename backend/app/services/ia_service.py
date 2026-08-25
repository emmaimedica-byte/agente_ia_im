from app.ollama_client import generar_respuesta

async def procesar_mensaje(message: str) -> str:
    response = await generar_respuesta(message)

    return response