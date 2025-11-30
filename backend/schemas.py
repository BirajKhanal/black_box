from pydantic import BaseModel
from datetime import datetime

class UserCreate(BaseModel):
    username: str
    password: str

class UserRead(BaseModel):
    id: int
    username: str
    role: str
    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class CSVFileRead(BaseModel):
    id: int
    filename: str
    size: int
    uploader_id: int
    upload_date: datetime
    class Config:
        orm_mode = True
