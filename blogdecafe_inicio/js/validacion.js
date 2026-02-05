/*
  Validación del formulario de contacto
  Implementación propia añadida sobre un proyecto base
  desarrollado como práctica a partir de un curso de Udemy.
*/

//global
let formulario = document.getElementById("formulario");
let errores = document.getElementById("errores");

//elementos  del formulario
let nombre = document.getElementById("nombre");
let email = document.getElementById("email");
let mensaje = document.getElementById("mensaje");

// validaciones
function valNombre(nombre) {
  if (!nombre || nombre.trim() === "") {
    return "Nombre es obligatorio";
  }
  let nombreRegex =
    /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü]+((\s+[-A-Za-zÑñÁáÉéÍíÓóÚúÜü]+)+)?$/;

  if (!nombreRegex.test(nombre)) {
    return "Nombre solo puede contener letras, guiones o espacios.";
  }
  return null;
}

function valEmail(email) {
  if (!email || email.trim() === "") {
    return "Email es obligatorio";
  }
  let emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  if (!emailRegex.test(email)) {
    return "Introduce un email válido.";
  }
  return null;
}

function valMensaje(mensaje) {
  if (!mensaje || mensaje.trim() === "") {
    return "Por favor, escriba un mensaje";
  }
  return null;
}

function mostrarErrores(listaErrores) {
  errores.innerHTML = listaErrores.join("<br>");
  errores.style.display = listaErrores.length > 0 ? "block" : "none";
}

// Función que valida el formulario antes de enviarlo
function validarFormulario(event) {
  event.preventDefault(); //evitamos el envio automatico para poder validar los campos

  let error = [];

  //realizamos las validaciones y si hay algun error, se almacena
  let errorNombre = valNombre(nombre.value);
  if (errorNombre) {
    error.push(`${errorNombre}`);
  }

  let errorEmail = valEmail(email.value);
  if (errorEmail) {
    error.push(`${errorEmail}`);
  }

  let errorMensaje = valMensaje(mensaje.value);
  if (errorMensaje) {
    error.push(`${errorMensaje}`);
  }

  if (error.length > 0) {
    mostrarErrores(error);
    return;
  }

  mostrarErrores([]);

  if (confirm("¿Está seguro de que desea enviar el formulario?")) {
    alert("El formulario se envió correctamente.");
    formulario.submit();
  }
}

formulario.addEventListener("submit", validarFormulario);
