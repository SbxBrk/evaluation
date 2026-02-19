
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(512);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v8 = constructor();
FuzzerInjectionPoint(4);
    const v10 = v8.Intl.NumberFormat;
FuzzerInjectionPoint(5);
    return v10(v10, v8).formatRange(14, 2040);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    v2.map(f3);
FuzzerInjectionPoint(9);
} catch(e14) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);