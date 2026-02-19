
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -4294967295 * -4294967295;
FuzzerInjectionPoint(2);
const v5 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v6 = new v5(constructor, v5);
FuzzerInjectionPoint(4);
v6.select(v1);
FuzzerInjectionPoint(5);