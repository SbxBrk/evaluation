
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRangeToParts(9007199254740990n, 9007199254740990);
FuzzerInjectionPoint(3);