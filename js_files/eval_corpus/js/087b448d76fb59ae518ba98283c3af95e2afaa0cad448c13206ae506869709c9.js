
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.NumberFormat;
FuzzerInjectionPoint(4);
const v4 = v3(v3, v2, v1);
FuzzerInjectionPoint(5);
v4.format;
FuzzerInjectionPoint(6);
v4.format();
FuzzerInjectionPoint(7);
const v7 = v2.Segmenter;
FuzzerInjectionPoint(8);
const v8 = new v7();
FuzzerInjectionPoint(9);
const v9 = v8.segment(v7);
FuzzerInjectionPoint(10);
v9.containing(v9);
FuzzerInjectionPoint(11);