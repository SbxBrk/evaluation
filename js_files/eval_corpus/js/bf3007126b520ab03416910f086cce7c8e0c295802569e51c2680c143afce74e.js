
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try { Int32Array(Int32Array); } catch (e) {}
FuzzerInjectionPoint(3);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(4);
    return 0.6718711414846802;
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