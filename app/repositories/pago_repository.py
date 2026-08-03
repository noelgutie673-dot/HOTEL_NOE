from app import db
from app.models.pago import Pago

class PagoRepository:

    @staticmethod
    def obtener_todos():
        return Pago.query.all()

    @staticmethod
    def obtener_por_id(id_pago):
        return Pago.query.get(id_pago)

    @staticmethod
    def crear(pago):
        db.session.add(pago)
        db.session.commit()
        return pago

    @staticmethod
    def actualizar():
        db.session.commit()

    @staticmethod
    def eliminar(pago):
        db.session.delete(pago)
        db.session.commit()