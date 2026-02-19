
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static #g;

    static toString(a3) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            for (const v4 of "g") {
FuzzerInjectionPoint(6);
                C1.#g <<= this;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            constructor(a3);
FuzzerInjectionPoint(9);
        } catch(e7) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
C1.toString();