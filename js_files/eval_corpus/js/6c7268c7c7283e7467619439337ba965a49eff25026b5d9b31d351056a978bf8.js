
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.Collator;
FuzzerInjectionPoint(3);
v3.supportedLocalesOf(v3, v3, v3, v2, constructor);
FuzzerInjectionPoint(4);