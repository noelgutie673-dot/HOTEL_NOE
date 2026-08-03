from flask import Blueprint, request, jsonify, render_template
from app.services.habitacion_service import HabitacionService

habitacion_bp = Blueprint("habitacion_bp", __name__)

# ==========================
# VISTA HTML
# ==========================

@habitacion_bp.route("/habitaciones")
def vista_habitaciones():
    return render_template("habitaciones.html")


# ==========================
# API REST
# ==========================

# GET TODOS
@habitacion_bp.route("/api/habitaciones", methods=["GET"])
def listar_habitaciones():

    habitaciones = HabitacionService.listar()

    return jsonify([h.to_dict() for h in habitaciones])


# GET POR ID
@habitacion_bp.route("/api/habitaciones/<int:id_habitacion>", methods=["GET"])
def obtener_habitacion(id_habitacion):

    habitacion = HabitacionService.obtener(id_habitacion)

    if not habitacion:
        return jsonify({"mensaje": "Habitación no encontrada"}), 404

    return jsonify(habitacion.to_dict())


# POST
@habitacion_bp.route("/api/habitaciones", methods=["POST"])
def crear_habitacion():

    datos = request.get_json()

    habitacion = HabitacionService.crear(datos)

    return jsonify(habitacion.to_dict()), 201


# PUT
@habitacion_bp.route("/api/habitaciones/<int:id_habitacion>", methods=["PUT"])
def actualizar_habitacion(id_habitacion):

    datos = request.get_json()

    habitacion = HabitacionService.actualizar(id_habitacion, datos)

    if not habitacion:
        return jsonify({"mensaje": "Habitación no encontrada"}), 404

    return jsonify(habitacion.to_dict())


# DELETE
@habitacion_bp.route("/api/habitaciones/<int:id_habitacion>", methods=["DELETE"])
def eliminar_habitacion(id_habitacion):

    eliminado = HabitacionService.eliminar(id_habitacion)

    if not eliminado:
        return jsonify({"mensaje": "Habitación no encontrada"}), 404

    return jsonify({"mensaje": "Habitación eliminada correctamente"})