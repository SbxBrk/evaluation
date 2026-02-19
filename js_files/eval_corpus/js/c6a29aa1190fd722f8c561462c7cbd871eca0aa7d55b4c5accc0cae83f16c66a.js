
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    v7 >> v7;
FuzzerInjectionPoint(5);
    return BigUint64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f3(v2, BigUint64Array, 3916);
FuzzerInjectionPoint(8);
const v10 = f3(v9, v9, 3916);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v10, 3916, f3);
FuzzerInjectionPoint(11);