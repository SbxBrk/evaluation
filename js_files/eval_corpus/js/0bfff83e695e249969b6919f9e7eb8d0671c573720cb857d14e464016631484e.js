
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f1(f0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
gc();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);