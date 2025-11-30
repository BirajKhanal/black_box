# backend/routers/websocket.py
from fastapi import APIRouter, WebSocket
from typing import List

router = APIRouter()
connections: List[WebSocket] = []

@router.websocket("/ws/csvs")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    connections.append(websocket)
    try:
        while True:
            await websocket.receive_text()
    except:
        connections.remove(websocket)
