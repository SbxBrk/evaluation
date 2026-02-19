
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = !-1.8798893118907856;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);