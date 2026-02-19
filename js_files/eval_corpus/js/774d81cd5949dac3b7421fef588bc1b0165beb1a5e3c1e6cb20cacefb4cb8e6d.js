
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 48372n << 48372n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
const v10 = constructor(59);
FuzzerInjectionPoint(6);
const v12 = v10.Intl.NumberFormat;
FuzzerInjectionPoint(7);
v12(59, v12, v10).formatRangeToParts(Float32Array, 59);
FuzzerInjectionPoint(8);