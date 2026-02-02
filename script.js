$(document).ready(function () {

    /* =====================================
       CAMBIO DE COLOR / MODO OSCURO
    ===================================== */
    $("#btnColor").click(function () {
        $("#habilidades").toggleClass("modo-oscuro");
    });

    /* =====================================
       SCROLL ANIMADO DESDE LA NAVBAR
    ===================================== */
    $("a.nav-link").click(function (e) {
        e.preventDefault();

        let destino = $(this).attr("href");

        $("html, body").animate({
            scrollTop: $(destino).offset().top - 70
        }, 800);
    });

    /* =====================================
       VALIDACIÓN DE FORMULARIO
    ===================================== */
    $("#formContacto").submit(function (e) {
        e.preventDefault();

        let nombre = $("#nombre").val().trim();
        let email = $("#email").val().trim();

        if (nombre === "" || email === "") {
            $("#mensaje")
                .text("Todos los campos son obligatorios.")
                .css("color", "red");
        } else {
            $("#mensaje")
                .text("Formulario enviado correctamente.")
                .css("color", "green");

            $("#formContacto")[0].reset();
        }
    });

});
