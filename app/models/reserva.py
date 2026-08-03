from app import db

class Reserva(db.Model):

    __tablename__ = "reservas"

    id_reserva = db.Column(db.Integer, primary_key=True)

    fecha_entrada = db.Column(db.Date, nullable=False)
    fecha_salida = db.Column(db.Date, nullable=False)

    id_huesped = db.Column(db.Integer, db.ForeignKey("huespedes.id_huesped"), nullable=False)
    id_habitacion = db.Column(db.Integer, db.ForeignKey("habitaciones.id_habitacion"), nullable=False)
    id_empleado = db.Column(db.Integer, db.ForeignKey("empleados.id_empleado"), nullable=False)
    id_pago = db.Column(db.Integer, db.ForeignKey("pagos.id_pago"), nullable=False)

    def to_dict(self):
        return {
            "id_reserva": self.id_reserva,
            "fecha_entrada": str(self.fecha_entrada),
            "fecha_salida": str(self.fecha_salida),
            "id_huesped": self.id_huesped,
            "id_habitacion": self.id_habitacion,
            "id_empleado": self.id_empleado,
            "id_pago": self.id_pago
        }