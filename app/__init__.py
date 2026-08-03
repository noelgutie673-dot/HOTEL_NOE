from flask import Flask, render_template
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import os

load_dotenv()

db = SQLAlchemy()

def create_app():

    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = (
        f"mysql+pymysql://"
        f"{os.getenv('DB_USER')}:"
        f"{os.getenv('DB_PASSWORD')}@"
        f"{os.getenv('DB_HOST')}:"
        f"{os.getenv('DB_PORT')}/"
        f"{os.getenv('DB_NAME')}"
    )

    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)

    # Importar los Blueprints
    from app.routes.huesped_routes import huesped_bp
    from app.routes.habitacion_routes import habitacion_bp
    from app.routes.empleado_routes import empleado_bp
    from app.routes.pago_routes import pago_bp
    from app.routes.reserva_routes import reserva_bp

    # Registrar los Blueprints
    app.register_blueprint(huesped_bp)
    app.register_blueprint(habitacion_bp)
    app.register_blueprint(empleado_bp)
    app.register_blueprint(pago_bp)
    app.register_blueprint(reserva_bp)

    # Página principal
    @app.route("/")
    def home():
        return render_template("index.html")

    return app