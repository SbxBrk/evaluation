
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v2 in "2") {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
        } catch(e4) {
FuzzerInjectionPoint(5);
        } finally {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
            const t0 = "MIN_VALUE";
FuzzerInjectionPoint(8);
            t0();
FuzzerInjectionPoint(9);
            } catch (e) {}
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return "2";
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
FuzzerInjectionPoint(18);