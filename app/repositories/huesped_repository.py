from app import db
from app.models.huesped import Huesped

class HuespedRepository:

    @staticmethod
    def obtener_todos():
        return Huesped.query.all()

    @staticmethod
    def obtener_por_id(id_huesped):
        return Huesped.query.get(id_huesped)

    @staticmethod
    def crear(huesped):
        db.session.add(huesped)
        db.session.commit()
        return huesped

    @staticmethod
    def actualizar():
        db.session.commit()

    @staticmethod
    def eliminar(huesped):
        db.session.delete(huesped)
        db.session.commit()