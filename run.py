from app import create_app, db

from app.models.huesped import Huesped
from app.models.habitacion import Habitacion
from app.models.empleado import Empleado
from app.models.pago import Pago
from app.models.reserva import Reserva

app = create_app()

with app.app_context():
    db.create_all()

if __name__ == "__main__":
    app.run(debug=True)