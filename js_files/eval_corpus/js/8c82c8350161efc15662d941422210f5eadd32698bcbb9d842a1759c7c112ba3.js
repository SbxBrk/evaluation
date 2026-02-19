
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = "p" + 1579;
FuzzerInjectionPoint(3);
    return v5.endsWith(v5);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(1579, 1579);
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);