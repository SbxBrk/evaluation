
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
v5(v5, -1.7976931348623157e+308, v5).formatRangeToParts(-1.7976931348623157e+308, -5.026507931272951e+307);
FuzzerInjectionPoint(3);