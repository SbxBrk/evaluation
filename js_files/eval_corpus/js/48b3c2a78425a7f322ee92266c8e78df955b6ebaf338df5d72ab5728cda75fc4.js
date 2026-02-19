
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
Uint8Array.timeZone = -1024;
FuzzerInjectionPoint(3);
const t2 = constructor(Uint8Array, Uint8Array).Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
t2(constructor, Uint8Array).formatRangeToParts(v0, -1024);
FuzzerInjectionPoint(5);