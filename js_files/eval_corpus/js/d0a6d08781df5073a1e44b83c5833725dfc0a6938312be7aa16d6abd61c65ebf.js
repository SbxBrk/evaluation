
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
v3.supportedLocalesOf();
FuzzerInjectionPoint(3);
const v5 = v3();
FuzzerInjectionPoint(4);
v5.resolvedOptions(v3, v5, v5, v3, v5);
FuzzerInjectionPoint(5);