
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    m(a4) {
FuzzerInjectionPoint(3);
        65536 in "h";
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C2();
FuzzerInjectionPoint(7);
try { v6.m(v6, C2); } catch (e) {}