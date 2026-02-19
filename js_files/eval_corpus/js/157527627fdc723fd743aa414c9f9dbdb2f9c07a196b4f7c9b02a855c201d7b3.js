
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.Segmenter;
FuzzerInjectionPoint(3);
const v4 = new v3();
FuzzerInjectionPoint(4);
const v5 = v4.constructor;
FuzzerInjectionPoint(5);
const v6 = new v5(constructor, v3, v5, constructor);
FuzzerInjectionPoint(6);
const v7 = v6.segment(v2, v3, v4);
FuzzerInjectionPoint(7);
v7.containing();
FuzzerInjectionPoint(8);
new Uint8Array(v7);
FuzzerInjectionPoint(9);