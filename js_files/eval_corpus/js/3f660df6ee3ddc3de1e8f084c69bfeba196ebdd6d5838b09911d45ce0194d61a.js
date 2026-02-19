
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const v4 = v3.DurationFormat;
FuzzerInjectionPoint(3);
const v5 = new v4(constructor, v4);
FuzzerInjectionPoint(4);
new v4(4.0, v5.resolvedOptions(v3, v4, v5, constructor, v3));
FuzzerInjectionPoint(5);