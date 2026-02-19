
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor(-2.2250738585072014e-308, constructor).Intl;
FuzzerInjectionPoint(2);
v5.maximumSignificantDigits = 10;
FuzzerInjectionPoint(3);
const t2 = v5.PluralRules;
FuzzerInjectionPoint(4);
const v7 = new t2(-2.2250738585072014e-308, v5);
FuzzerInjectionPoint(5);
v7.selectRange(-2.2250738585072014e-308, 512);
FuzzerInjectionPoint(6);