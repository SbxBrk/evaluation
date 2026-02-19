
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

    static #f;

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        function F9(a11) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v13 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(8);
        new Float32Array(F9, ...v13, 4096);
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            a6.#f = this;
FuzzerInjectionPoint(11);
        } catch(e16) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        super();
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C1();