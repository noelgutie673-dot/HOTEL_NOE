from flask import Blueprint, request, jsonify, render_template
from app.services.reserva_service import ReservaService

reserva_bp = Blueprint("reserva_bp", __name__)

# ==========================
# VISTA HTML
# ==========================

@reserva_bp.route("/reservas")
def vista_reservas():
    return render_template("reservas.html")


# ==========================
# API REST
# ==========================

@reserva_bp.route("/api/reservas", methods=["GET"])
def listar_reservas():

    reservas = ReservaService.listar()

    return jsonify([r.to_dict() for r in reservas])


@reserva_bp.route("/api/reservas/<int:id_reserva>", methods=["GET"])
def obtener_reserva(id_reserva):

    reserva = ReservaService.obtener(id_reserva)

    if not reserva:
        return jsonify({"mensaje":"Reserva no encontrada"}),404

    return jsonify(reserva.to_dict())


@reserva_bp.route("/api/reservas", methods=["POST"])
def crear_reserva():

    datos = request.get_json()

    reserva = ReservaService.crear(datos)

    return jsonify(reserva.to_dict()),201


@reserva_bp.route("/api/reservas/<int:id_reserva>", methods=["PUT"])
def actualizar_reserva(id_reserva):

    datos = request.get_json()

    reserva = ReservaService.actualizar(id_reserva,datos)

    if not reserva:
        return jsonify({"mensaje":"Reserva no encontrada"}),404

    return jsonify(reserva.to_dict())


@reserva_bp.route("/api/reservas/<int:id_reserva>", methods=["DELETE"])
def eliminar_reserva(id_reserva):

    eliminado = ReservaService.eliminar(id_reserva)

    if not eliminado:
        return jsonify({"mensaje":"Reserva no encontrada"}),404

    return jsonify({"mensaje":"Reserva eliminada correctamente"})