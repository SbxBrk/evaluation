
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static n(a3, a4) {
FuzzerInjectionPoint(3);
        a4.prototype = a4;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
try { C1.n("-5", Int32Array); } catch (e) {}