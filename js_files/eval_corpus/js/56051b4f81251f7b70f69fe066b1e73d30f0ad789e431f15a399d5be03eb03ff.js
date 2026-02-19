
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, 15);
FuzzerInjectionPoint(2);
const v4 = v2.Intl.NumberFormat;
FuzzerInjectionPoint(3);
v4.minimumIntegerDigits = 15;
FuzzerInjectionPoint(4);
const v5 = v4(v2, v4);
FuzzerInjectionPoint(5);
v5.resolvedOptions(constructor, v4, v5);
FuzzerInjectionPoint(6);