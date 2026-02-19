
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        new WeakRef();
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C0();
FuzzerInjectionPoint(7);
try { v6.p(C0, C0, v6); } catch (e) {}