# CSV Browser App

## Backend Setup (FastAPI + PostgreSQL)

1. **Navigate to backend folder and create a virtual environment**

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
```

2. **Install dependency**

```bash
pip install -r requirements.txt
```

3. **Database**

Update the .env file

```
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/dbname
```

4. **Create admin user**

```bash
python create_superuser.py
```

## Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```
