//Practica1-Código JavaScript en archivo independiente
alert("Esto es JavaScript");
alert("La página al cargar puede salir con un fondo naranja");
alert("todos los enlaces deberían funcionar")
//Practica2-Escritura directa y formatos de salto de línea
document.write("Cabecera del documento <br>");
alert("Esto va en la primera 1ª línea,\n y esto en la 2ª línea");
//Practica3-Declaración de variables y tipos de datos
var edad = 17;//Variable númerica(sin comillas)
var saludo= "Tengo 17 años";//Variable de texto / String(con comilas)
var esEstudiante=true;//Variable booleana(true o false)
document.write(saludo);
document.write("<br>");
//Practica4-Operaciones aritméticas y concatenación de cadenas
var precioProducto=20;
var cantidadComprada=5;
var costeTotal= precioProducto*cantidadComprada
var resumen="El coste total de su compra es:"+costeTotal+" euros.";
document.write(resumen);
document.write("<br>")
//Practica5-Captura de datos del usuario mediante prompt
var nombreUsuario=prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida="Bienvenido/a a nuestra web,"+nombreUsuario;
document.write(mensajeBienvenida);
document.write("<br>")
//Practica6-Generación de números aleatorios enteros entre 0 y 10
var numeroAleatorio=Math.round(Math.random()*50);
var resultadoTextual="El número aleatorio generado es:"+ numeroAleatorio;
document.write(resultadoTextual);
document.write("<br>");
//Practica7-Estructura condicional if/else
var edadUsuario=parseInt(prompt("Dime tu edad:"));
if (edadUsuario>=18) {
    document.write("Acceso restringido: Eres mayor de edad.");
} else{
    document.write("Acceso concedido: Eres menor de edad.");
}
document.write("<br>");
var trabajoUsuario=parseInt(prompt("cual es tu edad:"))
if (trabajoUsuario<=25) {
    document.write("Acceso concedido: Eres estudiante.");
} else{
    document.write("Acceso restringido: Eres ya trabajador.");
}
document.write("<br>");
//Practica8-Generación de listas dinámicas con bucle while
var contador=1;
while (contador <=20) {
    document.write("Elemento número"+ contador+ "<br>");
    contador=contador+1;//Incremento de la variable contador
}
var cuentaAtras=10;
while (cuentaAtras >=0) {
    document.write(cuentaAtras+ "<br>");
    contador= cuentaAtras--;
}
//Practica9-Definición de función ejecutada por evento onclick
function ejecutarMensaje(){
    document.write("¡Estupendo! El botón ha ejecutado la función correctamente.")
}
document.write("<br>")
//Practica10-Lectura de campos de texto de formularios HTML
function escribe() {
    var textoIntegrado=document.getElementsByName('física')[0].value;
    document.write("has indicado que tu asignatura favorita es: " + textoIntegrado)
}