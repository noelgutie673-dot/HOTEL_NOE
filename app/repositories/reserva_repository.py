from app import db
from app.models.reserva import Reserva

class ReservaRepository:

    @staticmethod
    def obtener_todos():
        return Reserva.query.all()

    @staticmethod
    def obtener_por_id(id_reserva):
        return Reserva.query.get(id_reserva)

    @staticmethod
    def crear(reserva):
        db.session.add(reserva)
        db.session.commit()
        return reserva

    @staticmethod
    def actualizar():
        db.session.commit()

    @staticmethod
    def eliminar(reserva):
        db.session.delete(reserva)
        db.session.commit()