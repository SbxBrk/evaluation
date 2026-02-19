
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C7 extends Set {

    static #f;

    constructor(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
        function F15(a17) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v19 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(8);
        new Float32Array(F15, ...v19, 4096);
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            a12.#f = this;
FuzzerInjectionPoint(11);
        } catch(e22) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        super();
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C7();