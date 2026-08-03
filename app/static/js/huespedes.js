//=====================================================
// HOTEL NOE
// Gestión de Huéspedes
// Parte 1
//=====================================================

const API = "/api/huespedes";

const tabla = document.getElementById("tablaHuespedes");
const formulario = document.getElementById("formHuesped");

const modal = document.getElementById("modalHuesped");

const btnNuevo = document.querySelector(".btn-nuevo");

const cerrar = document.querySelector(".cerrar-modal");

const txtBuscar = document.getElementById("buscar");

let listaHuespedes = [];

document.addEventListener("DOMContentLoaded", () => {

    iniciar();

});

function iniciar(){

    if(tabla){

        cargarHuespedes();

    }

    if(btnNuevo){

        btnNuevo.addEventListener("click", abrirNuevo);

    }

    if(cerrar){

        cerrar.addEventListener("click", cerrarModal);

    }

    if(formulario){

        formulario.addEventListener("submit", guardarHuesped);

    }

    if(txtBuscar){

        txtBuscar.addEventListener("keyup", buscarHuesped);

    }

    window.addEventListener("click",(e)=>{

        if(e.target===modal){

            cerrarModal();

        }

    });

}

async function cargarHuespedes(){

    try{

        const respuesta=await fetch(API);

        listaHuespedes=await respuesta.json();

        pintarTabla(listaHuespedes);

    }

    catch(error){

        console.error(error);

    }

}

function pintarTabla(datos){

    tabla.innerHTML="";

    datos.forEach(h=>{

        tabla.innerHTML+=`

        <tr>

            <td>${h.id_huesped}</td>

            <td>${h.nombre}</td>

            <td>${h.dni}</td>

            <td>${h.telefono}</td>

            <td>${h.correo}</td>

            <td>${h.direccion}</td>

            <td>

                <button
                    class="btn-editar"
                    onclick="editar(${h.id_huesped})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminar(${h.id_huesped})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

function buscarHuesped(){

    const texto=txtBuscar.value.toLowerCase();

    const resultado=listaHuespedes.filter(h=>

        h.nombre.toLowerCase().includes(texto) ||

        h.dni.toLowerCase().includes(texto) ||

        h.correo.toLowerCase().includes(texto)

    );

    pintarTabla(resultado);

}

function abrirNuevo(){

    formulario.reset();

    document.getElementById("id_huesped").value="";

    document.getElementById("tituloModal").innerHTML="Nuevo Huésped";

    modal.style.display="flex";

}


async function editar(id){

    try{

        const respuesta=await fetch(`${API}/${id}`);

        const h=await respuesta.json();

        document.getElementById("id_huesped").value=h.id_huesped;

        document.getElementById("nombre").value=h.nombre;

        document.getElementById("dni").value=h.dni;

        document.getElementById("telefono").value=h.telefono;

        document.getElementById("correo").value=h.correo;

        document.getElementById("direccion").value=h.direccion;

        document.getElementById("tituloModal").innerHTML="Editar Huésped";

        modal.style.display="flex";

    }

    catch(error){

        console.error(error);

    }

}//=====================================================
// HOTEL NOE
// Gestión de Huéspedes
// Parte 2
//=====================================================

async function guardarHuesped(e){

    e.preventDefault();

    const id = document.getElementById("id_huesped").value;

    const datos = {

        nombre: document.getElementById("nombre").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        direccion: document.getElementById("direccion").value.trim()

    };

    if(
        datos.nombre === "" ||
        datos.dni === "" ||
        datos.correo === ""
    ){

        Swal.fire({
            icon:"warning",
            title:"Campos obligatorios",
            text:"Complete Nombre, DNI y Correo."
        });

        return;

    }

    try{

        const url = id ? `${API}/${id}` : API;

        const metodo = id ? "PUT" : "POST";

        const respuesta = await fetch(url,{

            method:metodo,

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(datos)

        });

        if(!respuesta.ok){

            throw new Error();

        }

        cerrarModal();

        formulario.reset();

        document.getElementById("id_huesped").value="";

        document.getElementById("tituloModal").innerHTML="Nuevo Huésped";

        await cargarHuespedes();

        Swal.fire({

            icon:"success",

            title:"Éxito",

            text: metodo==="POST"
                ? "Huésped registrado correctamente."
                : "Huésped actualizado correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible guardar la información."

        });

    }

}

async function eliminar(id){

    const resultado = await Swal.fire({

        title:"¿Eliminar huésped?",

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

        await cargarHuespedes();

        Swal.fire({

            icon:"success",

            title:"Eliminado",

            text:"El huésped fue eliminado correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No se pudo eliminar el huésped."

        });

    }

}

//=====================================================
// Funciones auxiliares
//=====================================================

function limpiarFormulario(){

    formulario.reset();

    document.getElementById("id_huesped").value="";

    document.getElementById("tituloModal").innerHTML="Nuevo Huésped";

}

function abrirModal(){

    modal.style.display="flex";

}

function cerrarModal(){

    modal.style.display="none";

}