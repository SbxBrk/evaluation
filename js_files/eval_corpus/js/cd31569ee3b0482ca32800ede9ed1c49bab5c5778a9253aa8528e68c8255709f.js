
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [a1];
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        return v2.reduce(f0);
FuzzerInjectionPoint(5);
    } catch(e4) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);