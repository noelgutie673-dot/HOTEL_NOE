from flask import Blueprint, request, jsonify, render_template
from app.services.empleado_service import EmpleadoService

empleado_bp = Blueprint("empleado_bp", __name__)

# =====================================
# VISTA HTML
# =====================================

@empleado_bp.route("/empleados")
def vista_empleados():
    return render_template("empleados.html")


# =====================================
# API
# =====================================

@empleado_bp.route("/api/empleados", methods=["GET"])
def listar_empleados():

    empleados = EmpleadoService.listar()

    return jsonify([e.to_dict() for e in empleados])


@empleado_bp.route("/api/empleados/<int:id_empleado>", methods=["GET"])
def obtener_empleado(id_empleado):

    empleado = EmpleadoService.obtener(id_empleado)

    if not empleado:
        return jsonify({"mensaje":"Empleado no encontrado"}),404

    return jsonify(empleado.to_dict())


@empleado_bp.route("/api/empleados", methods=["POST"])
def crear_empleado():

    datos = request.get_json()

    empleado = EmpleadoService.crear(datos)

    return jsonify(empleado.to_dict()),201


@empleado_bp.route("/api/empleados/<int:id_empleado>", methods=["PUT"])
def actualizar_empleado(id_empleado):

    datos = request.get_json()

    empleado = EmpleadoService.actualizar(id_empleado,datos)

    if not empleado:
        return jsonify({"mensaje":"Empleado no encontrado"}),404

    return jsonify(empleado.to_dict())


@empleado_bp.route("/api/empleados/<int:id_empleado>", methods=["DELETE"])
def eliminar_empleado(id_empleado):

    eliminado = EmpleadoService.eliminar(id_empleado)

    if not eliminado:
        return jsonify({"mensaje":"Empleado no encontrado"}),404

    return jsonify({"mensaje":"Empleado eliminado correctamente"})