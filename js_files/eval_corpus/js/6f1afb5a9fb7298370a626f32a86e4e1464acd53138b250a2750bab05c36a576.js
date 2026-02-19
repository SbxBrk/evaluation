
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v8 = v3[185];
FuzzerInjectionPoint(4);
    new Uint16Array(undefined, v8 << v8);
FuzzerInjectionPoint(5);
    return Uint16Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v12 = f4(3916, v3, BigUint64Array);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
f4(v3, BigUint64Array, v12);
FuzzerInjectionPoint(11);