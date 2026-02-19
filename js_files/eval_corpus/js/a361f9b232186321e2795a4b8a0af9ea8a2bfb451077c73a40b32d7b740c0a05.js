
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return Math.imul(2147483648, a2);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(2147483648, f1, f1(f1, f1, 2147483648));
FuzzerInjectionPoint(5);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);