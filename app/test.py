from core.database import db_connection # Ajusta la ruta si tu SessionLocal está en otro archivo
from models.rol import Rol
from models.estado import Estado
from sqlalchemy import select


db = next(db_connection.get_db())

def probar_rol():

    stmt = select(Rol)
    roles = db.scalars(stmt).all()

    for rol in roles:
        print(f"id_rol {rol.id_rol} nombre_rol {rol.nombre_rol}")


def probar_estado():

    stmt = select(Estado)
    estados = db.scalars(stmt).all()
    for estado in estados:
        print(f"id {estado.id_estado} nombre {estado.nombre_estado}")

if __name__ == "__main__":
    probar_rol()
    print("------------------------------")
    probar_estado()