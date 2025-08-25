import Cl_Sobres from "./Cl_Sobres.js";
import Cl_Dinero from "./Cl_Dinero.js";

let sobre1: Cl_Sobres = new Cl_Sobres(10,5);
let sobre2: Cl_Sobres = new Cl_Sobres(20,2);
let sobre3: Cl_Sobres = new Cl_Sobres(100,4);
let sobre4: Cl_Sobres = new Cl_Sobres(50,3);

let dinero: Cl_Dinero = new Cl_Dinero();

dinero.procesarSobres(sobre1);
dinero.procesarSobres(sobre2);
dinero.procesarSobres(sobre3);
dinero.procesarSobres(sobre4);

alert(`El Sobre 1 Contiene:$${sobre1.dinero()}`);
alert(`El Sobre 2 Contiene:$${sobre2.dinero()}`);
alert(`El Sobre 3 Contiene:$${sobre3.dinero()}`);
alert(`El Sobre 4 Contiene:$${sobre4.dinero()}`);

alert(`El Total De Los Sobres Es.$${dinero.totalDinero()}`);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida)
salida.innerHTML = `El Total De Los Sobres Es.$${dinero.totalDinero()}`;
else
     console.log(`El Total De Los Sobres Es.$${dinero.totalDinero()}`);
