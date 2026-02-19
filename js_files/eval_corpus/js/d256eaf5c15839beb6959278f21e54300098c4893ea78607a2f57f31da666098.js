
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor.caller;
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
const v7 = t0();
FuzzerInjectionPoint(4);
v7.formatRange(10, 10);
FuzzerInjectionPoint(5);
v7.formatRangeToParts(8, v3);
FuzzerInjectionPoint(6);