export default class Cl_Dinero {
    constructor() {
        this.acDinero = 0;
    }
    procesarSobres(s) {
        this.acDinero += s.dinero();
    }
    totalDinero() {
        return this.acDinero;
    }
}
