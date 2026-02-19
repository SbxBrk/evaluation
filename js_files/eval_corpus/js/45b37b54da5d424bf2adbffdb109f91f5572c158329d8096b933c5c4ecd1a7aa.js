
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const t2 = v2.ListFormat;
FuzzerInjectionPoint(4);
new t2(constructor, v2, v1, v2, v1);
FuzzerInjectionPoint(5);