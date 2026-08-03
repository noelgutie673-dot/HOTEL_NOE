from app.models.pago import Pago
from app.repositories.pago_repository import PagoRepository

class PagoService:

    @staticmethod
    def listar():
        return PagoRepository.obtener_todos()

    @staticmethod
    def obtener(id_pago):
        return PagoRepository.obtener_por_id(id_pago)

    @staticmethod
    def crear(datos):

        pago = Pago(
            monto=datos["monto"],
            metodo_pago=datos["metodo_pago"],
            fecha_pago=datos["fecha_pago"]
        )

        return PagoRepository.crear(pago)

    @staticmethod
    def actualizar(id_pago, datos):

        pago = PagoRepository.obtener_por_id(id_pago)

        if not pago:
            return None

        pago.monto = datos["monto"]
        pago.metodo_pago = datos["metodo_pago"]
        pago.fecha_pago = datos["fecha_pago"]

        PagoRepository.actualizar()

        return pago

    @staticmethod
    def eliminar(id_pago):

        pago = PagoRepository.obtener_por_id(id_pago)

        if not pago:
            return False

        PagoRepository.eliminar(pago)

        return True