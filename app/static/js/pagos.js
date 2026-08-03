// ============================================
// HOTEL NOE
// MÓDULO PAGOS
// PARTE 1
// ============================================

const API = "/api/pagos";

const tabla = document.getElementById("tablaPagos");
const formulario = document.getElementById("formPago");

const modal = document.getElementById("modalPago");

const btnNuevo = document.getElementById("btnNuevoPago");

const cerrar = document.querySelector("#modalPago .cerrar-modal");

const txtBuscar = document.getElementById("buscarPago");

let pagos = [];

//==============================================

document.addEventListener("DOMContentLoaded", iniciar);

//==============================================

function iniciar(){

    if(tabla){
        cargarPagos();
    }

    if(btnNuevo){
        btnNuevo.addEventListener("click", abrirNuevo);
    }

    if(cerrar){
        cerrar.addEventListener("click", cerrarModal);
    }

    if(formulario){
        formulario.addEventListener("submit", guardarPago);
    }

    if(txtBuscar){
        txtBuscar.addEventListener("keyup", buscarPago);
    }

    window.addEventListener("click",(e)=>{

        if(e.target===modal){
            cerrarModal();
        }

    });

}

//==============================================

async function cargarPagos(){

    try{

        const respuesta = await fetch(API);

        pagos = await respuesta.json();

        pintarTabla(pagos);

    }

    catch(error){

        console.error(error);

    }

}

//==============================================

function pintarTabla(lista){

    tabla.innerHTML="";

    lista.forEach(p=>{

        tabla.innerHTML += `

        <tr>

            <td>${p.id_pago}</td>

            <td>S/ ${parseFloat(p.monto).toFixed(2)}</td>

            <td>${p.metodo_pago}</td>

            <td>${p.fecha_pago}</td>

            <td>

                <button
                    class="btn-editar"
                    onclick="editarPago(${p.id_pago})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarPago(${p.id_pago})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

//==============================================

function buscarPago(){

    const texto = txtBuscar.value.toLowerCase();

    const resultado = pagos.filter(p=>

        p.metodo_pago.toLowerCase().includes(texto) ||

        p.fecha_pago.toLowerCase().includes(texto) ||

        p.id_pago.toString().includes(texto)

    );

    pintarTabla(resultado);

}

//==============================================

function abrirNuevo(){

    formulario.reset();

    document.getElementById("id_pago").value="";

    document.getElementById("tituloModalPago").innerHTML="Nuevo Pago";

    modal.style.display="flex";

}

//==============================================

function cerrarModal(){

    modal.style.display="none";

}

//==============================================

async function editarPago(id){

    try{

        const respuesta = await fetch(`${API}/${id}`);

        const pago = await respuesta.json();

        document.getElementById("id_pago").value = pago.id_pago;

        document.getElementById("monto").value = pago.monto;

        document.getElementById("metodo_pago").value = pago.metodo_pago;

        document.getElementById("fecha_pago").value = pago.fecha_pago;

        document.getElementById("tituloModalPago").innerHTML = "Editar Pago";

        modal.style.display = "flex";

    }

    catch(error){

        console.error(error);

    }

}
//==============================================
// GUARDAR PAGO
//==============================================

async function guardarPago(e){

    e.preventDefault();

    const id = document.getElementById("id_pago").value;

    const datos = {

        monto: document.getElementById("monto").value,

        metodo_pago: document.getElementById("metodo_pago").value,

        fecha_pago: document.getElementById("fecha_pago").value

    };

    if(

        datos.monto === "" ||

        datos.metodo_pago === "" ||

        datos.fecha_pago === ""

    ){

        Swal.fire({

            icon:"warning",

            title:"Campos incompletos",

            text:"Complete todos los campos."

        });

        return;

    }

    if(parseFloat(datos.monto) <= 0){

        Swal.fire({

            icon:"warning",

            title:"Monto inválido",

            text:"El monto debe ser mayor que cero."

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

        document.getElementById("id_pago").value = "";

        document.getElementById("tituloModalPago").innerHTML = "Nuevo Pago";

        await cargarPagos();

        Swal.fire({

            icon:"success",

            title:"Éxito",

            text: metodo === "POST"
                ? "Pago registrado correctamente."
                : "Pago actualizado correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible guardar el pago."

        });

    }

}

//==============================================
// ELIMINAR PAGO
//==============================================

async function eliminarPago(id){

    const resultado = await Swal.fire({

        title:"¿Eliminar pago?",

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

        await cargarPagos();

        Swal.fire({

            icon:"success",

            title:"Pago eliminado",

            text:"El pago fue eliminado correctamente.",

            timer:1800,

            showConfirmButton:false

        });

    }

    catch(error){

        console.error(error);

        Swal.fire({

            icon:"error",

            title:"Error",

            text:"No fue posible eliminar el pago."

        });

    }

}