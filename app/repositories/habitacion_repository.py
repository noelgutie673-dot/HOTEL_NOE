from app import db
from app.models.habitacion import Habitacion

class HabitacionRepository:

    @staticmethod
    def obtener_todos():
        return Habitacion.query.all()

    @staticmethod
    def obtener_por_id(id_habitacion):
        return Habitacion.query.get(id_habitacion)

    @staticmethod
    def crear(habitacion):
        db.session.add(habitacion)
        db.session.commit()
        return habitacion

    @staticmethod
    def actualizar():
        db.session.commit()

    @staticmethod
    def eliminar(habitacion):
        db.session.delete(habitacion)
        db.session.commit()