function pedirNotas() {
    let notas = [];
    let nota;
    let clasificacion = {
        mayores7: 0,
        entre4y7: 0,
        menores4: 0
         };

    while (true) {
        let nota = Number(prompt("Ingrese una nota (0 para terminar):"));
        if (nota === 0) break;
        if (nota < 0) {
            alert("Nota inválida.");
            continue;
}
        if (nota > 10) {
            alert("Nota inválida.");
            continue;
}
    notas.push(nota);

        if (nota > 7) {
            clasificacion.mayores7++;
        } else if (nota >= 4) {
            clasificacion.entre4y7++;
        } else {
            clasificacion.menores4++;
        }
      }


    if (notas.length === 0) {
    document.getElementById("resultado").innerHTML = "No se ingresaron notas.";
    return;
}

    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

    let promedio = suma / notas.length;
    let mensaje = "";

    if (promedio > 7) {
    mensaje = "PROMOCIONADO";
    } else if (promedio >= 4) {
    mensaje = "REGULAR";
    } else {
    mensaje = "REPROBADO";
}

document.getElementById("resultado").innerHTML =
    "Promedio: " + promedio.toFixed(2) + "<br>" +
    "Estado: " + mensaje + "<br><br>" +
    "Notas mayores a 7: " + clasificacion.mayores7 + "<br>" +
    "Notas entre 4 y 7: " + clasificacion.entre4y7 + "<br>" +
    "Notas menores a 4: " + clasificacion.menores4;


    }
