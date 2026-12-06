    $(document).ready(function () {

    // rellenar options
    $.getJSON("data/data.json").done(function (data) {
        const destinos = Array.isArray(data) ? data : data.destinos;
        const categorias = [];

        $.each(destinos, function (index, destino) {
        if (!categorias.includes(destino.categoria)) {
            categorias.push(destino.categoria);
            $("#filtro-categoria").append(
            `<option value="${destino.categoria}">${destino.categoria}</option>`
            );
        }
        });
    });

    // filtro activo
    function aplicarFiltros() {
        const textoBuscado = $("#buscador").val().toLowerCase().trim();
        const categoriaElegida = $("#filtro-categoria").val();
        let visibles = 0;

        $("#lista-destinos .tarjeta-destino").each(function () {
        const tarjeta = $(this);
        const titulo = tarjeta.find(".tarjeta-titulo").text().toLowerCase();
        const categoria = tarjeta.find(".tarjeta-categoria").text();

        const coincideNombre = titulo.includes(textoBuscado);
        const coincideCategoria = categoriaElegida === "" || categoria === categoriaElegida;

        if (coincideNombre && coincideCategoria) {
            tarjeta.show();
            visibles++;
        } else {
            tarjeta.hide();
        }
        });

        // no results
        $("#sin-resultados").remove();
        if (visibles === 0) {
        $("#lista-destinos").append(
            '<p id="sin-resultados">No se encontraron destinos con esos criterios.</p>'
        );
        }
    }

    // activar
    $("#buscador").on("input", aplicarFiltros);
    $("#filtro-categoria").on("change", aplicarFiltros);

    });