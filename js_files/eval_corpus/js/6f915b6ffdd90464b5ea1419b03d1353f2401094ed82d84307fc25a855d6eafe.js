
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3) {
FuzzerInjectionPoint(2);
    try { JSON.parse(a2, a2); } catch (e) {}
FuzzerInjectionPoint(3);
    for (const v7 in Math) {
FuzzerInjectionPoint(4);
        yield* Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);