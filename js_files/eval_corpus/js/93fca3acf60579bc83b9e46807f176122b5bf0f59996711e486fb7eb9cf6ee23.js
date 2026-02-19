
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a3(); } catch (e) {}
FuzzerInjectionPoint(3);
    %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(4);
    f0();
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0().toArray();
FuzzerInjectionPoint(8);