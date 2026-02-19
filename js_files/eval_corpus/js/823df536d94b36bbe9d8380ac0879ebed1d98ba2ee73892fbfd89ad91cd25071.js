
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        Date(a2).setMonth(a3);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
try { new C0(); } catch (e) {}