
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2--;
FuzzerInjectionPoint(3);
    return Number.isInteger(a2);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    return ([2.0]).map(f0);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = f6();
FuzzerInjectionPoint(9);
f6(f6, f0, v12);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
f6(f6, v12, v12);
FuzzerInjectionPoint(12);