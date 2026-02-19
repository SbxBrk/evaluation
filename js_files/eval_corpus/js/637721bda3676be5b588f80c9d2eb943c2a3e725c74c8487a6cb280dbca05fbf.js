
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v4 = v2.Intl.NumberFormat;
FuzzerInjectionPoint(3);
v4(v4, v2).formatRangeToParts(1073741823, 1073741823);
FuzzerInjectionPoint(4);