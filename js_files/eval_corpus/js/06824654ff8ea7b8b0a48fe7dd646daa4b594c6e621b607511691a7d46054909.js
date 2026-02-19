
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = 2.2250738585072014e-308 >= 16n ? 2.2250738585072014e-308 : 16n;
FuzzerInjectionPoint(3);
    v7[4] = v7;
FuzzerInjectionPoint(4);
    return v7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1(f1, f1, f1), 2.2250738585072014e-308, f1);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);