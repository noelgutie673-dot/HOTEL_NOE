from app import db

class Habitacion(db.Model):

    __tablename__ = "habitaciones"

    id_habitacion = db.Column(db.Integer, primary_key=True)
    numero = db.Column(db.String(10), unique=True, nullable=False)
    tipo = db.Column(db.String(50), nullable=False)
    precio_noche = db.Column(db.Float, nullable=False)
    estado = db.Column(db.String(30), nullable=False)

    def to_dict(self):
        return {
            "id_habitacion": self.id_habitacion,
            "numero": self.numero,
            "tipo": self.tipo,
            "precio_noche": self.precio_noche,
            "estado": self.estado
        }