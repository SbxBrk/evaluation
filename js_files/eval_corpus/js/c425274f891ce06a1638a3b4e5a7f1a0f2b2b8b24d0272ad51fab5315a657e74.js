
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v4 = v2.Intl.NumberFormat;
FuzzerInjectionPoint(3);
v4.maximumFractionDigits = 0.010407255672088334;
FuzzerInjectionPoint(4);
v4(v2, v4).resolvedOptions(constructor, v2, 0.010407255672088334);
FuzzerInjectionPoint(5);