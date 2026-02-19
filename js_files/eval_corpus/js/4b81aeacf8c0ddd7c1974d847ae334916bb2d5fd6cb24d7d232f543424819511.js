
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        try { a3.p(); } catch (e) {}
FuzzerInjectionPoint(4);
        g = a2;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C0();
FuzzerInjectionPoint(8);
try {
FuzzerInjectionPoint(9);
    v6.p(v6, v6);
FuzzerInjectionPoint(10);
} catch(e8) {
FuzzerInjectionPoint(11);
}