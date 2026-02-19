
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 8;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v4 = constructor().Intl;
FuzzerInjectionPoint(4);
const v5 = v4.PluralRules;
FuzzerInjectionPoint(5);
const v6 = new v5();
FuzzerInjectionPoint(6);
const v7 = v6.resolvedOptions(v5, v5);
FuzzerInjectionPoint(7);
const t5 = v4.Segmenter;
FuzzerInjectionPoint(8);
const v9 = new t5();
FuzzerInjectionPoint(9);
const t8 = v9.constructor;
FuzzerInjectionPoint(10);
const v11 = new t8();
FuzzerInjectionPoint(11);
const v12 = v11.segment(v11, v11, v4, v1, v7);
FuzzerInjectionPoint(12);
v12.containing();
FuzzerInjectionPoint(13);
v12.containing(v0);
FuzzerInjectionPoint(14);