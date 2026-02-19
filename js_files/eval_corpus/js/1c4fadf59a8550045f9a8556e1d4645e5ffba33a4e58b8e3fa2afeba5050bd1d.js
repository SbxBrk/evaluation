
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(4);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);