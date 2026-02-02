//Delcaramos las variables con sus funciones
const botonOn = document.getElementById('bulbo-on');
const botonOff = document.getElementById('bulbo-off');
const imagen = document.getElementById('imagen');

//Funcion para el boton
botonOn.addEventListener('click', () => {
  imagen.src = './resources/luz-encendida.png';
});

botonOff.addEventListener('click', () => {
  imagen.src = './resources/luz-apagada.png';
});
