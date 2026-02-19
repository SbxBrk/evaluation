
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = a2 >>> a2;
FuzzerInjectionPoint(3);
    const v4 = a2 << -16;
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v5 = v4 | v3;
FuzzerInjectionPoint(7);
    v5 * v5;
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f1();
FuzzerInjectionPoint(11);
f1(v7);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v7);
FuzzerInjectionPoint(14);