
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #e;

    constructor(a3) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            a3.#e;
FuzzerInjectionPoint(6);
        } catch(e5) {
FuzzerInjectionPoint(7);
            class C6 {

            }
FuzzerInjectionPoint(9);
            Object.defineProperty(C6, 643968185, { writable: true, configurable: true, value: e5 });
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C1(C1);
FuzzerInjectionPoint(14);
new C1(-314879.2316742068);
FuzzerInjectionPoint(15);
gc();