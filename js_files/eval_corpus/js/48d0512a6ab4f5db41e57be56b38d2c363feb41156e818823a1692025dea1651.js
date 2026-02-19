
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
            const v9 = {

                toString(a6, a7, a8) {
FuzzerInjectionPoint(10);
                    return a8;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
        } catch(e10) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
C1.toString();