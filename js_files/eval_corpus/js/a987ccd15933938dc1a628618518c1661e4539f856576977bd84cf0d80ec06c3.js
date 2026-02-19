
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = 3.0 ?? a2;
FuzzerInjectionPoint(3);
    const v6 = v5 / v5;
FuzzerInjectionPoint(4);
    return v6 - v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
const v9 = f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(f1, v9, f1);
FuzzerInjectionPoint(10);