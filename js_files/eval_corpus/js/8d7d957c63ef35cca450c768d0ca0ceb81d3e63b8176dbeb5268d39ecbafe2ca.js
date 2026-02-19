
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);