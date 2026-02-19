
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const v7 = {

                set a(a4) {
FuzzerInjectionPoint(6);
                },

                [-4294967295](a6) {
FuzzerInjectionPoint(8);
                },

            };
FuzzerInjectionPoint(10);
            function f8() {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            function f9(a10) {
FuzzerInjectionPoint(13);
                f9.length = f9;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            Object.defineProperty(v7, 65536, { enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(16);
            v7[65536] = v7;
FuzzerInjectionPoint(17);
        } catch(e11) {
FuzzerInjectionPoint(18);
            e11.stack;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}