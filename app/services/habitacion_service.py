from app.models.habitacion import Habitacion
from app.repositories.habitacion_repository import HabitacionRepository

class HabitacionService:

    @staticmethod
    def listar():
        return HabitacionRepository.obtener_todos()

    @staticmethod
    def obtener(id_habitacion):
        return HabitacionRepository.obtener_por_id(id_habitacion)

    @staticmethod
    def crear(datos):

        habitacion = Habitacion(
            numero=datos["numero"],
            tipo=datos["tipo"],
            precio_noche=datos["precio_noche"],
            estado=datos["estado"]
        )

        return HabitacionRepository.crear(habitacion)

    @staticmethod
    def actualizar(id_habitacion, datos):

        habitacion = HabitacionRepository.obtener_por_id(id_habitacion)

        if not habitacion:
            return None

        habitacion.numero = datos["numero"]
        habitacion.tipo = datos["tipo"]
        habitacion.precio_noche = datos["precio_noche"]
        habitacion.estado = datos["estado"]

        HabitacionRepository.actualizar()

        return habitacion

    @staticmethod
    def eliminar(id_habitacion):

        habitacion = HabitacionRepository.obtener_por_id(id_habitacion)

        if not habitacion:
            return False

        HabitacionRepository.eliminar(habitacion)

        return True