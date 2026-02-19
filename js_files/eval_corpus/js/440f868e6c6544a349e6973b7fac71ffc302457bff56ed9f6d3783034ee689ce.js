
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRangeToParts(-9007199254740992, -5.026507931272951e+307);
FuzzerInjectionPoint(3);