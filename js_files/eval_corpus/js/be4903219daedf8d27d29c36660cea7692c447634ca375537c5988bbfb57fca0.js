
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.Collator;
FuzzerInjectionPoint(4);
const v4 = new v3(v1);
FuzzerInjectionPoint(5);
const v5 = v2.Segmenter;
FuzzerInjectionPoint(6);
const v6 = new v5(v5, v2, v1, v5, v3);
FuzzerInjectionPoint(7);
v6.resolvedOptions(v5, v4, v3, v4);
FuzzerInjectionPoint(8);