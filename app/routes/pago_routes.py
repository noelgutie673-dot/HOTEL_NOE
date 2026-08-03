from flask import Blueprint, request, jsonify, render_template
from app.services.pago_service import PagoService

pago_bp = Blueprint("pago_bp", __name__)

# ==========================
# VISTA HTML
# ==========================

@pago_bp.route("/pagos")
def vista_pagos():

    return render_template("pagos.html")


# ==========================
# API REST
# ==========================

# GET TODOS
@pago_bp.route("/api/pagos", methods=["GET"])
def listar_pagos():

    pagos = PagoService.listar()

    return jsonify([p.to_dict() for p in pagos])


# GET POR ID
@pago_bp.route("/api/pagos/<int:id_pago>", methods=["GET"])
def obtener_pago(id_pago):

    pago = PagoService.obtener(id_pago)

    if not pago:
        return jsonify({"mensaje":"Pago no encontrado"}),404

    return jsonify(pago.to_dict())


# POST
@pago_bp.route("/api/pagos", methods=["POST"])
def crear_pago():

    datos = request.get_json()

    pago = PagoService.crear(datos)

    return jsonify(pago.to_dict()),201


# PUT
@pago_bp.route("/api/pagos/<int:id_pago>", methods=["PUT"])
def actualizar_pago(id_pago):

    datos = request.get_json()

    pago = PagoService.actualizar(id_pago,datos)

    if not pago:
        return jsonify({"mensaje":"Pago no encontrado"}),404

    return jsonify(pago.to_dict())


# DELETE
@pago_bp.route("/api/pagos/<int:id_pago>", methods=["DELETE"])
def eliminar_pago(id_pago):

    eliminado = PagoService.eliminar(id_pago)

    if not eliminado:
        return jsonify({"mensaje":"Pago no encontrado"}),404

    return jsonify({"mensaje":"Pago eliminado correctamente"})