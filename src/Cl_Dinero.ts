import Cl_Sobres from "./Cl_Sobres";

export default class Cl_Dinero{
    private acDinero: number;

    constructor(){
        this.acDinero = 0;
    }
    procesarSobres(s:Cl_Sobres): void{
        this.acDinero += s.dinero();
    }
    totalDinero():number {
        return this.acDinero;
    }
}