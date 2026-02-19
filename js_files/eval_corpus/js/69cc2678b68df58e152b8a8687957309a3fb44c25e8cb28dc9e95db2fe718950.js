
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
v5(-1.7976931348623157e+308, 1.0, v5).formatRangeToParts(-1.7976931348623157e+308, 1.0);
FuzzerInjectionPoint(3);