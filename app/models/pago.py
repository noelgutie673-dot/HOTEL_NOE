from app import db

class Pago(db.Model):

    __tablename__ = "pagos"

    id_pago = db.Column(db.Integer, primary_key=True)
    monto = db.Column(db.Float, nullable=False)
    metodo_pago = db.Column(db.String(50), nullable=False)
    fecha_pago = db.Column(db.Date, nullable=False)

    def to_dict(self):
        return {
            "id_pago": self.id_pago,
            "monto": self.monto,
            "metodo_pago": self.metodo_pago,
            "fecha_pago": str(self.fecha_pago)
        }