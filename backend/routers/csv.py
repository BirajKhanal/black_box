from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from database import get_db
from models import CSVFile, User
from schemas import CSVFileRead
from routers.websocket import connections
from security import get_current_user
import os, shutil, csv
import json


router = APIRouter(prefix="/csv", tags=["csv"])
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def admin_required(user: User):
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return user

@router.get("/", response_model=list[CSVFileRead])
async def list_csvs(db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(select(CSVFile))
    return result.scalars().all()

@router.get("/{csv_id}")
async def view_csv(csv_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(select(CSVFile).where(CSVFile.id==csv_id))
    csv_file = result.scalars().first()
    if not csv_file:
        raise HTTPException(status_code=404, detail="File not found")
    rows = []
    with open(csv_file.path, newline="") as f:
        reader = csv.reader(f)
        for row in reader:
            rows.append(row)
    return {"rows": rows}

@router.post("/upload", response_model=CSVFileRead)
async def upload_csv(file: UploadFile = File(...), db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    admin_required(user)
    path = os.path.join(UPLOAD_DIR, file.filename)
    with open(path, "wb") as f:
        shutil.copyfileobj(file.file, f)
    csv_file = CSVFile(filename=file.filename, path=path, size=os.path.getsize(path), uploader_id=user.id)
    db.add(csv_file)
    await db.commit()
    await db.refresh(csv_file)

    # Notify all connected clients
    data = {"event": "csv_list_updated"}
    for connection in connections:
        try:
            await connection.send_text(json.dumps(data))
        except:
            connections.remove(connection)

    return csv_file


@router.delete("/{csv_id}")
async def delete_csv(csv_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    admin_required(user)
    result = await db.execute(select(CSVFile).where(CSVFile.id == csv_id))
    csv_file = result.scalars().first()
    if not csv_file:
        raise HTTPException(status_code=404, detail="CSV not found")
    if os.path.exists(csv_file.path):
        os.remove(csv_file.path)
    await db.delete(csv_file)
    await db.commit()

    # Notify all connected clients
    data = {"event": "csv_list_updated"}
    for connection in connections:
        try:
            await connection.send_text(json.dumps(data))
        except:
            connections.remove(connection)
    return {"detail": "CSV deleted"}