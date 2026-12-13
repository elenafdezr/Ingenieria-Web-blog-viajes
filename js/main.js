$(document).ready(function () {

    function cargarDatos(destinos) {
        const contenedor = $('#lista-destinos');
        const imagenes = [];
        contenedor.empty();

        $.each(destinos, function (index, destino) {
            const titulo = destino.titulo;
            const categoria = destino.categoria;
            const resumen = destino.resumen;
            const imagen = destino.imagen;
            const id = destino.id;

            imagenes.push(imagen);

            const destinoHTML = `
                <article class="tarjeta-destino">
                    <div class="tarjeta-imagen tarjeta-imagen--ejemplo" aria-hidden="true">
                        <img class="tarjeta-imagen" src="${imagen}" alt="${titulo}">
                    </div>
                    <div class="tarjeta-contenido">
                        <p class="tarjeta-categoria">${categoria}</p>
                        <h3 class="tarjeta-titulo">${titulo}</h3>
                        <p class="tarjeta-resumen">${resumen}</p>
                        <a class="tarjeta-enlace" href="destino.html?id=${id}">Ver ficha de ${titulo}</a>
                    </div>
                </article>
            `;

            contenedor.append(destinoHTML);
        });

        if (imagenes.length > 0) {
            const indiceAleatorio = Math.floor(Math.random() * imagenes.length);
            const imagenElegida = imagenes[indiceAleatorio];

            $(".portada").css(
                "background-image",
                `linear-gradient(90deg, rgba(10, 38, 29, 0.94), rgba(10, 38, 29, 0.78) 42%, rgba(10, 38, 29, 0.14)), url("${imagenElegida}")`
            );
        }
    }

    $.getJSON("data/data.json")
        .done(function (data) {
            const destinos = Array.isArray(data) ? data : data.destinos;
            cargarDatos(destinos);
        });

});