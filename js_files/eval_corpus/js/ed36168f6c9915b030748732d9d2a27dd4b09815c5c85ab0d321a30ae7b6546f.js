
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v2.RelativeTimeFormat;
FuzzerInjectionPoint(3);
const v4 = new t1();
FuzzerInjectionPoint(4);
v4.resolvedOptions(v2, v4);
FuzzerInjectionPoint(5);