
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9 ^ 9;
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v7 = new t0("Tzm");
FuzzerInjectionPoint(4);
v7.select(v1);
FuzzerInjectionPoint(5);