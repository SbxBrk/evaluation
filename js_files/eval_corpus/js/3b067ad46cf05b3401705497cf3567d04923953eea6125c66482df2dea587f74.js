
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    -(v3[185] >> 0n);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f4(v3, 3916, BigUint64Array);
FuzzerInjectionPoint(6);
f4(0n, v3, BigUint64Array);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);