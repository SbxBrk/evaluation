
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor();
FuzzerInjectionPoint(2);
const v4 = v3.Intl;
FuzzerInjectionPoint(3);
const v5 = v4.NumberFormat;
FuzzerInjectionPoint(4);
v5(v5, v4, v3, v5, 14).formatRange(14, 2040);
FuzzerInjectionPoint(5);