from fastapi import APIRouter
from app.schemas.chat import ChatRequest
from app.services.ia_service import procesar_mensaje


router = APIRouter(
    prefix="/api",
    tags=["chat"]
)


@router.post("/chat")
async def chat(request:ChatRequest):
    response = await procesar_mensaje(request.message)

    return{
        "response":response
    }