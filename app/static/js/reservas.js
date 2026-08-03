// ============================================
// HOTEL NOE
// MÓDULO RESERVAS
// PARTE 1
// ============================================

const API = "/api/reservas";

const tabla = document.getElementById("tablaReservas");
const formulario = document.getElementById("formReserva");

const modal = document.getElementById("modalReserva");

const btnNuevo = document.getElementById("btnNuevaReserva");

const cerrar = document.querySelector("#modalReserva .cerrar-modal");

const txtBuscar = document.getElementById("buscarReserva");

let reservas = [];

//==============================================

document.addEventListener("DOMContentLoaded", iniciar);

//==============================================

function iniciar(){

    if(tabla){

        cargarReservas();

        cargarHuespedes();

        cargarHabitaciones();

        cargarEmpleados();

        cargarPagos();

    }

    if(btnNuevo){

        btnNuevo.addEventListener("click", abrirNuevo);

    }

    if(cerrar){

        cerrar.addEventListener("click", cerrarModal);

    }

    if(formulario){

        formulario.addEventListener("submit", guardarReserva);

    }

    if(txtBuscar){

        txtBuscar.addEventListener("keyup", buscarReserva);

    }

    window.addEventListener("click",(e)=>{

        if(e.target===modal){

            cerrarModal();

        }

    });

}

//==============================================

async function cargarReservas(){

    try{

        const respuesta = await fetch(API);

        reservas = await respuesta.json();

        pintarTabla(reservas);

    }

    catch(error){

        console.error(error);

    }

}

//==============================================

function pintarTabla(lista){

    tabla.innerHTML="";

    lista.forEach(r=>{

        tabla.innerHTML += `

        <tr>

            <td>${r.id_reserva}</td>

            <td>${r.fecha_entrada}</td>

            <td>${r.fecha_salida}</td>

            <td>${r.id_huesped}</td>

            <td>${r.id_habitacion}</td>

            <td>${r.id_empleado}</td>

            <td>${r.id_pago}</td>

            <td>

                <button
                    class="btn-editar"
                    onclick="editarReserva(${r.id_reserva})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarReserva(${r.id_reserva})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

//==============================================

function buscarReserva(){

    const texto = txtBuscar.value.toLowerCase();

    const resultado = reservas.filter(r=>

        r.id_reserva.toString().includes(texto) ||

        r.fecha_entrada.toLowerCase().includes(texto) ||

        r.fecha_salida.toLowerCase().includes(texto)

    );

    pintarTabla(resultado);

}

//==============================================

function abrirNuevo(){

    formulario.reset();

    document.getElementById("id_reserva").value="";

    document.getElementById("tituloModalReserva").innerHTML="Nueva Reserva";

    modal.style.display="flex";

}

//==============================================

function cerrarModal(){

    modal.style.display="none";

}

//==============================================

async function editarReserva(id){

    try{

        const respuesta = await fetch(`${API}/${id}`);

        const r = await respuesta.json();

        document.getElementById("id_reserva").value = r.id_reserva;

        document.getElementById("fecha_entrada").value = r.fecha_entrada;

        document.getElementById("fecha_salida").value = r.fecha_salida;

        document.getElementById("id_huesped").value = r.id_huesped;

        document.getElementById("id_habitacion").value = r.id_habitacion;

        document.getElementById("id_empleado").value = r.id_empleado;

        document.getElementById("id_pago").value = r.id_pago;

        document.getElementById("tituloModalReserva").innerHTML="Editar Reserva";

        modal.style.display="flex";

    }

    catch(error){

        console.error(error);

    }

}

//==============================================
// CARGAR SELECTS
//==============================================

async function cargarHuespedes(){

    const respuesta = await fetch("/api/huespedes");

    const datos = await respuesta.json();

    const select = document.getElementById("id_huesped");

    select.innerHTML='<option value="">Seleccione...</option>';

    datos.forEach(h=>{

        select.innerHTML += `<option value="${h.id_huesped}">${h.nombre}</option>`;

    });

}

async function cargarHabitaciones(){

    const respuesta = await fetch("/api/habitaciones");

    const datos = await respuesta.json();

    const select = document.getElementById("id_habitacion");

    select.innerHTML='<option value="">Seleccione...</option>';

    datos.forEach(h=>{

        select.innerHTML += `<option value="${h.id_habitacion}">${h.numero}</option>`;

    });

}

async function cargarEmpleados(){

    const respuesta = await fetch("/api/empleados");

    const datos = await respuesta.json();

    const select = document.getElementById("id_empleado");

    select.innerHTML='<option value="">Seleccione...</option>';

    datos.forEach(e=>{

        select.innerHTML += `<option value="${e.id_empleado}">${e.nombre}</option>`;

    });

}

async function cargarPagos(){

    const respuesta = await fetch("/api/pagos");

    const datos = await respuesta.json();

    const select = document.getElementById("id_pago");

    select.innerHTML='<option value="">Seleccione...</option>';

    datos.forEach(p=>{

        select.innerHTML += `<option value="${p.id_pago}">Pago #${p.id_pago}</option>`;

    });

}
//==============================================
// GUARDAR RESERVA
//==============================================

