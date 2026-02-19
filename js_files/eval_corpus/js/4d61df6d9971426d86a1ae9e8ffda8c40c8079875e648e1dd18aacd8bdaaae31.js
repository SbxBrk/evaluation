
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl;
FuzzerInjectionPoint(2);
const v5 = v4.NumberFormat;
FuzzerInjectionPoint(3);
const v6 = new v5();
FuzzerInjectionPoint(4);
const v7 = v4.Segmenter;
FuzzerInjectionPoint(5);
const v8 = new v7(v7, v6, v5, v6);
FuzzerInjectionPoint(6);
v8.segment(Uint8ClampedArray);
FuzzerInjectionPoint(7);
v8.segment().containing(undefined);
FuzzerInjectionPoint(8);