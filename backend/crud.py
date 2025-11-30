# app/crud.py
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from models import User, CsvFile
from backend.security import hash_password
from datetime import datetime

async def get_user_by_username(username: str, session: AsyncSession = None):
    result = await session.execute(select(User).where(User.username == username))
    return result.scalar_one_or_none()

async def create_user(username: str, password: str, session: AsyncSession, role: str = "user"):
    user = User(username=username, password_hash=hash_password(password), role=role)
    session.add(user)
    await session.commit()
    await session.refresh(user)
    return user

async def create_csv_record(filename: str, path: str, size: int, uploader_id: int, session: AsyncSession):
    csv = CsvFile(filename=filename, path=path, size=size, uploader_id=uploader_id)
    session.add(csv)
    await session.commit()
    await session.refresh(csv)
    return csv

async def list_csv_files(session: AsyncSession):
    result = await session.execute(select(CsvFile))
    return result.scalars().all()

async def get_csv_by_id(file_id: int, session: AsyncSession):
    result = await session.execute(select(CsvFile).where(CsvFile.id == file_id))
    return result.scalar_one_or_none()