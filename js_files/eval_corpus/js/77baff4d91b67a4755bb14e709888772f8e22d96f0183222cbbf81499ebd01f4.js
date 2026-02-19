
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

    static m(a3, a4, a5) {
FuzzerInjectionPoint(3);
        if ([...a3]) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { C1.m(); } catch (e) {}