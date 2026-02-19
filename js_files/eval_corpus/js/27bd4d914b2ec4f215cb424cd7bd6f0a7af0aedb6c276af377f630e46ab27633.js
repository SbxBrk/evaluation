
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
const v7 = new v6(5, v6, v3, v6);
FuzzerInjectionPoint(6);
const v8 = v7.segment();
FuzzerInjectionPoint(7);
v8.containing(5);
FuzzerInjectionPoint(8);
new Uint16Array(v8);
FuzzerInjectionPoint(9);