async function enviarDatos() {
    
    const valor = document.getElementById('valor').value;
    const origen = document.getElementById('origen').value;
    const destino = document.getElementById('destino').value;

    const datos = {
        valor: parseFloat(valor),
        origen: origen,
        destino: destino
    };  

    /* fecth es una función de JavaScript para realizar solicitudes HTTP, devuelve una promesa
    await se utiliza para esperar a que una promesa se resuelva, en este caso, la promesa devuelta por fetch.*/
    const respuesta = await fetch('http://127.0.0.1:5000/convertidor', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    });

    /*Procesar la respuesta JSON*/
    const resultadoJSON = await respuesta.json();

    /*Mostrar el resultado en el elemento con id 'resultado'*/
    const etiquetaResultado = document.getElementById('resultado');
    etiquetaResultado.textContent = `Resultado: ${resultadoJSON.valor_convertido}`;

    /*Habilitar el botón de generar PDF después de obtener el resultado*/
    document.getElementById('btn-pdf').disabled = false;
}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // 1. Obtener el valor numérico
    const valorOriginal = document.getElementById('valor').value;

    // 2. Obtener el TEXTO de la opción seleccionada correctamente
    const selectOrigen = document.getElementById('origen');
    const origenTexto = selectOrigen.options[selectOrigen.selectedIndex].text;

    const selectDestino = document.getElementById('destino');
    const destinoTexto = selectDestino.options[selectDestino.selectedIndex].text;

    // 3. Limpiar el texto del resultado (quitamos la palabra "Resultado: ")
    const resultadoTexto = document.getElementById('resultado').innerText.replace("Resultado: ", "");

    // 4. Generar el PDF con el formato que deseas
    doc.setFontSize(18);
    doc.text("Reporte de Conversion", 20, 20);
    
    doc.setFontSize(12);
    doc.text("Detalles", 20, 30);
    doc.text("Valor Original: " + valorOriginal + " " + origenTexto, 20, 40);
    doc.text("Valor Convertido: " + resultadoTexto + " " + destinoTexto, 20, 50);
    
    doc.text("Autores: LH + GM", 20, 70);
    doc.text("Fecha: " + new Date().toLocaleDateString(), 20, 80);

    doc.save("reporte_convertidor_temperatura_LH&GM.pdf");
}