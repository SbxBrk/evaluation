
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor();
FuzzerInjectionPoint(2);
const v5 = v3.Intl.NumberFormat;
FuzzerInjectionPoint(3);
v5(v5, v3, v5, 47).formatRangeToParts(1000000.0, 47);
FuzzerInjectionPoint(4);