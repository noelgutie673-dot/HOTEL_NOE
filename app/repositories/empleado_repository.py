from app import db
from app.models.empleado import Empleado

class EmpleadoRepository:

    @staticmethod
    def obtener_todos():
        return Empleado.query.all()

    @staticmethod
    def obtener_por_id(id_empleado):
        return Empleado.query.get(id_empleado)

    @staticmethod
    def crear(empleado):
        db.session.add(empleado)
        db.session.commit()
        return empleado

    @staticmethod
    def actualizar():
        db.session.commit()

    @staticmethod
    def eliminar(empleado):
        db.session.delete(empleado)
        db.session.commit()