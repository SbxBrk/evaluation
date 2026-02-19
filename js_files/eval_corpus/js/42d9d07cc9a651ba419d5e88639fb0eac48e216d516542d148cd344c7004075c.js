
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.asIntN();
FuzzerInjectionPoint(5);
        } catch(e5) {
FuzzerInjectionPoint(6);
            e5.stack;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

    static set name(a8) {
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C0(C0, C0);