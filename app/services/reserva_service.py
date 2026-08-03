from app.models.reserva import Reserva
from app.repositories.reserva_repository import ReservaRepository

class ReservaService:

    @staticmethod
    def listar():
        return ReservaRepository.obtener_todos()

    @staticmethod
    def obtener(id_reserva):
        return ReservaRepository.obtener_por_id(id_reserva)

    @staticmethod
    def crear(datos):

        reserva = Reserva(
            fecha_entrada=datos["fecha_entrada"],
            fecha_salida=datos["fecha_salida"],
            id_huesped=datos["id_huesped"],
            id_habitacion=datos["id_habitacion"],
            id_empleado=datos["id_empleado"],
            id_pago=datos["id_pago"]
        )

        return ReservaRepository.crear(reserva)

    @staticmethod
    def actualizar(id_reserva, datos):

        reserva = ReservaRepository.obtener_por_id(id_reserva)

        if not reserva:
            return None

        reserva.fecha_entrada = datos["fecha_entrada"]
        reserva.fecha_salida = datos["fecha_salida"]
        reserva.id_huesped = datos["id_huesped"]
        reserva.id_habitacion = datos["id_habitacion"]
        reserva.id_empleado = datos["id_empleado"]
        reserva.id_pago = datos["id_pago"]

        ReservaRepository.actualizar()

        return reserva

    @staticmethod
    def eliminar(id_reserva):

        reserva = ReservaRepository.obtener_por_id(id_reserva)

        if not reserva:
            return False

        ReservaRepository.eliminar(reserva)

        return True