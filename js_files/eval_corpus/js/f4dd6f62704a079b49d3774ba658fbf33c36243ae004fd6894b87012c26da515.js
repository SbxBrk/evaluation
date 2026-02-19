
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    v7 & v7;
FuzzerInjectionPoint(5);
    v7 < v7;
FuzzerInjectionPoint(6);
    return 3916;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3, f3, f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);