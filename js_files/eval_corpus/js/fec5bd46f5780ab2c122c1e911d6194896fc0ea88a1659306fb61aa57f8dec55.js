
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(-1000000000.0, -1000000000.0, constructor).Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRangeToParts(-1000000000.0, -5.892561542046475e+307);
FuzzerInjectionPoint(3);