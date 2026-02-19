
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0];
FuzzerInjectionPoint(2);
class C1 {

    static #a = v0;

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(5);
        const v6 = %WasmStruct();
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            v6.#a = a4;
FuzzerInjectionPoint(8);
        } catch(e7) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C1(v0, v0, C1);