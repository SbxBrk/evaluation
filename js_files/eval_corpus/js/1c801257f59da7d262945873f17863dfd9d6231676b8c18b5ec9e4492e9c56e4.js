
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = Array();
FuzzerInjectionPoint(3);
    t1[103] = 8;
FuzzerInjectionPoint(4);
    return Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(8, f1(), f1);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);