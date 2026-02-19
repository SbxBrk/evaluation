
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static #c = 12;

    constructor(a3, a4) {
FuzzerInjectionPoint(4);
        const v7 = new Proxy(a4, {});
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            v7.#c;
FuzzerInjectionPoint(7);
        } catch(e9) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C1(12, C1);