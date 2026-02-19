
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    Array(1000, a1).pop();
FuzzerInjectionPoint(3);
    return 1000;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0(f0, f0));
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);