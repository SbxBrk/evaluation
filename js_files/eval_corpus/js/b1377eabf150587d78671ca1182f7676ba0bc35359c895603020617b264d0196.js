
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.Collator;
FuzzerInjectionPoint(4);
const v5 = v3(v2, constructor, v1, v3).resolvedOptions;
FuzzerInjectionPoint(5);
try { v5(); } catch (e) {}
FuzzerInjectionPoint(6);