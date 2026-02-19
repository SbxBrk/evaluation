
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Realm;
FuzzerInjectionPoint(3);
try { v2.navigate(); } catch (e) {}
FuzzerInjectionPoint(4);
const v4 = v1.Intl;
FuzzerInjectionPoint(5);
const v5 = v4.NumberFormat;
FuzzerInjectionPoint(6);
const v6 = v5.supportedLocalesOf(v5);
FuzzerInjectionPoint(7);
v5().resolvedOptions(v6, v5, v6);
FuzzerInjectionPoint(8);
const t6 = v4.Segmenter;
FuzzerInjectionPoint(9);
new t6();
FuzzerInjectionPoint(10);