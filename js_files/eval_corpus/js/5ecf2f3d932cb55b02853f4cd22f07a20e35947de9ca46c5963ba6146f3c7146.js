
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    static #valueOf(a4, a5) {
FuzzerInjectionPoint(6);
    }

    constructor(a7, a8) {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            F0.#valueOf();
FuzzerInjectionPoint(10);
        } catch(e10) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C2(F0, F0);