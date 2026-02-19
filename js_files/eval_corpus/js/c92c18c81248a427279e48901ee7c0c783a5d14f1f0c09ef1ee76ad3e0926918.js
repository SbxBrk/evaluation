
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3) {
FuzzerInjectionPoint(2);
    for (const v5 in Math) {
FuzzerInjectionPoint(3);
        yield* Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return Math;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(Array, Array);
FuzzerInjectionPoint(10);