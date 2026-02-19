
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(4294967295).Intl.NumberFormat;
FuzzerInjectionPoint(2);
t0().formatToParts(4294967295);
FuzzerInjectionPoint(3);