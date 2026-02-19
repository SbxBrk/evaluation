
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor();
FuzzerInjectionPoint(2);
const t1 = v3.Intl.NumberFormat;
FuzzerInjectionPoint(3);
t1(v3).formatRange(9452n, 4294967296n);
FuzzerInjectionPoint(4);