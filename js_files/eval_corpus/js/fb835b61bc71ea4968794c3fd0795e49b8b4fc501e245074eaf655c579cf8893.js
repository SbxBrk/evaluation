
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 255n << 255n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
const t4 = constructor(constructor, constructor, constructor, constructor, f2).Intl.NumberFormat;
FuzzerInjectionPoint(6);
t4().formatRangeToParts(Float32Array, 59);
FuzzerInjectionPoint(7);