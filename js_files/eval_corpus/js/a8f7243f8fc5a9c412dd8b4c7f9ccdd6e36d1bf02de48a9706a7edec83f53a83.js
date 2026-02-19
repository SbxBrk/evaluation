
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 268435441 * -4294967295;
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v7 = new t0();
FuzzerInjectionPoint(4);
v7.select(v2);
FuzzerInjectionPoint(5);