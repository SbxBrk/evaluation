
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return Math.cosh(1140);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f1(1140, 1140);
FuzzerInjectionPoint(5);
f1(v6, v6);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);