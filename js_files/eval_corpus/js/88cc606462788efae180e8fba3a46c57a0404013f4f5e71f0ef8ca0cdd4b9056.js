
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor("e").Intl;
FuzzerInjectionPoint(2);
const v4 = v3.NumberFormat();
FuzzerInjectionPoint(3);
v4.resolvedOptions(constructor, v4);
FuzzerInjectionPoint(4);
const v6 = v3.NumberFormat;
FuzzerInjectionPoint(5);
try { v6.supportedLocalesOf("e"); } catch (e) {}
FuzzerInjectionPoint(6);
const t5 = v3.Segmenter;
FuzzerInjectionPoint(7);
const v9 = new t5();
FuzzerInjectionPoint(8);
const v10 = v9.segment();
FuzzerInjectionPoint(9);
v10.containing();
FuzzerInjectionPoint(10);
v10.containing();
FuzzerInjectionPoint(11);