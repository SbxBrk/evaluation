
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Uint8Array.bind(Uint8Array, f0, Uint8Array);
FuzzerInjectionPoint(3);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(4);
    return Uint8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);