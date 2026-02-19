
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        class C6 {

            o(a8) {
FuzzerInjectionPoint(5);
                const t4 = "name";
FuzzerInjectionPoint(6);
                t4[this] **= a8;
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
        const v9 = new C6();
FuzzerInjectionPoint(10);
        v9.o(a3);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
try { new C1(-268435456n); } catch (e) {}