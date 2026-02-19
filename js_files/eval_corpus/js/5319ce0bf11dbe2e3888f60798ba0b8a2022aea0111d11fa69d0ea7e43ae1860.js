
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(-15, -15, constructor).Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatRange("-15", -15);
FuzzerInjectionPoint(3);