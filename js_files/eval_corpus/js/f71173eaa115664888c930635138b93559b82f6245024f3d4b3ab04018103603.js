
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl;
FuzzerInjectionPoint(2);
v4.minimumSignificantDigits = 10;
FuzzerInjectionPoint(3);
const t2 = v4.PluralRules;
FuzzerInjectionPoint(4);
const v6 = new t2(-5.0, v4);
FuzzerInjectionPoint(5);
v6.resolvedOptions();
FuzzerInjectionPoint(6);