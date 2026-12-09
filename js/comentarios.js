"use strict";

const formulario = document.querySelector("#formulario-comentarios");
const listaComentarios = document.querySelector("#lista-comentarios");
const mensajeVacio = document.querySelector("#comentarios-vacios");
const estadoComentarios = document.querySelector("#estado-comentarios");
const claveComentarios = "blog-viajes-comentarios";

let comentarios = [];

function mostrarComentarios() {
  listaComentarios.replaceChildren();

  for (const comentario of comentarios) {
    const elemento = document.createElement("li");
    const autor = document.createElement("strong");
    const texto = document.createElement("p");

    autor.textContent = comentario.nombre;
    texto.textContent = comentario.texto;
    elemento.append(autor, texto);
    listaComentarios.append(elemento);
  }

  mensajeVacio.hidden = comentarios.length > 0;
}

try {
  const guardados = JSON.parse(localStorage.getItem(claveComentarios) ?? "[]");

  if (Array.isArray(guardados)) {
    comentarios = guardados.filter((item) =>
      typeof item?.nombre === "string" && typeof item.texto === "string"
    );
  }
} catch {
  estadoComentarios.textContent = "No se pudieron leer los comentarios guardados.";
}

mostrarComentarios();

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = formulario.elements.nombre.value.trim();
  const texto = formulario.elements.comentario.value.trim();

  if (!nombre || !texto) {
    estadoComentarios.textContent = "Escribe tu nombre y un comentario.";
    return;
  }

  const actualizados = [{ nombre, texto }, ...comentarios];

  try {
    localStorage.setItem(claveComentarios, JSON.stringify(actualizados));
  } catch {
    estadoComentarios.textContent = "No se pudo guardar el comentario en este navegador.";
    return;
  }

  comentarios = actualizados;
  mostrarComentarios();
  formulario.reset();
  estadoComentarios.textContent = "Comentario guardado.";
});