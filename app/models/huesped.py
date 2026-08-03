from app import db

class Huesped(db.Model):

    __tablename__ = "huespedes"

    id_huesped = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    dni = db.Column(db.String(8), unique=True, nullable=False)
    telefono = db.Column(db.String(15))
    correo = db.Column(db.String(100))
    direccion = db.Column(db.String(150))

    def to_dict(self):
        return {
            "id_huesped": self.id_huesped,
            "nombre": self.nombre,
            "dni": self.dni,
            "telefono": self.telefono,
            "correo": self.correo,
            "direccion": self.direccion
        }