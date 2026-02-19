
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v4 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v5 = new v4(v0, v4);
FuzzerInjectionPoint(4);
v5.select(v0);
FuzzerInjectionPoint(5);