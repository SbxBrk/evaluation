
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v5 = v4(undefined, undefined, constructor);
FuzzerInjectionPoint(3);
v4(undefined, v5.resolvedOptions(undefined, v5, v5));
FuzzerInjectionPoint(4);