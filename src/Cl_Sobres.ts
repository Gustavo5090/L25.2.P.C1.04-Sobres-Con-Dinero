export default class Cl_Sobres{
    private _vaBi: number = 0;
    private _cantBi: number = 0; 

    constructor(vaBi: number, cantBi: number ){
        this.vaBi = vaBi;
        this.cantBi = cantBi;
    }
    set vaBi(nS: number){
        this._vaBi = +nS;
    }
    get vaBi(): number{
        return this._vaBi
    }
    set cantBi(cB: number){
        this._cantBi = +cB;
    }
    get cantBi(): number{
        return this._cantBi
    }
    dinero(): number{
        return this.vaBi * this.cantBi;
    }
}