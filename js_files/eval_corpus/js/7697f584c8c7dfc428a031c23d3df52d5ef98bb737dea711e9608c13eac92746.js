
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #h = Int8Array;

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            const t4 = 1887;
FuzzerInjectionPoint(6);
            t4.#h = 512;
FuzzerInjectionPoint(7);
        } catch(e9) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C3(512, C3, 512, 1887);