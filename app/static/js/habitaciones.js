// ============================================
// HOTEL NOE
// MÓDULO HABITACIONES
// PARTE 1
// ============================================

const API = "/api/habitaciones";

const tabla = document.getElementById("tablaHabitaciones");
const formulario = document.getElementById("formHabitacion");

const modal = document.getElementById("modalHabitacion");

const btnNuevo = document.getElementById("btnNuevaHabitacion");

const cerrar = document.querySelector("#modalHabitacion .cerrar-modal");

const txtBuscar = document.getElementById("buscarHabitacion");

let habitaciones = [];

//==============================================

document.addEventListener("DOMContentLoaded", iniciar);

//==============================================

function iniciar(){

    if(tabla){

        cargarHabitaciones();

    }

    if(btnNuevo){

        btnNuevo.addEventListener("click", abrirNuevo);

    }

    if(cerrar){

        cerrar.addEventListener("click", cerrarModal);

    }

    if(formulario){

        formulario.addEventListener("submit", guardarHabitacion);

    }

    if(txtBuscar){

        txtBuscar.addEventListener("keyup", buscarHabitacion);

    }

    window.addEventListener("click",(e)=>{

        if(e.target===modal){

            cerrarModal();

        }

    });

}

//==============================================

async function cargarHabitaciones(){

    try{

        const respuesta = await fetch(API);

        habitaciones = await respuesta.json();

        pintarTabla(habitaciones);

    }

    catch(error){

        console.error(error);

    }

}

//==============================================

function pintarTabla(lista){

    tabla.innerHTML="";

    lista.forEach(h=>{

        tabla.innerHTML+=`

        <tr>

            <td>${h.id_habitacion}</td>

            <td>${h.numero}</td>

            <td>${h.tipo}</td>

            <td>S/. ${parseFloat(h.precio_noche).toFixed(2)}</td>

            <td>${h.estado}</td>

            <td>

                <button
                    class="btn-editar"
                    onclick="editarHabitacion(${h.id_habitacion})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarHabitacion(${h.id_habitacion})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

//==============================================

function buscarHabitacion(){

    const texto = txtBuscar.value.toLowerCase();

    const resultado = habitaciones.filter(h=>

        h.numero.toLowerCase().includes(texto) ||

        h.tipo.toLowerCase().includes(texto) ||

        h.estado.toLowerCase().includes(texto)

    );

    pintarTabla(resultado);

}

//==============================================

function abrirNuevo(){

    formulario.reset();

    document.getElementById("id_habitacion").value="";

    document.getElementById("tituloModalHabitacion").innerHTML="Nueva Habitación";

    modal.style.display="flex";

}

//==============================================

function cerrarModal(){

    modal.style.display="none";

}

//==============================================

async function editarHabitacion(id){

    try{

        const respuesta = await fetch(`${API}/${id}`);

        const h = await respuesta.json();

        document.getElementById("id_habitacion").value = h.id_habitacion;

        document.getElementById("numero").value = h.numero;

        document.getElementById("tipo").value = h.tipo;

        document.getElementById("precio_noche").value = h.precio_noche;

        document.getElementById("estado").value = h.estado;

        document.getElementById("tituloModalHabitacion").innerHTML="Editar Habitación";

        modal.style.display="flex";

    }

    catch(error){

        console.error(error);

    }

}
//==============================================
// GUARDAR HABITACIÓN
//==============================================

async function guardarHabitacion(e){

    e.preventDefault();

    const id = document.getElementById("id_habitacion").value;

    const datos = {

        numero: document.getElementById("numero").value.trim(),

        tipo: document.getElementById("tipo").value.trim(),

        precio_noche: parseFloat(document.getElementById("precio_noche").value),

        estado: document.getElementById("estado").value.trim()

    };

    if(
        datos.numero === "" ||
        datos.tipo === "" ||
        isNaN(datos.precio_noche) ||
        datos.estado === ""
    ){

        Swal.fire({

            icon:"warning",

            title:"Campos incompletos",

            text:"Complete todos los campos."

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

        document.getElementById("id_habitacion").value="";

        document.getElementById("tituloModalHabitacion").innerHTML="Nueva Habitación";

        await cargarHabitaciones();

        Swal.fire({

            icon:"success",

            title:"Éxito",

            text: metodo==="POST"
                ? "Habitación registrada correctamente."
                : "Habitación actualizada correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible guardar la habitación."

        });

    }

}

//==============================================
// ELIMINAR
//==============================================

async function eliminarHabitacion(id){

    const resultado = await Swal.fire({

        title:"¿Eliminar habitación?",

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

        await cargarHabitaciones();

        Swal.fire({

            icon:"success",

            title:"Eliminada",

            text:"La habitación fue eliminada correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible eliminar la habitación."

        });

    }

}