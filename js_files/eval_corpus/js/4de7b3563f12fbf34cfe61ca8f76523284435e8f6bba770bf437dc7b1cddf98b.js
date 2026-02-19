
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    parseInt("sign", 2);
FuzzerInjectionPoint(3);
    return parseInt;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(2, f1, f1(2, f1, f1));
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);