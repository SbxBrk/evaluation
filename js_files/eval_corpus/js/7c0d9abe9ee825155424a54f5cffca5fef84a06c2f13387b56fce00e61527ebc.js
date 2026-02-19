
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(2).Intl;
FuzzerInjectionPoint(2);
t0.minimumIntegerDigits = 2;
FuzzerInjectionPoint(3);
const v7 = constructor(512, 512, 512).Intl;
FuzzerInjectionPoint(4);
const t3 = v7.PluralRules;
FuzzerInjectionPoint(5);
const v9 = new t3(-5.0, v7);
FuzzerInjectionPoint(6);
v9.selectRange(-5.0, 512);
FuzzerInjectionPoint(7);