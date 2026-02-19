
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const t1 = v1.Intl.PluralRules;
FuzzerInjectionPoint(3);
const v4 = new t1(constructor, constructor, constructor);
FuzzerInjectionPoint(4);
v4.resolvedOptions(v1, constructor, v1);
FuzzerInjectionPoint(5);