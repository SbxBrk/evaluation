
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3--;
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    try { v5.includes(); } catch (e) {}
FuzzerInjectionPoint(5);
    return a3 ** a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0();
FuzzerInjectionPoint(8);
f0(f0, v8, v8);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);