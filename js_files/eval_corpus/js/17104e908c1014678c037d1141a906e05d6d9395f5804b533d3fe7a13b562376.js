
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.DateTimeFormat;
FuzzerInjectionPoint(3);
v3().resolvedOptions(v3, v3, v3);
FuzzerInjectionPoint(4);
const v6 = v2.DateTimeFormat;
FuzzerInjectionPoint(5);
v6.supportedLocalesOf(v6);
FuzzerInjectionPoint(6);