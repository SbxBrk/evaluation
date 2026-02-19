
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    f0 === null ? f0 : null;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(5);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);