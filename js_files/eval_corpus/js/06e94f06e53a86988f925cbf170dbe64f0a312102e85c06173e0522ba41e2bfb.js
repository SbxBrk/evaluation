
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const v4 = v3.NumberFormat;
FuzzerInjectionPoint(3);
const v6 = v4(v4, constructor, v4).resolvedOptions(v3);
FuzzerInjectionPoint(4);
const t3 = v3.DateTimeFormat;
FuzzerInjectionPoint(5);
t3(536870888, v6);
FuzzerInjectionPoint(6);