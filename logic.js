const punto = document.getElementById('puntoMCU');
const radio = 200; // Radio de la órbita en píxeles (distancia del centro al punto)
const inputA = document.getElementById('angulo');
const puntoMAS = document.getElementById('puntoMAS');
const tiempo = document.getElementById('tiempo');
const radioV = document.getElementById('radio');
const velocidad = document.getElementById('velocidad');
const ylist = document.getElementById('y-list');
const xlist = document.getElementById('x-list');
const posicionMCU = document.getElementById('posicionMCU');
const posicionMAS = document.getElementById('posicionMAS');
const union = document.getElementById('union');
const botonA = document.getElementById('botonA');


let idAnimacion;
let X=0
let Y=0
let anguloIn = 0
let startTime;       // Guarda el timestamp cuando el cronómetro se inició o reanudó
let elapsedTime = 0; // Tiempo total transcurrido en milisegundos (incluyendo pausas)
let timerInterval;   // Variable para almacenar el ID del intervalo (para poder detenerlo)
let isRunning = false;
let t=0;


function coordenadas(){ 
  let radioC = parseFloat(radioV.value.trim());

  xlist.innerHTML = '';
  ylist.innerHTML = '';
  for(let i=-1; i<=9; i++){

    const nuevoLi = document.createElement('li');
    if(i>=0 && i<=8 && i!=4){
      nuevoLi.innerHTML = Math.trunc(radioC/4*(4-i));
    }else if(i==-1){
      nuevoLi.innerHTML = 'y';
    }else if(i==9){
      nuevoLi.innerHTML = '-y';
    }else{
      nuevoLi.innerHTML = '0';
      nuevoLi.style.color = 'black';
    }
    
    ylist.appendChild(nuevoLi);
  }

  for(let i=-1; i<=9; i++){
    const nuevoLi = document.createElement('li');
    if(i>=0 && i<=8){
      nuevoLi.innerHTML = Math.trunc(radioC/4*(4-i));
    }else if(i==-1){
      nuevoLi.innerHTML = 'x';
    }else if(i==9){
      nuevoLi.innerHTML = '-x';
    }
    xlist.appendChild(nuevoLi);
  }
  
}

function posicionarPunto() {


  let angulo = parseFloat(inputA.value.trim());

  if(angulo === null || isNaN(angulo)){
    angulo = 0;
  }
  coordenadas();

  anguloIn = angulo;
  //el angulo ya viene en grados
  // Se transforma el agundo a radianes por la función Math.sin y Math.cos
  x =radio+radio*Math.cos(angulo*Math.PI / 180);
  y = radio-radio*Math.sin(angulo*Math.PI / 180);

  punto.style.top = `${y}px`;
  punto.style.left = `${x}px`;
  puntoMAS.style.left = `${x}px`;
  if(y<200){
    union.style.translate = `${x-radio}px -100%`;
    union.style.height = `${radio-y}px`;
  }else{
    union.style.translate = `${x-radio}px 0%`;
    union.style.height = `${y-radio}px`;
  }

  tiempo.innerHTML = "Tiempo: ";
  t=0;
}


function iniciarAnimacion(){
  isRunning = !isRunning;
  if(radioV.value===null || isNaN(radioV.value)){
    radioV.value=1;
  }
  console.log(isRunning);
  if(isRunning){
    animarPunto();
    botonA.innerHTML = "Pausar";
  }else{
    cancelAnimationFrame(idAnimacion);
    idAnimacion=null;
    botonA.innerHTML = "Animar";
    clearInterval(timerInterval);
  }
}

function animarPunto() {


  const velocidadAngular = parseFloat(velocidad.value.trim());

  // Se transforma el agundo a radianes por la función Math.sin y Math.cos
  x = radio+radio*Math.cos(velocidadAngular*t +(anguloIn*Math.PI / 180));
  y = radio-radio*Math.sin(velocidadAngular*t +(anguloIn*Math.PI / 180));
  let vectorX = ((x/200)-1)*radioV.value;
  let vectorY = ((y/200)-1)*(-radioV.value);

  // Aplica las transformaciones CSS
    // movemos el punto por el radio
    // luego lo rotamos
    // lo regresamos a su posición inicial para no tener un offset
  
    punto.style.top = `${y}px`;
    punto.style.left = `${x}px`;
    puntoMAS.style.left = `${x}px`;
    if(y<200){
      union.style.translate = `${x-radio}px -100%`;
      union.style.height = `${radio-y}px`;
    }else{
      union.style.translate = `${x-radio}px 0%`;
      union.style.height = `${y-radio}px`;
    }
  
    t+=0.01;


    tiempo.innerHTML = "Tiempo: "+t.toFixed(2);
    posicionMAS.innerHTML ="x:"+ vectorX.toFixed(2);
    posicionMCU.innerHTML ="x:"+ vectorX.toFixed(2) + "  y:"+ vectorY.toFixed(2);


    // Solicita el siguiente fotograma de animación
  idAnimacion=requestAnimationFrame(animarPunto);
}




