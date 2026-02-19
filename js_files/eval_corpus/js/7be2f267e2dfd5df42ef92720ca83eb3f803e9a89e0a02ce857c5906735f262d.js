
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(2);
const v6 = new t0("Tzm");
FuzzerInjectionPoint(3);
v6.select(1885192223);
FuzzerInjectionPoint(4);