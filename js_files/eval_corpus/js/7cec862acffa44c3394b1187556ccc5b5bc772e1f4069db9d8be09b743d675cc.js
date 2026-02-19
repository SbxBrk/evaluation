
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl;
FuzzerInjectionPoint(2);
v5.maximumSignificantDigits = 10;
FuzzerInjectionPoint(3);
v5.minimumSignificantDigits = 10;
FuzzerInjectionPoint(4);
const t3 = v5.PluralRules;
FuzzerInjectionPoint(5);
const v7 = new t3(-5.0, v5);
FuzzerInjectionPoint(6);
v7.selectRange(-5.0, 512);
FuzzerInjectionPoint(7);