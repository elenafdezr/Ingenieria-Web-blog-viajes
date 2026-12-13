"use strict";

const formulario = document.querySelector("#formulario-comentarios");
const listaComentarios = document.querySelector("#lista-comentarios");
const mensajeVacio = document.querySelector("#comentarios-vacios");
const estadoComentarios = document.querySelector("#estado-comentarios");
const claveComentarios = "blog-viajes-comentarios";

// 1. leer
const destinoId = new URLSearchParams(window.location.search).get("id") || "general";

let comentarios = [];

function mostrarComentarios() {
  listaComentarios.replaceChildren();

  // 2. filtro
  const comentariosDelDestino = comentarios.filter(
    (comentario) => comentario.destino === destinoId
  );

  for (const comentario of comentariosDelDestino) {
    const elemento = document.createElement("li");
    const autor = document.createElement("strong");
    const texto = document.createElement("p");

    autor.textContent = comentario.nombre;
    texto.textContent = comentario.texto;
    elemento.append(autor, texto);
    listaComentarios.append(elemento);
  }

  mensajeVacio.hidden = comentariosDelDestino.length > 0;
}

try {
  const guardados = JSON.parse(localStorage.getItem(claveComentarios) ?? "[]");

  if (Array.isArray(guardados)) {
    comentarios = guardados.filter((item) =>
      typeof item?.destino === "string" &&
      typeof item.nombre === "string" &&
      typeof item.texto === "string"
    );
  }
} catch {
  estadoComentarios.textContent = "No se pudieron leer los comentarios guardados.";
}

mostrarComentarios();

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!destinoId) {
    estadoComentarios.textContent = "No se ha identificado el destino.";
    return;
  }

  const nombre = formulario.elements.nombre.value.trim();
  const texto = formulario.elements.comentario.value.trim();

  if (!nombre || !texto) {
    estadoComentarios.textContent = "Escribe tu nombre y un comentario.";
    return;
  }

  // 3. save
  const actualizados = [{ destino: destinoId, nombre, texto }, ...comentarios];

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