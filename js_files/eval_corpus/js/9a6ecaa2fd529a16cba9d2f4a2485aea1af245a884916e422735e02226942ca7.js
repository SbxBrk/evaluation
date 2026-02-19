
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 255n ** 255n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
Float32Array[v8] = f2;
FuzzerInjectionPoint(6);
const v11 = constructor(v8, Float32Array, constructor).Intl;
FuzzerInjectionPoint(7);
const t6 = v11.NumberFormat;
FuzzerInjectionPoint(8);
t6(v11, constructor).formatRangeToParts(Float32Array, 11783);
FuzzerInjectionPoint(9);