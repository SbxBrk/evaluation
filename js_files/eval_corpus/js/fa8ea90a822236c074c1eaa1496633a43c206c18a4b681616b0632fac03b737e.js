
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor.caller;
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
t0().formatRangeToParts(8, v2);
FuzzerInjectionPoint(4);