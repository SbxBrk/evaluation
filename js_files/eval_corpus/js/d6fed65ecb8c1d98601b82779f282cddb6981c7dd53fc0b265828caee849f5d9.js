
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(3);
t1().formatRangeToParts(v0, v0);
FuzzerInjectionPoint(4);