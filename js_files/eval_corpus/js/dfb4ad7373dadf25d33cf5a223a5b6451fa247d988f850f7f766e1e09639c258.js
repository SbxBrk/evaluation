
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return -0.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array.valueOf = f3;
FuzzerInjectionPoint(5);
const t4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(6);
t4().formatRangeToParts(Float32Array, 59);
FuzzerInjectionPoint(7);