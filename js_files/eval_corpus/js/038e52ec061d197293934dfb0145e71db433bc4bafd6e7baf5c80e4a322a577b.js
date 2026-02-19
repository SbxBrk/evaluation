
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(3798);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    v3[2] /= 8;
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5(8, f5, f5);
FuzzerInjectionPoint(7);
f5();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);