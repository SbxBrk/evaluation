
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = a2 >>> -16;
FuzzerInjectionPoint(3);
    const v5 = (a2 << -16) | v3;
FuzzerInjectionPoint(4);
    v5 * v5;
FuzzerInjectionPoint(5);
    return -16;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(-16);
FuzzerInjectionPoint(11);