export default class Cl_Sobres {
    constructor(vaBi, cantBi) {
        this._vaBi = 0;
        this._cantBi = 0;
        this.vaBi = vaBi;
        this.cantBi = cantBi;
    }
    set vaBi(nS) {
        this._vaBi = +nS;
    }
    get vaBi() {
        return this._vaBi;
    }
    set cantBi(cB) {
        this._cantBi = +cB;
    }
    get cantBi() {
        return this._cantBi;
    }
    dinero() {
        return this.vaBi * this.cantBi;
    }
}
