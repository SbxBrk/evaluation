
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = Math.log2(WeakMap);
FuzzerInjectionPoint(3);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);