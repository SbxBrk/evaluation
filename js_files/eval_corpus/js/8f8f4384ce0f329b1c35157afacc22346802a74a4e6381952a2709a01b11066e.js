
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor(-5.0, 512, 10, 512, 512).Intl;
FuzzerInjectionPoint(2);
v5.minimumSignificantDigits = 10;
FuzzerInjectionPoint(3);
const t2 = v5.PluralRules;
FuzzerInjectionPoint(4);
const v7 = new t2(-5.0, v5);
FuzzerInjectionPoint(5);
v7.selectRange(-5.0, 512);
FuzzerInjectionPoint(6);