
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.p();
FuzzerInjectionPoint(5);
        } catch(e6) {
FuzzerInjectionPoint(6);
            const t5 = e6.constructor;
FuzzerInjectionPoint(7);
            t5();
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C1();