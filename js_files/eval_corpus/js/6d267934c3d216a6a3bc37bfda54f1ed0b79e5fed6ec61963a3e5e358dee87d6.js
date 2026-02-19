
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = 4294967297 & (a2 >>>= a3);
FuzzerInjectionPoint(3);
    const v9 = (370061.08663904644 - a2) & v7;
FuzzerInjectionPoint(4);
    const t3 = 13;
FuzzerInjectionPoint(5);
    t3.b = v9;
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);