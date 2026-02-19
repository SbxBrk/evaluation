
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.p();
FuzzerInjectionPoint(5);
        } catch(e5) {
FuzzerInjectionPoint(6);
            const t5 = e5.constructor;
FuzzerInjectionPoint(7);
            const v7 = t5();
FuzzerInjectionPoint(8);
            const t7 = v7.constructor;
FuzzerInjectionPoint(9);
            t7(v7);
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C0();