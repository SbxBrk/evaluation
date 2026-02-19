
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Uint8Array.bind();
FuzzerInjectionPoint(3);
    new v2(v2, f0, Uint8Array, f0);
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
gc();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);