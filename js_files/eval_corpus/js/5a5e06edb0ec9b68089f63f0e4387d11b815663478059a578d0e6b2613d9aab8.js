
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRangeToParts(1.0311735104846717e+307, 1000000000.0);
FuzzerInjectionPoint(3);