
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    f1 % Math.max(a7 & a6, -1000000000000.0);
FuzzerInjectionPoint(6);
    return f5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v13 = f5();
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5(f5, v13, v13);
FuzzerInjectionPoint(12);