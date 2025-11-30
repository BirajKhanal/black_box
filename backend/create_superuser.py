import asyncio
from getpass import getpass
import typer
from sqlalchemy.ext.asyncio import AsyncSession
from database import async_session
from models import User
from security import hash_password

app = typer.Typer()

@app.command()
def create_superuser():
    """Create a superuser/admin in the database"""
    username = input("username: ").strip()
    password = getpass("Password: ").strip()

    if not username or not password:
        print("Username and password cannot be empty")
        raise typer.Exit()

    async def _create():
        async with async_session() as session:
            # Check if user exists
            existing = await session.execute(
                User.__table__.select().where(User.username == username)
            )
            if existing.first():
                print(f"User '{username}' already exists.")
                return

            user = User(
                username=username,
                hashed_password=hash_password(password),
                role="admin",
            )
            session.add(user)
            await session.commit()
            print(f"Superuser '{username}' created successfully.")

    asyncio.run(_create())

if __name__ == "__main__":
    app()
