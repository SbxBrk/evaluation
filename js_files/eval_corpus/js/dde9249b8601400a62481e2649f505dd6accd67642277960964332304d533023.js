
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    -(v3[185] >> 8511n);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v11 = f4(3916, BigUint64Array, 3916);
FuzzerInjectionPoint(6);
f4(v11, BigUint64Array, v11);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);