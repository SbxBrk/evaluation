
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(constructor, 4096n, 4096n).Intl;
FuzzerInjectionPoint(2);
const v5 = v4.NumberFormat;
FuzzerInjectionPoint(3);
v5(-15n, -15n, v4, v5, v4).formatRangeToParts(4096n, -15n);
FuzzerInjectionPoint(4);