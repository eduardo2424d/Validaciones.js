//OBTENER DATOS DE LA WEB PAGE
//CREACIÓN DE CONSTANTES CON INFORMACION
const formulario = document.getElementById("formulario");
const nota1 = document.getElementById("nota1");
const nota1 = document.getElementById("nota2");
const nota1 = document.getElementById("nota3");
const nota1 = document.getElementById("nota4");

//GENERAR EVENTO SONORO AL ENVIAR INFORMACION 

formulario.addEventListener("submit", function(valido){
    valido.preventDefault();
    //Envio de alerta sonora al enviar datos con el botón
});

const valor1 = nota1.value.trim();
const valor2 = nota2.value.trim();
const valor3 = nota3.value.trim();
const valor4 = nota4.value.trim();


if (valor1 === '' || valor2 === '' || valor3 === '' || valor4 === '') {
    alert('TODOS LOS CAMPOS DEBEN ESTAR LLENOS');
    mensaje.textContent = 'TODOS LOS CAMPOS DEBEN ESTAR LLENOS';
    return false;
}

const Num1 = Number(valor1);
const Num2 = Number(valor2);
const Num3 = Number(valor3)
const Num4 = Number(valor4);

if (isNaN(Num1) || isNaN(Num2) || isNaN(Num3) || isNaN(Num4)) {
    mensaje.textoContent = "TODAS LAS NOTAS DEBEN SER NÚMEROS";
    return false;
}

if (
    Num1 < 0 || Num1 > 100 ||
    Num2 < 0 || Num2 > 100 ||
    Num3 < 0 || Num3 > 100 || 
    Num4 < 0 || Num4 > 100 
){
    mensaje.textoContent = "LAS NOTAS DEBEN ESTAR EN EL RANGO DE 0 A 100";
    return false;
}


const Promedio = (Num1 + Num2 + Num3 + Num4) / 4 ;
const PromedioTotal = Math.floor(Promedio);


let estado = '';
if (PromedioTotal >= 90 && PromedioTotal <= 100) {
    estado = 'A';
} else if (PromedioTotal) >= 70){
        estado = 'B';
        else if (PromedioTotal >= 60){
estado = 'C';
        }else if (PromedioTotal >= 50){
                estado = 'D';
        } else {
            estado = 'E;'
        }               

        mensaje.textContent = 'El promedio es : ' + PromedioTotal + 'Clasificado en: ' + estado;
        return false;