async function guardarReserva(e){

    e.preventDefault();

    const id = document.getElementById("id_reserva").value;

    const datos = {

        fecha_entrada: document.getElementById("fecha_entrada").value,

        fecha_salida: document.getElementById("fecha_salida").value,

        id_huesped: document.getElementById("id_huesped").value,

        id_habitacion: document.getElementById("id_habitacion").value,

        id_empleado: document.getElementById("id_empleado").value,

        id_pago: document.getElementById("id_pago").value

    };

    if(

        datos.fecha_entrada==="" ||

        datos.fecha_salida==="" ||

        datos.id_huesped==="" ||

        datos.id_habitacion==="" ||

        datos.id_empleado==="" ||

        datos.id_pago===""

    ){

        Swal.fire({

            icon:"warning",

            title:"Campos incompletos",

            text:"Complete todos los campos."

        });

        return;

    }

    if(datos.fecha_salida < datos.fecha_entrada){

        Swal.fire({

            icon:"warning",

            title:"Fechas incorrectas",

            text:"La fecha de salida no puede ser menor que la fecha de entrada."

        });

        return;

    }

    try{

        const url = id
            ? `${API}/${id}`
            : API;

        const metodo = id
            ? "PUT"
            : "POST";

        const respuesta = await fetch(url,{

            method: metodo,

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(datos)

        });

        if(!respuesta.ok){

            throw new Error();

        }

        cerrarModal();

        formulario.reset();

        document.getElementById("id_reserva").value="";

        document.getElementById("tituloModalReserva").innerHTML="Nueva Reserva";

        await cargarReservas();

        Swal.fire({

            icon:"success",

            title:"Éxito",

            text: metodo==="POST"
                ? "Reserva registrada correctamente."
                : "Reserva actualizada correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible guardar la reserva."

        });

    }

}

//==============================================
// ELIMINAR RESERVA
//==============================================

async function eliminarReserva(id){

    const resultado = await Swal.fire({

        title:"¿Eliminar reserva?",

        text:"Esta acción no se puede deshacer.",

        icon:"warning",

        showCancelButton:true,

        confirmButtonColor:"#d33",

        cancelButtonColor:"#3085d6",

        confirmButtonText:"Sí, eliminar",

        cancelButtonText:"Cancelar"

    });

    if(!resultado.isConfirmed){

        return;

    }

    try{

        const respuesta = await fetch(`${API}/${id}`,{

            method:"DELETE"

        });

        if(!respuesta.ok){

            throw new Error();

        }

        await cargarReservas();

        Swal.fire({

            icon:"success",

            title:"Reserva eliminada",

            text:"La reserva fue eliminada correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible eliminar la reserva."

        });

    }

}