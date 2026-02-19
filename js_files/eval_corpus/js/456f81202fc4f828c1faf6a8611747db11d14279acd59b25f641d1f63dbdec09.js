
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    65535 === a2;
FuzzerInjectionPoint(3);
    return 65535;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1());
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);