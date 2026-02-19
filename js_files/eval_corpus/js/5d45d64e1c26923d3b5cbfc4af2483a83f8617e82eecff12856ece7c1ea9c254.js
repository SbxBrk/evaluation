
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static n(a3, a4) {
FuzzerInjectionPoint(3);
        const t2 = a3.lastIndexOf;
FuzzerInjectionPoint(4);
        t2(this);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { C1.n("-5"); } catch (e) {}