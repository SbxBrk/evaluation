
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0.e %= Uint8Array;
FuzzerInjectionPoint(4);
    return Uint8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);