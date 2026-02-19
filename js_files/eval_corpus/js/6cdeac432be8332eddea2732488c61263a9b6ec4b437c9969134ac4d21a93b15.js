
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const t1 = v1.Intl.Segmenter;
FuzzerInjectionPoint(3);
const v4 = new t1(v1);
FuzzerInjectionPoint(4);
const t3 = v4.constructor;
FuzzerInjectionPoint(5);
const v6 = new t3();
FuzzerInjectionPoint(6);
const v7 = v6.segment();
FuzzerInjectionPoint(7);
v7.h = v7;
FuzzerInjectionPoint(8);