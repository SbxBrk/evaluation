
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
v5(v5, constructor).formatRangeToParts(-7209, 2);
FuzzerInjectionPoint(3);