
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.timeZone = -1024;
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
t1(constructor, Uint8Array).resolvedOptions();
FuzzerInjectionPoint(4);