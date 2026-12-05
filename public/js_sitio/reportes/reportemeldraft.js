
//=================================================
// LOAD PAGINA

var opcion = 0
var ruta_storage_guardar = '/reportes';

//=================================================
// TABLA MEL DRAFT
//=================================================

var reporteregistro_id = 0; 
var areas_poe = 1;

$(document).ready(function () {
	
	obtenerdatos()
	
	setTimeout(function () {
		tabla_mel_draft(proyecto.id, reporteregistro_id, areas_poe);
	}, 100);
});

var datatable_reporte_mel = null;




function tabla_mel_draft(proyecto_id,reporteregistro_id,areas_poe)
{
    try {
        var ruta =  "/tablameldraft/" + proyecto_id + "/" +reporteregistro_id +"/" +areas_poe;

        if (
            $.fn.DataTable.isDataTable(
                '#tabla_mel_draft'
            )
        ) {
            $('#tabla_mel_draft')
                .DataTable()
                .clear()
                .destroy();
        }

        datatable_reporte_mel =
            $('#tabla_mel_draft').DataTable({
                ajax: {
                    url: ruta,
                    type: "GET",
                    cache: false,
                    dataType: "json",

                    dataSrc: function (json) {
                        if (!json || !json.data) {
                            console.warn(
                                "No se recibieron datos válidos desde el backend."
                            );

                            return [];
                        }

                        return json.data;
                    },

                    error: function (
                        xhr,
                        error,
                        thrown
                    ) {
                        console.error(
                            "Error al cargar DataTable:",
                            error,
                            thrown,
                            xhr.responseText
                        );
                    }
                },

                columns: [
                    {
                        data: "numero_registro",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "DEPARTAMENTO_MEL",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosarea_instalacion",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosarea_nombre",
                        defaultContent: "-",
                        orderable: true
                    },
                    {
                        data: "reportequimicosevaluacion_nombre",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosevaluacion_ficha",
                        defaultContent: "-",
                        orderable: true
                    },
                    {
                        data: "reportequimicoscategoria_nombre",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosevaluacion_anios",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosevaluacion_antiguedadgeneral",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosevaluacion_antiguedadcategoria",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "reportequimicosevaluacion_horariotrabajo",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "tipo",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: null,
                        defaultContent: "-",
                        orderable: false,

                        render: function (
                            data,
                            type,
                            row
                        ) {
                            if (
                                !row.referencia_vle &&
                                !row.unidad_vle
                            ) {
                                return "-";
                            }

                            var valor =
                                row.referencia_vle || "";

                            var unidad =
                                row.unidad_vle
                                    ? " " + row.unidad_vle
                                    : "";

                            return valor + unidad;
                        }
                    },
                    {
                        data: "resultado_concentracion",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "iluminacion_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "iluminacion_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "iluminacion_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "temperatura_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "temperatura_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "temperatura_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "ruido_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "ruido_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "ruido_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "vibracion_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "vibracion_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "vibracion_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "aire_temperatura_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_temperatura_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_temperatura_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "aire_velocidad_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_velocidad_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_velocidad_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "aire_humedad_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_humedad_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_humedad_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "aire_co_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_co_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_co_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "aire_co2_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_co2_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_co2_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    },

                    {
                        data: "aire_bioaerosoles_referencia",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_bioaerosoles_resultado",
                        defaultContent: "-",
                        orderable: false
                    },
                    {
                        data: "aire_bioaerosoles_cumplimiento",
                        defaultContent: "-",
                        orderable: false
                    }
                ],

                rowsGroup: [
                    1,
                    2,
                    3,
                    4,
                    5,
                    6,
                    7,
                    8,
                    9,
                    10,

                    15,
                    16,
                    17,

                    18,
                    19,
                    20,

                    21,
                    22,
                    23,

                    24,
                    25,
                    26,

                    27,
                    28,
                    29,

                    30,
                    31,
                    32,

                    33,
                    34,
                    35,

                    36,
                    37,
                    38,

                    39,
                    40,
                    41,

                    42,
                    43,
                    44
                ],

                order: [[0, "ASC"]],
                ordering: false,
                processing: true,
                searching: true,
                paging: true,

                lengthMenu: [
                    [30, 50, 100, -1],
                    [30, 50, 100, "Todos"]
                ],

                language: {
                    lengthMenu:
                        "Mostrar _MENU_ Registros",

                    zeroRecords:
                        "No se encontraron registros",

                    info:
                        "Página _PAGE_ de _PAGES_ " +
                        "(Total _TOTAL_ registros)",

                    infoEmpty:
                        "No se encontraron registros",

                    infoFiltered:
                        "(Filtrado de _MAX_ registros)",

                    emptyTable:
                        "No hay datos disponibles en la tabla",

                    loadingRecords:
                        "Cargando datos...",

                    processing:
                        "Procesando " +
                        "<i class='fa fa-spin " +
                        "fa-spinner fa-3x'></i>",

                    search:
                        "Buscar",

                    paginate: {
                        first: "Primera",
                        last: "Última",
                        next: "Siguiente",
                        previous: "Anterior"
                    }
                },

                drawCallback: function () {
                    $('[data-toggle="tooltip"]')
                        .tooltip();
                }
            });
    } catch (error) {
        console.error(
            "Excepción en tabla_mel_draft:",
            error
        );
    }
}


function obtenerdatos() {
    $.ajax({
        type: "GET",
        dataType: "json",
        url: "/obtenermeldraft/" + proyecto.id,
        cache: false,
        success: function (dato) {
            $("#DEPARTAMENTO_MEL").html(dato.opciones);

            if (dato.departamento_guardado) {
                $("#DEPARTAMENTO_MEL").val(dato.departamento_guardado);
            } else {
                $("#DEPARTAMENTO_MEL").val("");
            }
        },
        error: function (xhr, status, error) {
            console.error("Error: " + error);
            swal("Error", "No se pudieron obtener los datos del informe", "error");
        }
    });
}



                                           




$('#botonguardar_reporte_matriz').on('click', async function (e) {
    e.preventDefault();

    const departamento = $('#DEPARTAMENTO_MEL').val();
    const proyecto_id = proyecto.id; 

    if (!departamento) {
        await Swal.fire({
            title: 'Advertencia',
            text: 'Debe seleccionar un departamento antes de guardar.',
            icon: 'warning',
            confirmButtonText: 'Entendido'
        });
        return;
    }

    const confirmacion = await Swal.fire({
        title: '¿Desea guardar el departamento?',
        text: 'Se guardará la selección para este proyecto.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí, guardar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) return;

    try {
        const res = await $.ajax({
            url: '/guardarmeldraft',
            method: 'POST',
            data: {
                _token: $('meta[name="csrf-token"]').attr('content'),
                proyecto_id: proyecto_id,
                DEPARTAMENTO_MEL: departamento
            },
            beforeSend: function () {
                $('#botonguardar_reporte_matriz')
                    .prop('disabled', true)
                    .html('<i class="fa fa-spinner fa-spin"></i> Guardando...');
            }
        });

        if (res.success) {
            await Swal.fire({
                title: 'Éxito',
                text: res.message || 'Departamento guardado correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            if ($.fn.DataTable.isDataTable('#tabla_mel_draft')) {
                $('#tabla_mel_draft').DataTable().ajax.reload(null, false);
            }

        } else {
            await Swal.fire({
                title: 'Error',
                text: res.message || 'Error al guardar el departamento.',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
        }
    } catch (err) {
        console.error(err);
        await Swal.fire({
            title: 'Error',
            text: 'Error de conexión al guardar el departamento.',
            icon: 'error',
            confirmButtonText: 'Aceptar'
        });
    } finally {
        $('#botonguardar_reporte_matriz')
            .prop('disabled', false)
            .html('Guardar <i class="fa fa-save"></i>');
    }
});





// $(document).on('click', '#btnExportarExcel', function (e) {
//     e.preventDefault();

//     $.ajax({
//         url: '/verificarmeldraft/' + proyecto.id,
//         method: 'GET',
//         success: function (respuesta) {
//             if (respuesta.success) {
//                 Swal.fire({
//                     title: "¿Desea generar la Matriz de Exposición Laboral?",
//                     text: "Se exportará el archivo Excel con los datos actuales del proyecto.",
//                     icon: "question",
//                     showCancelButton: true,
//                     confirmButtonColor: "#28a745",
//                     cancelButtonColor: "#d33",
//                     confirmButtonText: "Sí, descargar",
//                     cancelButtonText: "Cancelar",
//                     reverseButtons: true
//                 }).then((result) => {
//                     if (result.isConfirmed) {
//                         $('#btnExportarExcel').prop('disabled', true);

//                         Swal.fire({
//                             title: "Generando reporte...",
//                             text: "Espere un momento mientras se prepara el documento.",
//                             icon: "info",
//                             allowOutsideClick: false,
//                             showConfirmButton: false,
//                             didOpen: () => {
//                                 Swal.showLoading();
//                             }
//                         });

//                         let url = '/exportarMeldraft/' + proyecto.id;

//                         $.ajax({
//                             url: url,
//                             method: 'GET',
//                             xhrFields: {
//                                 responseType: 'blob'
//                             },
//                             success: function (data, status, xhr) {
//                                 const contentType = xhr.getResponseHeader('Content-Type') || '';

//                                 // Si devuelve JSON (error), lo mostramos con SweetAlert
//                                 if (contentType.includes('application/json') || contentType.includes('text/json')) {
//                                     const reader = new FileReader();
//                                     reader.onload = function () {
//                                         try {
//                                             const response = JSON.parse(reader.result);
//                                             Swal.fire({
//                                                 title: "Atención",
//                                                 text: response.message || "No se puede generar el reporte.",
//                                                 icon: "warning"
//                                             });
//                                         } catch (e) {
//                                             Swal.fire({
//                                                 title: "Error",
//                                                 text: "Respuesta inválida del servidor.",
//                                                 icon: "error"
//                                             });
//                                         }
//                                         $('#btnExportarExcel').prop('disabled', false);
//                                     };
//                                     reader.readAsText(data);
//                                     return;
//                                 }

//                                 const a = document.createElement('a');
//                                 const urlDescarga = window.URL.createObjectURL(data);
//                                 a.href = urlDescarga;
//                                 a.download = `Matriz de Exposición Laboral.xlsx`;
//                                 document.body.appendChild(a);
//                                 a.click();
//                                 a.remove();
//                                 window.URL.revokeObjectURL(urlDescarga);

//                                 Swal.fire({
//                                     title: "Éxito",
//                                     text: "El archivo 'Matriz de Exposición Laboral.xlsx' se descargó correctamente.",
//                                     icon: "success",
//                                     confirmButtonText: "Cerrar"
//                                 });

//                                 $('#btnExportarExcel').prop('disabled', false);
//                             },
//                             error: function (xhr) {
//                                 const reader = new FileReader();
//                                 reader.onload = function () {
//                                     try {
//                                         const response = JSON.parse(reader.result);
//                                         Swal.fire({
//                                             title: "Atención",
//                                             text: response.message || "Error desconocido del servidor.",
//                                             icon: "warning"
//                                         });
//                                     } catch (e) {
//                                         Swal.fire({
//                                             title: "Error",
//                                             text: "No se pudo interpretar la respuesta del servidor.",
//                                             icon: "error"
//                                         });
//                                     }
//                                     $('#btnExportarExcel').prop('disabled', false);
//                                 };

//                                 if (xhr.response) {
//                                     reader.readAsText(xhr.response);
//                                 } else {
//                                     Swal.fire({
//                                         title: "Error",
//                                         text: "No se recibió respuesta del servidor.",
//                                         icon: "error"
//                                     });
//                                     $('#btnExportarExcel').prop('disabled', false);
//                                 }
//                             }
//                         });
//                     } else {
//                         Swal.fire({
//                             title: "Cancelado",
//                             text: "No se generó el documento.",
//                             icon: "info",
//                             timer: 1000,
//                             showConfirmButton: false
//                         });
//                     }
//                 });
//             }
//         },
//         error: function (xhr) {
//             let mensaje = "No se pudo verificar la información.";

//             try {
//                 const response = JSON.parse(xhr.responseText);
//                 if (response.message) {
//                     mensaje = response.message;
//                 }
//             } catch (e) {}

//             Swal.fire({
//                 title: "Atención",
//                 text: mensaje,
//                 icon: "warning"
//             });
//         }
//     });
// });




$(document)
    .off('click.exportarMatriz', '#btnExportarExcel')
    .on('click.exportarMatriz', '#btnExportarExcel', async function (e) {
        e.preventDefault();

        const $boton = $(this);

        if ($boton.prop('disabled')) {
            return;
        }

        const proyectoId = encodeURIComponent(proyecto.id);
        const nombreArchivo = 'Matriz de Exposición Laboral.xlsx';
        let mensajeError = 'No se pudo verificar la información.';

        $boton.prop('disabled', true);

        try {
            const respuesta = await $.ajax({
                url: '/verificarmeldraft/' + proyectoId,
                method: 'GET',
                dataType: 'json'
            });

            if (!respuesta.success) {
                Swal.fire({
                    title: 'Atención',
                    text: respuesta.message || 'No se puede generar el reporte.',
                    icon: 'warning'
                });

                return;
            }

            const resultado = await Swal.fire({
                title: '¿Desea generar la Matriz de Exposición Laboral?',
                text: 'Se exportará el archivo Excel con los datos actuales del proyecto.',
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#28a745',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí, descargar',
                cancelButtonText: 'Cancelar',
                reverseButtons: true
            });

            if (!resultado.isConfirmed) {
                Swal.fire({
                    title: 'Cancelado',
                    text: 'No se generó el documento.',
                    icon: 'info',
                    timer: 1000,
                    showConfirmButton: false
                });

                return;
            }

            mensajeError = 'No se pudo generar el archivo Excel.';

            Swal.fire({
                title: 'Generando reporte...',
                text: 'Espere un momento mientras se prepara el documento.',
                icon: 'info',
                allowOutsideClick: false,
                allowEscapeKey: false,
                showConfirmButton: false,
                didOpen: () => Swal.showLoading()
            });

            const respuestaExcel = await fetch('/exportarMeldraft/' + proyectoId, {
                method: 'GET'
            });

            const contentType = (respuestaExcel.headers.get('Content-Type') || '').toLowerCase();

            if (contentType.includes('/json') || contentType.includes('+json')) {
                const errorReporte = await respuestaExcel.json();
                throw new Error(errorReporte.message || mensajeError);
            }

            if (!respuestaExcel.ok || contentType.includes('text/html')) {
                throw new Error(mensajeError);
            }

            const archivo = await respuestaExcel.blob();

            if (archivo.size === 0) {
                throw new Error('El servidor devolvió un archivo vacío.');
            }

            const urlDescarga = window.URL.createObjectURL(archivo);
            const enlace = document.createElement('a');

            enlace.href = urlDescarga;
            enlace.download = nombreArchivo;
            document.body.appendChild(enlace);
            enlace.click();
            enlace.remove();

            setTimeout(() => window.URL.revokeObjectURL(urlDescarga), 1000);

            Swal.fire({
                title: 'Éxito',
                text: `Se inició la descarga de "${nombreArchivo}".`,
                icon: 'success',
                confirmButtonText: 'Cerrar'
            });
        } catch (error) {
            Swal.fire({
                title: 'Atención',
                text: error.responseJSON?.message || error.message || mensajeError,
                icon: 'warning'
            });
        } finally {
            $boton.prop('disabled', false);
        }
    });