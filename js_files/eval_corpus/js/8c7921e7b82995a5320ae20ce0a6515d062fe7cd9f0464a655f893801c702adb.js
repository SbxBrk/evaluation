
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(2);
const v5 = new t0();
FuzzerInjectionPoint(3);
v5.formatToParts("NaN");
FuzzerInjectionPoint(4);