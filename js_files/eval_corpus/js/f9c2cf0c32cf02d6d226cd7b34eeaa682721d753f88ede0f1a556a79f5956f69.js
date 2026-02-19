
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 extends f4 {

        #p(a7) {
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    new C5();
FuzzerInjectionPoint(10);
    try { new C5(); } catch (e) {}
FuzzerInjectionPoint(11);
    return C5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
f0(f0, f0, f0);