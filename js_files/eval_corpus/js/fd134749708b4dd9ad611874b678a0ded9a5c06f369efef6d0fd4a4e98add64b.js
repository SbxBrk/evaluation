
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    try { Uint32Array(-2, 14, Uint32Array, ..."268435456"); } catch (e) {}
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3();
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);