from flask import Blueprint, request, jsonify, render_template
from app.services.huesped_service import HuespedService

huesped_bp = Blueprint("huesped_bp", __name__)

# ==========================
# VISTA HTML
# ==========================

@huesped_bp.route("/huespedes")
def vista_huespedes():
    return render_template("huespedes.html")


# ==========================
# API REST
# ==========================

# GET TODOS
@huesped_bp.route("/api/huespedes", methods=["GET"])
def listar_huespedes():

    huespedes = HuespedService.listar()

    return jsonify([h.to_dict() for h in huespedes])


# GET POR ID
@huesped_bp.route("/api/huespedes/<int:id_huesped>", methods=["GET"])
def obtener_huesped(id_huesped):

    huesped = HuespedService.obtener(id_huesped)

    if not huesped:
        return jsonify({"mensaje": "Huésped no encontrado"}), 404

    return jsonify(huesped.to_dict())


# POST
@huesped_bp.route("/api/huespedes", methods=["POST"])
def crear_huesped():

    datos = request.get_json()

    huesped = HuespedService.crear(datos)

    return jsonify(huesped.to_dict()), 201


# PUT
@huesped_bp.route("/api/huespedes/<int:id_huesped>", methods=["PUT"])
def actualizar_huesped(id_huesped):

    datos = request.get_json()

    huesped = HuespedService.actualizar(id_huesped, datos)

    if not huesped:
        return jsonify({"mensaje": "Huésped no encontrado"}), 404

    return jsonify(huesped.to_dict())


# DELETE
@huesped_bp.route("/api/huespedes/<int:id_huesped>", methods=["DELETE"])
def eliminar_huesped(id_huesped):

    eliminado = HuespedService.eliminar(id_huesped)

    if not eliminado:
        return jsonify({"mensaje": "Huésped no encontrado"}), 404

    return jsonify({"mensaje": "Huésped eliminado correctamente"})