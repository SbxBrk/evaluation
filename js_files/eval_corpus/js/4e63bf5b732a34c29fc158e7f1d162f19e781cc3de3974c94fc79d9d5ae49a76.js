
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    -(v7 >> v7);
FuzzerInjectionPoint(5);
    return 3916;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(v2, BigUint64Array, 3916);
FuzzerInjectionPoint(8);
const v11 = f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v11, 3916, 3916);
FuzzerInjectionPoint(11);