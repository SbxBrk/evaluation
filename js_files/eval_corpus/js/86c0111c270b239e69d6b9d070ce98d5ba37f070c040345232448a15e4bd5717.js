
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 >>> 611;
FuzzerInjectionPoint(3);
    const v6 = (a3 << -16) | v4;
FuzzerInjectionPoint(4);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v6 * v6;
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(611);
FuzzerInjectionPoint(13);