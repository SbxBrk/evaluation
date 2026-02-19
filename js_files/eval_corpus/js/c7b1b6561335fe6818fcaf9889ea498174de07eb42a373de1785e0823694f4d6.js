
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4];
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(3);
t0().formatRangeToParts(v0, 128);
FuzzerInjectionPoint(4);