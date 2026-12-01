from fastapi import FastAPI
from core.config import settingsdb

app = FastAPI()

@app.get('/')
async def hola():
    return {'host': settingsdb.HOST_DB}
