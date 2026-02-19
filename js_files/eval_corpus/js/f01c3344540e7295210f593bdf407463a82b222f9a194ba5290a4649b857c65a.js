
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRangeToParts(-2.2250738585072014e-308, -2.2250738585072014e-308);
FuzzerInjectionPoint(3);