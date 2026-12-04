    $(document).ready(function () {
    
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    $.getJSON("data/data.json")
        .done(function (data) {
        
        const destinos = Array.isArray(data) ? data : data.destinos;

        // match
        const destino = destinos.find(function (item) {
            return item.id === id;
        });

        // rellenar
            document.title = `${destino.titulo} | Blog de viajes`;

            $("#destino-categoria").text(destino.categoria);
            $("#destino-nombre").text(destino.titulo);
            $("#destino-imagen")
            .attr("src", destino.imagen)
            .attr("alt", destino.titulo);

            // if descripcion
            $("#destino-descripcion").text(destino.descripcion || destino.resumen);
    })
});