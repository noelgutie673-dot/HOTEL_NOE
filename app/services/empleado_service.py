from app.models.empleado import Empleado
from app.repositories.empleado_repository import EmpleadoRepository

class EmpleadoService:

    @staticmethod
    def listar():
        return EmpleadoRepository.obtener_todos()

    @staticmethod
    def obtener(id_empleado):
        return EmpleadoRepository.obtener_por_id(id_empleado)

    @staticmethod
    def crear(datos):

        empleado = Empleado(
            nombre=datos["nombre"],
            cargo=datos["cargo"],
            telefono=datos["telefono"],
            correo=datos["correo"]
        )

        return EmpleadoRepository.crear(empleado)

    @staticmethod
    def actualizar(id_empleado, datos):

        empleado = EmpleadoRepository.obtener_por_id(id_empleado)

        if not empleado:
            return None

        empleado.nombre = datos["nombre"]
        empleado.cargo = datos["cargo"]
        empleado.telefono = datos["telefono"]
        empleado.correo = datos["correo"]

        EmpleadoRepository.actualizar()

        return empleado

    @staticmethod
    def eliminar(id_empleado):

        empleado = EmpleadoRepository.obtener_por_id(id_empleado)

        if not empleado:
            return False

        EmpleadoRepository.eliminar(empleado)

        return True