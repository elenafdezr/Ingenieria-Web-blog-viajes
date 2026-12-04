$(document).ready(function () {

    function cargarDatos(destinos){

        const $contenedor = $('#lista-destinos')
        $contenedor.empty()

        $.each(destinos, function (index, destino) {

                // constantes
                const titulo = destino.titulo;
                const categoria = destino.categoria
                const resumen = destino.resumen
                const imagen = destino.imagen
                const id = destino.id

                // construccion
                let destinoHTML = ''
                destinoHTML = `
                            <article class="tarjeta-destino">
                            <div class="tarjeta-imagen tarjeta-imagen--ejemplo" aria-hidden="true">
                            <img class="tarjeta-imagen" src="${imagen}" alt="${titulo}">
                            </div>
                            <div class="tarjeta-contenido">
                                <p class="tarjeta-categoria">${categoria}</p>
                                <h3 class="tarjeta-titulo">${titulo}</h3>
                                <p class="tarjeta-resumen">
                                ${resumen}
                                </p>
                                <a class="tarjeta-enlace" href="destino.html?id=${id}">Ver ficha de ${titulo}</a>
                            </div>
                            </article>
                        `

                $contenedor.append(destinoHTML)
        })};

    // extraccion
    $.getJSON("data/data.json")
        .done(function (data) {
            
            // Extraer array de juegos
            const destinos = Array.isArray(data) ? data : (data.destinos);
            cargarDatos(destinos);
        });

});