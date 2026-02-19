
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRangeToParts(36.809833377194536, 0.3145177365495955);
FuzzerInjectionPoint(3);