
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    d = 4 !== -4294967295;
FuzzerInjectionPoint(3);
    return d;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(4, f1(f1, f1, f1), 4);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);