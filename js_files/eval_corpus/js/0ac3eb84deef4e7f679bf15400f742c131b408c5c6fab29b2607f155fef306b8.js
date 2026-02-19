
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /7(ab|cde)\1+/musiy;
FuzzerInjectionPoint(2);
const v2 = v1.ignoreCase;
FuzzerInjectionPoint(3);
const t1 = constructor(v1, -1000000.0, -1000000.0).Intl.PluralRules;
FuzzerInjectionPoint(4);
const v7 = new t1();
FuzzerInjectionPoint(5);
v7.selectRange(v2, -1000000.0);
FuzzerInjectionPoint(6);