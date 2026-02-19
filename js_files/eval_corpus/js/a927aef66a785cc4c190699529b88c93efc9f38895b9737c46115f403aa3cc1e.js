
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return Number.isInteger(a2) || a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    return ([2.0]).map(f0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f6(f6, f6, f6);
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);