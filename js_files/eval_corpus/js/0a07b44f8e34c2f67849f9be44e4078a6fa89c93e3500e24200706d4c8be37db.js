
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
    } catch(e1) {
FuzzerInjectionPoint(4);
        class C2 {

        }
FuzzerInjectionPoint(6);
        return C2;
FuzzerInjectionPoint(7);
    } finally {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C3 {

    }
FuzzerInjectionPoint(11);
    try { C3(); } catch (e) {}
FuzzerInjectionPoint(12);
    return C3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();