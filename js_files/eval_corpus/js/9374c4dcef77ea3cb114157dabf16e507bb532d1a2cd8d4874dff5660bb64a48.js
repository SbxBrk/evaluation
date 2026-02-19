
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v2.NumberFormat;
FuzzerInjectionPoint(3);
new t1();
FuzzerInjectionPoint(4);
const v5 = v2.Segmenter;
FuzzerInjectionPoint(5);
try { v5.apply(); } catch (e) {}
FuzzerInjectionPoint(6);