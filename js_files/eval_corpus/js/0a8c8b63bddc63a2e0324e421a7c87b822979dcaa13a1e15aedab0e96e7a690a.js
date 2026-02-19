
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #m(a5) {
FuzzerInjectionPoint(3);
    }

    constructor(a7, a8) {
FuzzerInjectionPoint(5);
        this.#m();
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v11 = new Date();
FuzzerInjectionPoint(9);
v11.toLocaleString();