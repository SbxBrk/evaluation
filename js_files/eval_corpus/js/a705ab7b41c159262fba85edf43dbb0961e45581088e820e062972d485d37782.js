
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2.2250738585072014e-308;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    with (5) {
FuzzerInjectionPoint(4);
        v0 -= 13;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);