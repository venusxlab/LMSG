console.log('¡El archivo de JS está funcionando!');

/*const patata = document.getElementById('boton1');
const lechuga = document.getElementById('mensaje');

patata.addEventListener('click', () => {
    console.log('El boton  ha sido pulsado correctamente.');
    lechuga.textContent = 'Este mensaje ha sido generado por arte de magia';
    //LOGICA
});*/

const btn1 = document.getElementById('boton1');
const btn2 = document.getElementById('boton2');
const btn3 = document.getElementById('boton3');
const btn4 = document.getElementById('boton4');
const btn5 = document.getElementById('boton5');
const btn6 = document.getElementById('boton6');
const btn7 = document.getElementById('boton7');
const btn8 = document.getElementById('boton8');
const btn9 = document.getElementById('boton9');
const btn10 = document.getElementById('boton10');
const btn11 = document.getElementById('boton11');
const btn12 = document.getElementById('boton12');
const btn13 = document.getElementById('boton13');
const mnsj = document.getElementById('mensaje');

//EJERCICIO 1
btn1.addEventListener('click', () => {
    console.log('El boton 1 funciona');
    mnsj.textContent = 'Buenos días!';
});

//EJERCICIO 2
btn2.addEventListener('click', () => {
    console.log('El boton 2 funciona');
    let area = 5*5;
    mnsj.textContent = 'El area de un cuadrado de lado 5 es = ' + area;
});

//EJERCICIO 3
btn3.addEventListener('click', () => {
    console.log('El boton 3 funciona');
    let lado = Number(prompt('Introduce el lado: '));
    let area1 = lado*lado;
    mnsj.textContent = 'El area de un cuadrado de lado ' + lado + ' es = ' + area;
});

//EJERCICIO 4
btn4.addEventListener('click', () => {
    console.log('El boton 4 funciona');
    let numero1 = Number(prompt('Introduce el primer numero: '));
    let numero2 = Number(prompt('Introduce el segundo numero: '));
    let suma = (numero1+numero2);
    let resta = numero1-numero2;
    let producto = numero1*numero2;
    let division = numero1/numero2;
    mnsj.textContent = 'La suma es: ' + suma + ' | La resta es: ' + resta + ' | El producto es: ' + producto + ' | La divison es: ' + division;    
});

//EJERCICIO 5
btn5.addEventListener('click', () => {
    console.log('El boton 5 funciona');
    let n1 = Number(prompt('Introduce la longitud del radio: '));
    let circunferencia = 2*n1*Math.PI;
    let areaCirculo = Math.PI*n1**2;
    let volumenEsfera = (4/3)*Math.PI*n1**3;
    mnsj.textContent = 'La longitud de la circunferencia es: ' + circunferencia.toFixed(2) + ' | El area del circulo es: ' + areaCirculo.toFixed(2) + ' | El volumen de la esfera es: ' + volumenEsfera.toFixed(2);    
});

//EJERCICIO 6
btn6.addEventListener('click', () => {
    console.log('El boton 6 funciona');
    let precioActual = Number(prompt('Introduce el precio actual: '));
    let precioReal = Number(prompt('Introduce el precio real: '));
    let descuento = ((precioReal - precioActual) / precioReal) * 100;
    mnsj.textContent = 'El descuento realizado es: ' + descuento.toFixed(2) + '%';    
});

//EJERCICIO 7
btn7.addEventListener('click', () => {
    console.log('El boton 7 funciona');
    let millas = Number(prompt('Introduce el numero de millas: '));
    //CALCULAR MILLAS MARINAS EN METROS UNA MILLA MARINA SON 1852METROS
    let metros = millas * 1852;
    mnsj.textContent = 'En metros es: ' + metros;    
});

//EJERCICIO 8
btn8.addEventListener('click', () => {
    console.log('El boton 8 funciona');
    let num1 = Number(prompt('Introduce el primer numero '));
    let num2 = Number(prompt('Introduce el segundo numero '));
    mnsj.textContent = 'El primer numero es: ' + Math.max(num1, num2) + ' | El segundo numero es: ' + Math.min(num1, num2);    
});

//EJERCICIO 9
btn9.addEventListener('click', () => {
    console.log('El boton 9 funciona');
    let num1 = Number(prompt('Introduce el primer numero '));
    let num2 = Number(prompt('Introduce el segundo numero '));
    if(num1 > num2){
        mnsj.textContent = 'El numero mayor es: ' + num1;
    } else if (num2 > num1){
        mnsj.textContent = 'El numero mayor es: ' + num2;
    } else{
        mnsj.textContent = 'Los numero son iguales';
    }    
});

//EJERCICIO 10
btn10.addEventListener('click', () => {
    console.log('El boton 10 funciona');
    let num1 = Number(prompt('Introduce el primer numero '));
    let num2 = Number(prompt('Introduce el segundo numero '));
    let num3 = Number(prompt('Introduce el tercer numero '));
     mnsj.textContent = 'El numero mayor es: ' + Math.max(num3,Math.max(num1, num2));
});

//EJERCICIO 11
btn11.addEventListener('click', () => {
    console.log('El boton 11 funciona');
    let num1 = Number(prompt('Introduce el primer numero '));
    let num2 = Number(prompt('Introduce el segundo numero '));
    let suma = (num1+num2);
    let resta = num1-num2;
    let producto = num1*num2;
    if(num1 > 0 && num2 > 0){
        let division = num1/num2;
        mnsj.textContent = 'La suma es: ' + suma + ' | La resta es: ' + resta + ' | El producto es: ' + producto + ' | La divison es: ' + division;    

    } else {
        mnsj.textContent = 'No se puede dividir por 0.';
    }
});

//EJERCICIO 12
btn12.addEventListener('click', () => {
    console.log('El boton 12 funciona');
    let num1 = Number(prompt('Introduce el primer numero '));
    let num2 = Number(prompt('Introduce el segundo numero '));
     mnsj.textContent = 'El numero mayor es: ' + Math.max(num1, num2);
});

//EJERCICIO 13
btn12.addEventListener('click', () => {
    console.log('El boton 13 funciona');
    let num1 = Number(prompt('Introduce el numero '));
    if(num1 >= 0 ){
        mnsj.textContent = 'El numero es positivo.';
    } else {
     mnsj.textContent = 'El numero es negativo.';
}
});