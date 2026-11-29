from  core.database import db_connection
from sqlalchemy import text


db = db_connection.get_db()
session = next(db)
r = session.query(text("SELECT * FROM usuarios"))

try:
    result=db.execute(text("SELECT * FROM usuarios"))
    print(result.all())
except:
    print("Error")