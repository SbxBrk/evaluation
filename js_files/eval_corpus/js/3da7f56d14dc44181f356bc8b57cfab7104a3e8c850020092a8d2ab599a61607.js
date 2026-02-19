
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = BigInt(-1.0);
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return v5 * -1660653119n;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(-1660653119n);
FuzzerInjectionPoint(8);
f1(f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(f1);
FuzzerInjectionPoint(11);