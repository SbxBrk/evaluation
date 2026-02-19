
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.atan2(36749, a4);
FuzzerInjectionPoint(3);
    v6 >> v6;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f1(36749, f1(36749, f1, f1), f1);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v9, v9, 36749);
FuzzerInjectionPoint(9);