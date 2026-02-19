
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v2.PluralRules;
FuzzerInjectionPoint(3);
new t1();
FuzzerInjectionPoint(4);
const t3 = v2.Segmenter;
FuzzerInjectionPoint(5);
new t3();
FuzzerInjectionPoint(6);