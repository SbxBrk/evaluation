
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static n(a3, a4) {
FuzzerInjectionPoint(3);
        "-5" instanceof a3;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
try { C1.n(); } catch (e) {}