from app.models.huesped import Huesped
from app.repositories.huesped_repository import HuespedRepository

class HuespedService:

    @staticmethod
    def listar():
        return HuespedRepository.obtener_todos()

    @staticmethod
    def obtener(id_huesped):
        return HuespedRepository.obtener_por_id(id_huesped)

    @staticmethod
    def crear(datos):

        huesped = Huesped(
            nombre=datos["nombre"],
            dni=datos["dni"],
            telefono=datos["telefono"],
            correo=datos["correo"],
            direccion=datos["direccion"]
        )

        return HuespedRepository.crear(huesped)

    @staticmethod
    def actualizar(id_huesped, datos):

        huesped = HuespedRepository.obtener_por_id(id_huesped)

        if not huesped:
            return None

        huesped.nombre = datos["nombre"]
        huesped.dni = datos["dni"]
        huesped.telefono = datos["telefono"]
        huesped.correo = datos["correo"]
        huesped.direccion = datos["direccion"]

        HuespedRepository.actualizar()

        return huesped

    @staticmethod
    def eliminar(id_huesped):

        huesped = HuespedRepository.obtener_por_id(id_huesped)

        if not huesped:
            return False

        HuespedRepository.eliminar(huesped)

        return True