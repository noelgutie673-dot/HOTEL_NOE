// ============================================
// HOTEL NOE
// MÓDULO EMPLEADOS
// PARTE 1
// ============================================

const API = "/api/empleados";

const tabla = document.getElementById("tablaEmpleados");
const formulario = document.getElementById("formEmpleado");

const modal = document.getElementById("modalEmpleado");

const btnNuevo = document.getElementById("btnNuevoEmpleado");

const cerrar = document.querySelector("#modalEmpleado .cerrar-modal");

const txtBuscar = document.getElementById("buscarEmpleado");

let empleados = [];

//==============================================

document.addEventListener("DOMContentLoaded", iniciar);

//==============================================

function iniciar(){

    if(tabla){
        cargarEmpleados();
    }

    if(btnNuevo){
        btnNuevo.addEventListener("click", abrirNuevo);
    }

    if(cerrar){
        cerrar.addEventListener("click", cerrarModal);
    }

    if(formulario){
        formulario.addEventListener("submit", guardarEmpleado);
    }

    if(txtBuscar){
        txtBuscar.addEventListener("keyup", buscarEmpleado);
    }

    window.addEventListener("click",(e)=>{

        if(e.target===modal){
            cerrarModal();
        }

    });

}

//==============================================

async function cargarEmpleados(){

    try{

        const respuesta = await fetch(API);

        empleados = await respuesta.json();

        pintarTabla(empleados);

    }

    catch(error){

        console.error(error);

    }

}

//==============================================

function pintarTabla(lista){

    tabla.innerHTML="";

    lista.forEach(e=>{

        tabla.innerHTML += `

        <tr>

            <td>${e.id_empleado}</td>

            <td>${e.nombre}</td>

            <td>${e.cargo}</td>

            <td>${e.telefono}</td>

            <td>${e.correo}</td>

            <td>

                <button
                    class="btn-editar"
                    onclick="editarEmpleado(${e.id_empleado})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarEmpleado(${e.id_empleado})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

//==============================================

function buscarEmpleado(){

    const texto = txtBuscar.value.toLowerCase();

    const resultado = empleados.filter(e =>

        e.nombre.toLowerCase().includes(texto) ||

        e.cargo.toLowerCase().includes(texto) ||

        e.telefono.toLowerCase().includes(texto) ||

        e.correo.toLowerCase().includes(texto)

    );

    pintarTabla(resultado);

}

//==============================================

function abrirNuevo(){

    formulario.reset();

    document.getElementById("id_empleado").value="";

    document.getElementById("tituloModalEmpleado").innerHTML="Nuevo Empleado";

    modal.style.display="flex";

}

//==============================================

function cerrarModal(){

    modal.style.display="none";

}

//==============================================

async function editarEmpleado(id){

    try{

        const respuesta = await fetch(`${API}/${id}`);

        const e = await respuesta.json();

        document.getElementById("id_empleado").value = e.id_empleado;

        document.getElementById("nombre").value = e.nombre;

        document.getElementById("cargo").value = e.cargo;

        document.getElementById("telefono").value = e.telefono;

        document.getElementById("correo").value = e.correo;

        document.getElementById("tituloModalEmpleado").innerHTML = "Editar Empleado";

        modal.style.display = "flex";

    }

    catch(error){

        console.error(error);

    }

}
//==============================================
// GUARDAR EMPLEADO
//==============================================

async function guardarEmpleado(e){

    e.preventDefault();

    const id = document.getElementById("id_empleado").value;

    const datos = {

        nombre: document.getElementById("nombre").value.trim(),

        cargo: document.getElementById("cargo").value.trim(),

        telefono: document.getElementById("telefono").value.trim(),

        correo: document.getElementById("correo").value.trim()

    };

    if(

        datos.nombre==="" ||

        datos.cargo===""

    ){

        Swal.fire({

            icon:"warning",

            title:"Campos incompletos",

            text:"Complete los campos obligatorios."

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

        document.getElementById("id_empleado").value="";

        document.getElementById("tituloModalEmpleado").innerHTML="Nuevo Empleado";

        await cargarEmpleados();

        Swal.fire({

            icon:"success",

            title:"Éxito",

            text: metodo==="POST"
                ? "Empleado registrado correctamente."
                : "Empleado actualizado correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible guardar el empleado."

        });

    }

}

//==============================================
// ELIMINAR EMPLEADO
//==============================================

async function eliminarEmpleado(id){

    const resultado = await Swal.fire({

        title:"¿Eliminar empleado?",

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

        await cargarEmpleados();

        Swal.fire({

            icon:"success",

            title:"Empleado eliminado",

            text:"El empleado fue eliminado correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible eliminar el empleado."

        });

    }

}