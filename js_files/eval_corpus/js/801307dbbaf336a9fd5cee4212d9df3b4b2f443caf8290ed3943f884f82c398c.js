
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v4.PluralRules;
FuzzerInjectionPoint(3);
const v6 = new t1(-5.0, v4);
FuzzerInjectionPoint(4);
v6.selectRange(-5.0, 512);
FuzzerInjectionPoint(5);