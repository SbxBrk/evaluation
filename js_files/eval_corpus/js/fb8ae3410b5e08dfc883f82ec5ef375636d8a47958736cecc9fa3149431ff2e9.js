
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
            for (const v6 in 10) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            function f7(a8, a9, a10) {
FuzzerInjectionPoint(11);
                const v14 = {

                    o(a12, a13) {
FuzzerInjectionPoint(13);
                        return f7;
FuzzerInjectionPoint(14);
                    },

                };
FuzzerInjectionPoint(16);
                return f7;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
        } catch(e15) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
C1.toString("g", "g");