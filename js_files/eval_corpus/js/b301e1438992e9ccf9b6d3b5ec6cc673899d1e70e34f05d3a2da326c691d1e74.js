
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    -(v3[185] >> 1n);
FuzzerInjectionPoint(4);
    return a7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(f4, f4(f4, 3916, v3), 1n);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);