//se crea variable
const imprimirA = document.getElementById('imprimirA');
const escritoB = localStorage.getItem('escritoB');

imprimirA.innerHTML=`Esto es lo que usted escribió: ${escritoB}`
