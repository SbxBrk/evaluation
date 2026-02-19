
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
v5(v5).formatRange(9452n, -9223372036854775807n);
FuzzerInjectionPoint(3);