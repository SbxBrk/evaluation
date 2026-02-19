
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.PluralRules;
FuzzerInjectionPoint(4);
v3.supportedLocalesOf(constructor, v1, v3, v2, constructor);
FuzzerInjectionPoint(5);