
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ("function").slice();
FuzzerInjectionPoint(3);
    v2[0];
FuzzerInjectionPoint(4);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    v2[2];
FuzzerInjectionPoint(6);
    return "function";
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);