
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(2);
new t0("Tzm");
FuzzerInjectionPoint(3);