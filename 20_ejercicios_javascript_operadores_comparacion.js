//ejericio 1 verificar si el promedio es mayor o menor.
let numeroUno = 5;
let numeroTres = 65;
let numeroSiete = 87;
const numeroParaComparar = 74;
 let promedio = (numeroSiete + numeroTres + numeroUno)/3;
let verificar = promedio > numeroParaComparar;
console.log("el promedio es mayor que el numero a comparar: " + verificar);

//ejercicio 2 verificar si una es apto o no para conducir
const estadofisicoBueno = true;
const estadofisicomalo = false;
const estadofisicoregular = true;
const licenciaEstado1 = "vencida";
 const licenciaEstado2 = "vigente";
  let edad = 18;
let puedeconducir = edad >= 18 && edad < 75 && licenciaEstado1==="vigente" && (estadofisicoBueno || estadofisicoregular);
console.log("puede conducir: " + puedeconducir);

//ejercicio 3 verificar que string tiene mas caracteres
let uno = 1;
let dos = 2;
let cadena = 'hola';
dos ++;
let nuevo = cadena + dos;
let suma = uno + dos
let verificacion = nuevo.length > suma;
console.log(verificacion); 

//ejercicio 4 verificar si el promedio es mayor al maximo
const valorMax = 300;
let resultado1 = 76;
let resultado2 = 112;
let resultado3 = 93;
let total = ( resultado1+ resultado2+resultado3);
verificar1 = total > valorMax;
console.log(verificar1);

// ejercicio 5 verificar si el usuario tiene intentos disponibles
let maximoDeIntentos = 5;
let otroIntento = 1;
maximoDeIntentos -= otroIntento;
maximoDeIntentos -= otroIntento;
let SinIntentos = 0;
let verificar2= maximoDeIntentos <= SinIntentos;
console.log(verificar2);

//ejercicio 6
const precio1 = 455;
let dineroDisponible = 334;
dineroDisponible = dineroDisponible + 1;
let puedeComprarlo = dineroDisponible===precio1;
console.log(puedeComprarlo);

//ejercicio 7
let gasolinaDisponibleEnL = 23;
const consumoPorKmEnL = 8;
let cargaGasolinaEnL = 5;
let minimoParaLlegar = 12;
let totalGasolina = (gasolinaDisponibleEnL - consumoPorKmEnL) + cargaGasolinaEnL;
console.log(totalGasolina >= minimoParaLlegar);

//ejercicio 8
let pesoMaximoRegistrado = 80;
let pesoIncrementado = 1;
let pesoDeMancuernas = 5;
let NuevoPesoObtenido = pesoDeMancuernas+ pesoIncrementado+ pesoMaximoRegistrado;
const PesoParaCompetir = 90;
let verificaPeso = NuevoPesoObtenido >= PesoParaCompetir;
console.log(verificaPeso);

//ejercicio 9 
let paginasLeidas = 4;
paginasLeidas = paginasLeidas - 1;
let paginasLeidasHoy = 3;
let paginasDeCapitulo = 20;
let verificarPagina =  paginasDeCapitulo ==(paginasLeidas + paginasLeidasHoy)
console.log(verificarPagina);

//ejercicio 10
let PorEntregar = 10;
let entregaCompletada = 1;
let entregaAsignada = 2;
let entregasMaximasDiaria = 10;
let verficaEntrega = (PorEntregar - entregaCompletada) + entregaAsignada >= entregasMaximasDiaria;
console.log(verficaEntrega);

//ejercicio 11
let presupuesto1 = 300;
let compra = 80;
let descuento =(compra/100) * 15;
let disponible = presupuesto1 - compra;
let total1 = disponible + descuento;
let verficaPresupuesto = total1 <= 0;
console.log(verficaPresupuesto);

//ejercicio 12
let nivelActual = 20;
let filtracion = 1;
const CantidadPorLavado = 20;
let verificar3 = CantidadPorLavado == nivelActual-filtracion;
console.log(verificar3);

//ejercicio 13
let puntos = 0;
let bonnus = 30;
let puntuacion = 80;
puntos = bonnus + puntuacion;
let puntosMinimoNivel = 100;
let verificar4 = puntos >= puntosMinimoNivel;
console.log(verificar4);

//ejercicio 14
let mtsAvance = 10;
let frenado = 2;
let totalkm = mtsAvance-frenado;
let meta = 12;
let verificacion1 = meta==totalkm;
console.log(verificacion1);

//ejercicio 15
let grIncial = 0;
let disminucion = 1;
let agregado = 20
let totalHarina = (grIncial - disminucion)+ agregado;
let requerido = 15;
const verificaHarina = totalHarina >= requerido;
console.log(verificaHarina);