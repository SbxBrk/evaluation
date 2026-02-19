
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    const v9 = { h: v4 };
FuzzerInjectionPoint(4);
    return a8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5();
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);