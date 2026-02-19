
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v3.Segmenter;
FuzzerInjectionPoint(3);
const v5 = new t1();
FuzzerInjectionPoint(4);
const v6 = v5.constructor;
FuzzerInjectionPoint(5);
const v7 = new v6(v6, v5, v3);
FuzzerInjectionPoint(6);
const v9 = v7.segment(v5).containing;
FuzzerInjectionPoint(7);
try { v9.apply(129); } catch (e) {}
FuzzerInjectionPoint(8);