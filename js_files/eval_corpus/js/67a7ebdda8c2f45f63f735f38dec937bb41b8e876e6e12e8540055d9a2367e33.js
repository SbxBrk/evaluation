
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        g = a2;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v5 = new C0();
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    v5.p(v5, v5, v5, C0);
FuzzerInjectionPoint(9);
} catch(e7) {
FuzzerInjectionPoint(10);
}