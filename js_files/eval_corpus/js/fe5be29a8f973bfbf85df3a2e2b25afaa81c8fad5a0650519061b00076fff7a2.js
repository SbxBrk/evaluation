
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v3.PluralRules;
FuzzerInjectionPoint(3);
const v5 = new t1(0.13457714512762808, v3);
FuzzerInjectionPoint(4);
v5.b ??= 0.13457714512762808;
FuzzerInjectionPoint(5);